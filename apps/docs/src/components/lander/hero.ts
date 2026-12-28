/**
 * The opening sequence. Everyone plugs in, and for each person the app sends
 * a request through the strip and shows what comes back. After that, the
 * visitor's hands drive the same loop.
 */
import type { Guest, StripScene } from "./strip/scene";

type State = "asking" | "done" | "empty";

const THINKING_MS = 700;
const BETWEEN_MS = 1150;
const NARROW = "(max-width: 52rem)";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/** A real GPU is there; software WebGL would only stutter. */
const canDraw = () => {
  const context = document.createElement("canvas").getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
};

const isDark = () => document.documentElement.dataset.theme === "dark";

export const startHero = async (hero: HTMLElement) => {
  const canvas = hero.querySelector<HTMLCanvasElement>("canvas[data-strip]");
  const app = hero.querySelector<HTMLElement>("[data-app]");
  const stage = canvas?.parentElement;
  const copy = hero.querySelector<HTMLElement>(".hero-copy");
  if (!(canvas && app && stage && copy)) {
    return;
  }
  const narrow = matchMedia(NARROW);
  const placeStage = () => {
    if (narrow.matches) {
      const top = copy.offsetTop + copy.offsetHeight;
      hero.style.setProperty("--stage-top", `${top}px`);
    }
  };
  placeStage();
  if (!canDraw()) {
    hero.dataset.still = "";
    return;
  }

  const guests: Guest[] = JSON.parse(hero.dataset.guests ?? "[]");
  const pieces = guests.map((_, index) =>
    hero.querySelector<HTMLElement>(`[data-piece="${index}"]`)
  );
  const show = (guest: number, state: State) => {
    const piece = pieces[guest];
    if (piece) {
      piece.dataset.state = state;
      piece
        .querySelector("button")
        ?.setAttribute("aria-pressed", String(state !== "empty"));
    }
  };

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still) {
    guests.forEach((_, guest) => {
      show(guest, "empty");
    });
  }

  const [{ StripScene: Scene }] = await Promise.all([
    import("./strip/scene"),
    document.fonts.load('40px "Covered By Your Grace"', "Bibi"),
    document.fonts.load('750 40px "Archivo Variable"', "gambi"),
  ]);

  // Each plug-in starts a new turn, so a late answer from an old one is dropped.
  const turns = guests.map(() => 0);
  let appCord = Promise.resolve();
  const throughApp = (outward: boolean) => {
    appCord = appCord.then(() => scene.pulseApp(outward));
    return appCord;
  };

  const ask = async (guest: number) => {
    if (still) {
      show(guest, "done");
      return;
    }
    turns[guest] += 1;
    const turn = turns[guest];
    const over = () => turns[guest] !== turn || !scene.isPlugged(guest);
    show(guest, "asking");
    await throughApp(false);
    if (over()) {
      return;
    }
    await scene.pulse(guest, true);
    scene.setBusy(guest, true);
    await wait(THINKING_MS);
    scene.setBusy(guest, false);
    if (over()) {
      return;
    }
    await scene.pulse(guest, false);
    await throughApp(true);
    if (!over()) {
      show(guest, "done");
    }
  };

  const scene: StripScene = new Scene({
    appPort: () => {
      const box = canvas.getBoundingClientRect();
      const panel = app.getBoundingClientRect();
      const x = panel.left - box.left + panel.width * 0.5;
      return narrow.matches
        ? { side: "top", x, y: panel.top - box.top + 8 }
        : { side: "bottom", x, y: panel.bottom - box.top - 8 };
    },
    canvas,
    guests,
    onChange: (guest, pluggedIn) => {
      if (pluggedIn && scene.isPlugged(guest)) {
        ask(guest);
      } else {
        turns[guest] += 1;
        show(guest, "empty");
      }
    },
    onPower: () => {
      guests.forEach((_, guest) => {
        if (scene.isPlugged(guest)) {
          ask(guest);
        } else {
          turns[guest] += 1;
          show(guest, "empty");
        }
      });
    },
    quiet: still,
  });
  scene.setTheme(isDark());
  hero.dataset.live = "";

  for (const button of hero.querySelectorAll<HTMLButtonElement>(
    "[data-toggle]"
  )) {
    button.disabled = false;
    button.addEventListener("click", () => {
      scene.toggle(Number(button.dataset.toggle));
    });
  }

  new MutationObserver(() => scene.setTheme(isDark())).observe(
    document.documentElement,
    { attributeFilter: ["data-theme"] }
  );
  new ResizeObserver(() => {
    placeStage();
    scene.resize();
  }).observe(hero);
  new IntersectionObserver(([entry]) => {
    scene.setVisible(entry.isIntersecting);
  }).observe(canvas);

  if (still) {
    scene.settle();
  } else {
    await wait(350);
    for (const guest of guests.keys()) {
      scene.plug(guest);
      await wait(BETWEEN_MS);
    }
  }
  const hint = hero.querySelector<HTMLElement>("[data-hint]");
  if (hint) {
    hint.hidden = false;
  }
};
