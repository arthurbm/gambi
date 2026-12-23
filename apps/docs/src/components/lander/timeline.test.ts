import { expect, test } from "bun:test";
import { chapters, duration, exchanges, phaseAt } from "./timeline";

test("the two machines join independently before the app asks for anything", () => {
  expect(phaseAt(0, null)).toEqual({
    chapter: 0,
    caption: 0,
    model: "joining",
    agent: "joining",
  });
  expect(phaseAt(exchanges[0].join[1], null)).toMatchObject({
    model: "joined",
    agent: "joining",
  });
  expect(phaseAt(chapters[1].start, null)).toMatchObject({
    chapter: 1,
    model: "joined",
    agent: "joined",
  });
});

test("the model's answer arrives before the agent starts writing", () => {
  expect(phaseAt(exchanges[0].request[1], null).model).toBe("busy");
  expect(phaseAt(exchanges[0].reply[1], null)).toMatchObject({
    model: "ready",
    agent: "joined",
  });
  expect(phaseAt(exchanges[1].request[1], null)).toMatchObject({
    model: "ready",
    agent: "busy",
  });
});

test("choosing a single chapter keeps its own caption and result", () => {
  expect(phaseAt(chapters[0].end, 0)).toEqual({
    chapter: 0,
    caption: 0,
    model: "joined",
    agent: "joined",
  });
  expect(phaseAt(chapters[1].end, 1)).toEqual({
    chapter: 1,
    caption: 1,
    model: "ready",
    agent: "joined",
  });
  expect(phaseAt(duration, 2)).toEqual({
    chapter: 2,
    caption: 2,
    model: "joined",
    agent: "ready",
  });
});

test("the complete story settles on both results and the closing caption", () => {
  expect(phaseAt(duration, null)).toEqual({
    chapter: 2,
    caption: 3,
    model: "ready",
    agent: "ready",
  });
});
