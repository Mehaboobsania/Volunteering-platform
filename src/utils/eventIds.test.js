import { nextEventId } from "./eventIds";

describe("nextEventId", () => {
  test("starts at 1 for an empty list", () => {
    expect(nextEventId([])).toBe(1);
    expect(nextEventId()).toBe(1);
    expect(nextEventId(null)).toBe(1);
  });

  test("does not reuse ids after gaps", () => {
    expect(nextEventId([{ id: 1 }, { id: 3 }])).toBe(4);
    expect(nextEventId([{ id: 1 }, { id: 3 }, { id: 4 }])).toBe(5);
    expect(nextEventId([{ id: 2 }, { id: 2 }])).toBe(3);
  });

  test("continues after the highest numeric id", () => {
    expect(nextEventId([{ id: 1 }, { id: 2 }, { id: 3 }])).toBe(4);
    expect(nextEventId([{ id: "2" }, { id: 7 }])).toBe(8);
  });

  test("never returns an id already in use, including string ids", () => {
    const existingEvents = [{ id: 1 }, { id: "4" }, { id: 4 }, { id: 5 }];
    const id = nextEventId(existingEvents);
    const usedIds = new Set(existingEvents.map((event) => String(event.id)));

    expect(usedIds.has(String(id))).toBe(false);
    expect(id).toBe(6);
  });

  test("ignores malformed entries and unrelated id types safely", () => {
    expect(nextEventId([null, {}, { id: undefined }, { id: "abc" }])).toBe(1);
    expect(nextEventId([{ id: -3 }, { id: 1.5 }, { id: "2" }])).toBe(3);
  });

  test("simulated sequential additions have no collisions", () => {
    const events = [{ id: 1 }, { id: 2 }, { id: 3 }];
    const addedIds = [];

    for (let i = 0; i < 20; i += 1) {
      const id = nextEventId(events);
      addedIds.push(id);
      events.push({ id });
    }

    expect(new Set(addedIds).size).toBe(addedIds.length);
    expect(new Set(events.map((event) => String(event.id))).size).toBe(
      events.length
    );
  });
});
