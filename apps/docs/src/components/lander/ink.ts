import { exchanges } from "./timeline";

// Endpoints follow actual letter and laptop bounds, even after a font or layout change.
interface Point {
  x: number;
  y: number;
}
interface Route {
  app: Point;
  mark: Point;
  machines: Point[];
}
const strokes = exchanges.flatMap(({ side, join, request, reply }) => [
  { side, start: join[0], end: join[1], returning: true, file: false },
  { side, start: request[0], end: request[1], returning: false, file: false },
  { side, start: reply[0], end: reply[1], returning: true, file: side === 1 },
]);
type Stroke = (typeof strokes)[number];

function point(
  route: Route,
  stroke: Stroke,
  fraction: number,
  strand: number,
  scale: number
): Point {
  const u = stroke.returning ? 1 - fraction : fraction;
  const vertical = u <= 0.5;
  const from = vertical ? route.app : route.mark;
  const to = vertical ? route.mark : route.machines[stroke.side];
  const t = vertical ? u * 2 : u * 2 - 1;
  const swell = Math.sin(t * Math.PI);
  const wave = strand * scale * swell * (4 + Math.sin(8 * t + strand / 3) * 2);
  const dx = vertical ? scale * 12 * Math.sin(2 * t * Math.PI) + wave : 0;
  const dy = vertical ? 0 : -scale * 62 * swell + wave;
  return {
    x: from.x + (to.x - from.x) * t + dx,
    y: from.y + (to.y - from.y) * t + dy,
  };
}

function trace(
  ctx: CanvasRenderingContext2D,
  route: Route,
  stroke: Stroke,
  progress: number,
  scale: number
) {
  // A tapered ribbon fans out between devices and folds together at Gambi.
  const head = progress * progress * (3 - 2 * progress);
  const fade = Math.min(1, (1 - progress) * 9, progress * 9);
  const { x, y } = point(route, stroke, head, 0, scale);
  ctx.save();
  ctx.lineCap = "round";
  const night = document.documentElement.dataset.theme === "dark";
  const request = night ? "#ffad69" : "#c03614";
  const reply = night ? "#ccf6ff" : "#102f5e";
  ctx.strokeStyle = stroke.returning ? reply : request;
  for (let strand = -5; strand <= 5; strand++) {
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const p = point(
        route,
        stroke,
        head - Math.min(head, 0.6) * (1 - i / 40),
        strand * Math.sin((Math.PI * i) / 40),
        scale
      );
      ctx.lineTo(p.x, p.y);
    }
    ctx.globalAlpha = fade * (strand === 0 ? 1 : 0.6);
    ctx.lineWidth = Math.max(0.75, (strand === 0 ? 4 : 1.6) * scale);
    ctx.stroke();
  }
  ctx.globalAlpha = fade;
  ctx.translate(x, y);
  const r = Math.max(6, 10 * scale);
  ctx.fillStyle = ctx.strokeStyle;
  ctx.strokeStyle = night ? "#102f5e" : "#fffbea";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (stroke.file) {
    ctx.roundRect(-r * 0.8, -r, r * 1.6, r * 2, 2);
  } else {
    ctx.arc(0, 0, r, 0, 2 * Math.PI);
  }
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function createInk(
  canvas: HTMLCanvasElement,
  app: HTMLElement,
  mark: HTMLElement,
  machines: HTMLElement[]
) {
  const ctx = canvas.getContext("2d");
  let route: Route;
  let scale = 1;
  return {
    resize() {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = box.width / 1200;
      const anchor = (el: HTMLElement, fx: number, fy: number) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - box.left + rect.width * fx,
          y: rect.top - box.top + rect.height * fy,
        };
      };
      route = {
        app: anchor(app, 0.5, 1),
        mark: anchor(mark, 0.5, 0.5),
        machines: machines.map((m, i) => anchor(m, 1 - i, 0.55)),
      };
    },
    draw(time: number) {
      if (!ctx) {
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const stroke of strokes) {
        if (time >= stroke.start && time <= stroke.end) {
          trace(
            ctx,
            route,
            stroke,
            (time - stroke.start) / (stroke.end - stroke.start),
            scale
          );
        }
      }
    },
  };
}
