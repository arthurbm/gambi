/**
 * Moves the wiring diagram with the page. On wide screens one sticky stage
 * follows the step being read; on narrow ones each step has its own drawing
 * and only the request travels, when the drawing comes into view.
 */
const wide = matchMedia("(min-width: 60rem)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const LEG = 1300;
/** Time for the wire to finish connecting before anything travels on it. */
const CONNECT = 750;
const THINK = 450;

const runs = new WeakMap<SVGSVGElement, number>();

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

/** Sends the request down and the result back, once. */
const travel = (svg: SVGSVGElement, step: number) => {
  cancelAnimationFrame(runs.get(svg) ?? 0);
  delete svg.dataset.phase;
  const route = svg.querySelector<SVGPathElement>(
    `[data-route="${step === 3 ? "bibi" : "arthur"}"]`
  );
  const ask = svg.querySelector<SVGElement>('[data-parcel="ask"]');
  const reply = svg.querySelector<SVGElement>(
    `[data-parcel="${step === 3 ? "answer" : "file"}"]`
  );
  if (calm.matches || !(step === 3 || step === 5)) {
    return;
  }
  if (!(route && ask && reply)) {
    return;
  }

  const length = route.getTotalLength();
  const place = (parcel: SVGElement, progress: number) => {
    const { x, y } = route.getPointAtLength(length * ease(progress));
    parcel.setAttribute("transform", `translate(${x} ${y})`);
  };
  const start = performance.now() + CONNECT;
  svg.dataset.phase = "wait";

  const frame = (now: number) => {
    const time = now - start;
    if (time >= LEG * 2 + THINK) {
      delete svg.dataset.phase;
      return;
    }
    if (time >= LEG + THINK) {
      svg.dataset.phase = "back";
      place(reply, 1 - (time - LEG - THINK) / LEG);
    } else if (time >= LEG) {
      svg.dataset.phase = "wait";
    } else if (time >= 0) {
      svg.dataset.phase = "out";
      place(ask, time / LEG);
    }
    runs.set(svg, requestAnimationFrame(frame));
  };
  runs.set(svg, requestAnimationFrame(frame));
};

const stage = document.querySelector<SVGSVGElement>(".how-stage svg");
const caption = document.querySelector<HTMLElement>(".how-stage figcaption");
const insets = [...document.querySelectorAll<HTMLElement>(".how-inset")];

if (stage && caption) {
  document.documentElement.dataset.how = "live";
  const intro = caption.innerHTML;

  const headings = insets.map((inset) => {
    const before = inset.previousElementSibling as HTMLElement | null;
    return before ?? inset;
  });

  const show = (index: number) => {
    const inset = insets[index];
    const step = inset?.querySelector("svg")?.dataset.step ?? "0";
    if (stage.dataset.step === step) {
      return;
    }
    stage.dataset.step = step;
    caption.innerHTML = inset?.querySelector("figcaption")?.innerHTML ?? intro;
    travel(stage, Number(step));
  };

  let queued = false;
  const follow = () => {
    queued = false;
    if (!wide.matches) {
      return;
    }
    const line = innerHeight * 0.55;
    const atEnd =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const passed = headings.filter(
      (heading) => heading.getBoundingClientRect().top < line
    ).length;
    if (scrollY < 40) {
      show(-1);
    } else {
      show(atEnd ? insets.length - 1 : passed - 1);
    }
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(follow);
    }
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue, { passive: true });
  wide.addEventListener("change", queue);
  follow();

  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const svg = entry.target as SVGSVGElement;
        if (entry.isIntersecting && !wide.matches) {
          travel(svg, Number(svg.dataset.step));
          seen.unobserve(svg);
        }
      }
    },
    { threshold: 0.7 }
  );
  for (const inset of insets) {
    const svg = inset.querySelector("svg");
    if (svg) {
      seen.observe(svg);
    }
  }
}

export {};
