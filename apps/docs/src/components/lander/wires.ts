import { exchanges } from "./timeline";

const phases = ["join", "request", "reply"] as const;

function transit(time: number, exchange: (typeof exchanges)[number]) {
  for (const kind of phases) {
    const [start, end] = exchange[kind];
    if (time > start && time < end) {
      // Only a request leaves the app. Joins and replies start at a laptop.
      const t = (time - start) / (end - start);
      return { kind, progress: kind === "request" ? t : 1 - t };
    }
  }
}

function route(path: SVGPathElement) {
  const length = path.getTotalLength();
  return (fraction: number) => path.getPointAtLength(fraction * length);
}

export function connectWires(root: HTMLElement) {
  const layouts = Array.from(
    root.querySelectorAll<SVGGElement>("[data-routes]")
  );
  const signals = root.querySelectorAll<SVGGElement>("[data-signal]");
  let active: SVGGElement | undefined;
  let paths: ReturnType<typeof route>[] = [];

  return {
    resize() {
      // Measure only on a layout change. Each symbol follows the paths
      // already drawn by the SVG, even if its chapter is selected mid-play.
      const layout = layouts.find(
        (el) => getComputedStyle(el).display !== "none"
      );
      if (!layout || layout === active) {
        return;
      }
      active = layout;
      paths = Array.from(layout.querySelectorAll("path"), route);
    },
    draw(time: number) {
      signals.forEach((icon, i) => {
        const signal = transit(time, exchanges[i]);
        if (!signal || paths.length === 0) {
          if (icon.dataset.kind) {
            icon.setAttribute("opacity", "0");
            delete icon.dataset.kind;
          }
          return;
        }

        const { kind, progress } = signal;
        const appLeg = progress < 0.44;
        const fraction = appLeg ? progress / 0.44 : (progress - 0.44) / 0.56;
        const { x, y } = paths[appLeg ? 0 : i + 1](fraction);
        const opacity = Math.min(1, fraction * 5, (1 - fraction) * 5);
        if (icon.dataset.kind !== kind) {
          icon.dataset.kind = kind;
        }
        icon.setAttribute("transform", `translate(${x} ${y})`);
        icon.setAttribute("opacity", String(opacity));
      });
    },
  };
}
