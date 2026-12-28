/**
 * The opening sequence. Everyone plugs in, and for each person the app sends
 * a request through the strip and shows what comes back. After that, the
 * visitor's hands drive the same loop.
 */
import type { Guest, StripScene } from "./strip/scene";

/**
 * `off` is a plug in its socket while the strip is switched off. `kept` is an
 * answer whose author has left: the app still has it.
 */
type State = "asking" | "done" | "empty" | "kept" | "off";

const THINKING_MS = 700;
const BETWEEN_MS = 1150;
/** Past this, the still picture takes the scene's place. */
const LOAD_MS = 6000;
/** Past this, the tape is written in whatever font is there. */
const FONT_MS = 2000;
const NARROW = "(max-width: 52rem)";
const SOFTWARE =
  /swiftshader|llvmpipe|softpipe|software|microsoft basic render/i;

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * A real GPU is there; software WebGL would only stutter. Browsers do not
 * always count software as a performance caveat, so its name is checked too.
 */
const canDraw = () => {
  const context = document.createElement("canvas").getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) {
    return false;
  }
  const debug = context.getExtension("WEBGL_debug_renderer_info");
  const name = context.getParameter(
    debug ? debug.UNMASKED_RENDERER_WEBGL : context.RENDERER
  );
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return !SOFTWARE.test(String(name));
};

/** The scene's code. A late or missing font is no reason to give it up. */
const loadScene = async () => {
  const fonts = Promise.allSettled([
    document.fonts.load('40px "Covered By Your Grace"', "Bibi"),
    document.fonts.load('750 40px "Archivo Variable"', "gambi"),
  ]);
  const [{ StripScene: Scene }] = await Promise.all([
    import("./strip/scene"),
    Promise.race([fonts, wait(FONT_MS)]),
  ]);
  return Scene;
};

const tooLate = async (): Promise<never> => {
  await wait(LOAD_MS);
  throw new Error("The strip took too long to load");
};

const isDark = () => document.documentElement.dataset.theme === "dark";

export const startHero = async (hero: HTMLElement) => {
  const canvas = hero.querySelector<HTMLCanvasElement>("canvas[data-strip]");
  const app = hero.querySelector<HTMLElement>("[data-app]");
  const power = hero.querySelector<HTMLButtonElement>("[data-power]");
  const hint = hero.querySelector<HTMLElement>("[data-hint]");
  if (!(canvas && app && power && hint)) {
    return;
  }
  if (!canDraw()) {
    hero.dataset.still = "";
    return;
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const guests: Guest[] = JSON.parse(hero.dataset.guests ?? "[]");
  const toggles = [
    ...hero.querySelectorAll<HTMLButtonElement>("[data-toggle]"),
  ];
  const pieces = guests.map((_, index) =>
    hero.querySelector<HTMLElement>(`[data-piece="${index}"]`)
  );
  /** Whose answer the app has. A page without motion starts full. */
  const answered = new Set<number>(still ? guests.keys() : []);
  /** With the strip off, the app still shows only what had already arrived. */
  const isBare = (guest: number, state: State) =>
    state === "asking" ||
    state === "empty" ||
    (state === "off" && !answered.has(guest));
  const show = (guest: number, state: State) => {
    const piece = pieces[guest];
    if (piece) {
      piece.dataset.state = state;
      piece.toggleAttribute("data-bare", isBare(guest, state));
      piece
        .querySelector("button")
        ?.setAttribute(
          "aria-pressed",
          String(state === "asking" || state === "done")
        );
    }
  };

  /** Shows an answer. Someone who comes back brings a new one. */
  const deliver = (guest: number) => {
    const made = pieces[guest]?.querySelector<HTMLElement>("[data-takes]");
    if (made && answered.has(guest)) {
      const takes = made.dataset.takes?.split("|") ?? [];
      const next = (Number(made.dataset.take ?? 0) + 1) % takes.length;
      made.dataset.take = String(next);
      if (made instanceof HTMLParagraphElement) {
        made.textContent = takes[next];
      }
    }
    answered.add(guest);
    show(guest, "done");
  };

  if (!still) {
    guests.forEach((_, guest) => {
      show(guest, "empty");
    });
  }

  // Each plug-in starts a new turn, so a late answer from an old one is dropped.
  const turns = guests.map(() => 0);
  /** Plugs the visitor has moved. The opening leaves them alone. */
  const touched = new Set<number>();
  let failed = false;

  /** The page as it is without a scene: the picture, and a full app. */
  const fallBack = () => {
    failed = true;
    guests.forEach((_, guest) => {
      turns[guest] += 1;
      show(guest, "done");
    });
    for (const toggle of toggles) {
      toggle.disabled = true;
    }
    power.hidden = true;
    hint.hidden = true;
    delete hero.dataset.live;
    hero.dataset.still = "";
  };

  const play = async (Scene: typeof StripScene) => {
    let appCord = Promise.resolve();
    const throughApp = (outward: boolean) => {
      appCord = appCord.then(() => scene.pulseApp(outward));
      return appCord;
    };

    const ask = async (guest: number) => {
      if (still) {
        deliver(guest);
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
        deliver(guest);
      }
    };

    const update = (guest: number) => {
      if (scene.isPlugged(guest)) {
        ask(guest);
        return;
      }
      turns[guest] += 1;
      const gone = answered.has(guest) ? "kept" : "empty";
      show(guest, scene.isSeated(guest) ? "off" : gone);
    };

    const narrow = matchMedia(NARROW);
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
      onChange: update,
      onFail: fallBack,
      onHand: (guest) => touched.add(guest),
      onPower: (on) => {
        power.setAttribute("aria-pressed", String(on));
        for (const guest of guests.keys()) {
          update(guest);
        }
      },
      quiet: still,
    });
    scene.setTheme(isDark());
    hero.dataset.live = "";

    for (const toggle of toggles) {
      const guest = Number(toggle.dataset.toggle);
      toggle.disabled = false;
      toggle.addEventListener("click", () => {
        touched.add(guest);
        if (scene.isPowered()) {
          scene.toggle(guest);
          return;
        }
        // Nothing can arrive while the strip is off, so this turns it on.
        scene.setPower(true);
        if (!scene.isSeated(guest)) {
          scene.plug(guest);
        }
      });
    }
    power.hidden = false;
    power.addEventListener("click", () => scene.setPower(!scene.isPowered()));

    new MutationObserver(() => scene.setTheme(isDark())).observe(
      document.documentElement,
      { attributeFilter: ["data-theme"] }
    );
    // An answer can change the app's height, and the cord ends at its edge.
    const sizes = new ResizeObserver(() => scene.fit());
    sizes.observe(hero);
    sizes.observe(app);
    // The app's buttons move the plugs too, so the scene keeps running while
    // any of the opening is on screen, even if the strip itself is not.
    // One call can bring several entries, oldest first.
    new IntersectionObserver((entries) => {
      scene.setVisible(entries.at(-1)?.isIntersecting ?? true);
    }).observe(hero);

    if (still) {
      scene.settle();
    } else {
      await wait(350);
      for (const guest of guests.keys()) {
        if (failed) {
          return;
        }
        if (!touched.has(guest)) {
          scene.plug(guest);
          await wait(BETWEEN_MS);
        }
      }
    }
    hint.hidden = failed;
  };

  try {
    await play(await Promise.race([loadScene(), tooLate()]));
  } catch (error) {
    console.error(error);
    fallBack();
  }
};
