import { chapters, duration, exchanges, type Phase, phaseAt } from "./timeline";
import { connectWires } from "./wires";

const icons = {
  joining: "M4 12h.2M12 12h.2M20 12h.2",
  joined: "M4 12l5 5L20 6",
  busy: "M12 4v8l5 3M12 2a10 10 0 1 0 .01 0",
};

function phaseRenderer(
  item: HTMLElement,
  app: HTMLElement,
  station: HTMLElement
) {
  const label = item.querySelector("em");
  const path = item.querySelector("path");
  const labels = {
    joining: app.dataset.joining,
    joined: app.dataset.joined,
    busy: item.dataset.busy,
    ready: item.dataset.result,
  };
  return (phase: Phase) => {
    if (item.dataset.phase === phase) {
      return;
    }
    item.dataset.phase = phase;
    station.toggleAttribute("data-active", phase === "busy");
    path?.setAttribute(
      "d",
      phase === "ready" ? (item.dataset.icon ?? "") : icons[phase]
    );
    if (label) {
      label.textContent = labels[phase] ?? "";
    }
  };
}

// Pan towards the active laptop and settle back at the end of each exchange.
// Hands, faces, labels and cables stay on one still focal plane. The window and
// foreground pass in opposite directions, all on the same clock as the signals.
function illustration(root: HTMLElement) {
  const steam = root.querySelector(".steam");
  const screens = root.querySelectorAll(".reflection");
  const skyline = root.querySelector(".skyline");
  const street = root.querySelector(".street");
  const foreground = root.querySelector(".foreground");

  const pulse = (time: number, start: number, end: number) => {
    if (time <= start || time >= end) {
      return 0;
    }
    return Math.sin((Math.PI * (time - start)) / (end - start)) ** 2;
  };

  return (time: number) => {
    const lift = Math.sin(time * 2);
    steam?.setAttribute(
      "transform",
      `translate(${lift * 3} ${-4 + 4 * Math.cos(time * 2)})`
    );
    steam?.setAttribute("opacity", String(0.55 + lift * 0.24));

    let pan = 0;
    screens.forEach((screen, i) => {
      const { request, reply } = exchanges[i];
      pan += (i === 0 ? -1 : 1) * pulse(time, request[0], reply[1]);
      const light = pulse(time, request[1] - 0.5, reply[0] + 0.7);
      screen.setAttribute("opacity", String(0.24 * light));
    });
    skyline?.setAttribute("transform", `translate(${pan * 16} 0)`);
    street?.setAttribute("transform", `translate(${pan * 9} 0)`);
    foreground?.setAttribute("transform", `translate(${pan * -12} 0)`);
  };
}

function rememberPause(paused: boolean) {
  try {
    localStorage.setItem("gambi-motion", paused ? "paused" : "");
  } catch {
    /* Session only. */
  }
}

function savedPause() {
  try {
    return localStorage.getItem("gambi-motion") === "paused";
  } catch {
    return false;
  }
}

export function mountDemo(root: HTMLElement) {
  const get = (s: string) => root.querySelector<HTMLElement>(s);
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const scene = get(".scene");
  const app = get(".receipt"),
    deck = get(".deck");
  const play = get(".watch"),
    icon = play?.querySelector("path");
  if (!(scene && app && deck && play && icon)) {
    return;
  }

  const stations = Array.from(
    root.querySelectorAll<HTMLButtonElement>(".station")
  );
  const steps = all(".step"),
    bars = all(".bar i"),
    captions = all(".captions p");
  const [model, agent] = all(".item").map((item, i) =>
    phaseRenderer(item, app, stations[i])
  );
  const wires = connectWires(root);
  const pose = illustration(root);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !(reduce.matches || savedPause());
  let time = playing ? 0 : duration;
  let selected: number | null = null;
  let frame = 0;
  let last = 0;
  let visible = false;
  let previousCaption = -1;

  const render = () => {
    const state = phaseAt(time, selected);
    model(state.model);
    agent(state.agent);
    if (previousCaption !== state.caption) {
      previousCaption = state.caption;
      captions.forEach((el, i) => {
        el.setAttribute("aria-hidden", String(i !== state.caption));
      });
      steps.forEach((el, i) => {
        el.setAttribute("aria-current", i === state.chapter ? "step" : "false");
      });
    }
    bars.forEach((bar, i) => {
      const { start, end } = chapters[i];
      const ratio = Math.min(1, Math.max(0, (time - start) / (end - start)));
      bar.style.transform = `scaleX(${ratio})`;
    });
    wires.draw(time);
    pose(time);
  };

  const tick = (now: number) => {
    const elapsed = last ? now - last : 0;
    if (!last || elapsed >= 30) {
      last = now;
      const stop = selected === null ? duration : chapters[selected].end;
      time = Math.min(stop, time + Math.min(100, elapsed) / 1000);
      if (time === stop) {
        playing = false;
        update();
        return;
      }
      render();
    }
    frame = requestAnimationFrame(tick);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    last = 0;
    const ended = time === duration;
    const action = playing ? "pause" : "play";
    const label = play.dataset[ended ? "replay" : action] ?? "";
    play.title = label;
    play.setAttribute("aria-label", label);
    const symbol = playing ? "M7 4v12M13 4v12" : "M5 3v14l11-7Z";
    icon.setAttribute("d", ended ? "M3 3v5h5M3 8a7 7 0 1 1 0 5" : symbol);
    render();
    if (playing && visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  };

  const choose = (index: number) => {
    selected = index;
    playing = !reduce.matches;
    time = playing ? chapters[index].start : chapters[index].end;
    update();
  };
  steps.forEach((step, i) => {
    step.addEventListener("click", () => choose(i));
  });
  stations.forEach((station, i) => {
    station.disabled = false;
    station.addEventListener("click", () => choose(i + 1));
  });
  play.addEventListener("click", () => {
    if (time === duration) {
      time = 0;
    }
    if (selected !== null && time >= chapters[selected].end) {
      selected = null;
    }
    if (time === 0) {
      selected = null;
    }
    playing = !playing;
    rememberPause(!playing);
    update();
  });
  document.querySelector("[data-watch]")?.addEventListener("click", (event) => {
    event.preventDefault();
    root.scrollIntoView({
      block: "center",
      behavior: reduce.matches ? "instant" : "smooth",
    });
    selected = null;
    playing = !reduce.matches;
    time = playing ? 0 : duration;
    update();
    (reduce.matches ? steps[0] : play)?.focus({ preventScroll: true });
  });
  reduce.addEventListener("change", () => {
    if (!reduce.matches) {
      return;
    }
    playing = false;
    selected = null;
    time = duration;
    update();
  });
  document.addEventListener("visibilitychange", update);
  deck.hidden = false;
  wires.resize();
  update();
  const size = new ResizeObserver(() => {
    wires.resize();
    render();
  });
  size.observe(scene);
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      update();
    },
    { threshold: 0.5 }
  ).observe(scene);
}
