// Seconds on the shared clock. All requests are illustrative and local to the page.
export const chapters = [
  { start: 0, end: 4.6 },
  { start: 4.6, end: 10 },
  { start: 10, end: 16 },
];
export const duration = chapters[2].end;
export const exchanges = [
  {
    side: 0,
    join: [0, 2.5],
    request: [chapters[1].start, 6.7],
    reply: [7.17, 9.32],
  },
  {
    side: 1,
    join: [1.4, 4],
    request: [chapters[2].start, 12.04],
    reply: [12.7, 15.26],
  },
] as const;

export type Phase = "joining" | "joined" | "busy" | "ready";

function phase(
  time: number,
  exchange: (typeof exchanges)[number],
  selected: number | null
): Phase {
  if (time < exchange.join[1]) {
    return "joining";
  }
  // Selecting the agent alone never implies a preceding model call.
  if (time < exchange.request[1] || (selected === 2 && exchange.side === 0)) {
    return "joined";
  }
  if (time < exchange.reply[1]) {
    return "busy";
  }
  return "ready";
}

export function phaseAt(time: number, selected: number | null) {
  const chapter =
    selected ?? chapters.findLastIndex(({ start }) => time >= start);
  return {
    model: phase(time, exchanges[0], selected),
    agent: phase(time, exchanges[1], selected),
    chapter,
    caption: time >= duration && selected === null ? 3 : chapter,
  };
}
