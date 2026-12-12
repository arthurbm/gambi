import { createInk } from "./ink";
import { chapters, duration, type Phase, phaseAt } from "./timeline";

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

// One clock for gesture, ink and scenery. Seeking or pausing freezes them together.
function illustration(root: HTMLElement) {
  const group = (selector: string) => root.querySelector<SVGGElement>(selector);
  const steam = group(".steam");
  const flock = group(".flock");
  const boat = group(".boat");
  const reflections = root.querySelectorAll(".foam");
  const glint = group("#glint");
  const heads = [group("#bibiHead"), group("#arthurHead")];
  const gaze = [group("#bibiGaze"), group("#arthurGaze")];
  const earring = group("#hoop");
  const chin = group("#thinking");
  const secondHand = group("#bibiFarHand");
  const hands = [group("#bibiHand"), group("#arthurHand")];
  const eyes = Array.from(root.querySelectorAll<SVGElement>(".blink"));
  return (t: number) => {
    const pulse = (start: number, length: number) =>
      Math.sin(Math.PI * Math.min(1, Math.max(0, (t - start) / length)));
    const lift = Math.sin(t * 2);
    steam?.setAttribute(
      "transform",
      `translate(${lift * 3} ${-4 + 4 * Math.cos(t * 2)})`
    );
    steam?.setAttribute("opacity", String(0.55 + lift * 0.24));
    boat?.setAttribute(
      "transform",
      `translate(${463 + 1.5 * t} ${341 + lift * 2}) scale(.8) rotate(${lift * 3})`
    );
    for (const layer of reflections) {
      layer.setAttribute("transform", `translate(${lift * 5} 0)`);
    }
    const shine = pulse(10.2, 2.8) + pulse(14.3, 1.5);
    glint?.setAttribute("transform", `translate(${shine * 12} 0)`);
    glint?.setAttribute("opacity", String(0.35 + shine * 0.6));
    if (flock) {
      flock.style.translate = `${t * 3}px ${Math.sin(t * 0.95) * 7}px`;
    }
    const typingBibi = pulse(5.2, 4.1);
    secondHand?.setAttribute(
      "transform",
      `rotate(${typingBibi * 6 * Math.cos(t * 19)} 128 396)`
    );
    earring?.setAttribute(
      "transform",
      `rotate(${Math.sin(t * 4) * 5} 133 169)`
    );
    chin?.setAttribute("transform", `rotate(${pulse(10.5, 4.8) * 2} 62 386)`);
    for (const [i, head] of heads.entries()) {
      const typing = i === 0 ? typingBibi : pulse(10.5, 4.8);
      const nod =
        typing * 3.5 - 2 * pulse(i * 1.4, 2.4) + Math.sin(t * 1.8 + i) * 0.45;
      head?.setAttribute("transform", `rotate(${nod} 112 233)`);
      hands[i]?.setAttribute(
        "transform",
        `translate(${typing * 3} ${typing * 4 * Math.sin(t * 19)})`
      );
      const glance = i === 0 ? pulse(8.5, 1.9) : pulse(13.9, 2);
      gaze[i]?.setAttribute(
        "transform",
        `translate(${1.5 * glance} ${typing - 1.8 * glance})`
      );
      const blink = pulse(2 + 3 * i, 0.2) + pulse(9 + 4 * i, 0.2);
      eyes[i].style.transform = `scaleY(${1 - 0.95 * blink})`;
    }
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
  const canvas = root.querySelector("canvas");
  const app = get(".receipt"),
    mark = get(".brand"),
    deck = get(".deck");
  const play = get(".watch"),
    icon = play?.querySelector("path");
  if (!(canvas && app && mark && deck && play && icon)) {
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
  const ink = createInk(canvas, app, mark, stations);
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
    ink.draw(time);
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
    play.focus({ preventScroll: true });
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
  ink.resize();
  update();
  const size = new ResizeObserver(() => {
    ink.resize();
    render();
  });
  size.observe(canvas);
  size.observe(app);
  // Repaint a paused stroke against the new sky, too.
  new MutationObserver(() => ink.draw(time)).observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      update();
    },
    { threshold: 0.5 }
  ).observe(canvas);
}
