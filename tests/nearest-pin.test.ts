import { describe, expect, it } from "vitest";
import { nearestPin } from "../src/components/map/nearest-pin";

// The rule this has to hold: a thumb lands on the pin it aims at, and a tap in open map does
// nothing at all. It must never reach for the globally nearest pin.
const pins = [
  { slug: "aimed", x: 100, y: 100 },
  { slug: "neighbour", x: 112, y: 100 },
  { slug: "far", x: 400, y: 400 },
];

describe("nearestPin", () => {
  it("picks the pin the thumb is on, not the neighbour it grazes", () => {
    expect(nearestPin(pins, { x: 101, y: 103 }, 22)).toBe("aimed");
    expect(nearestPin(pins, { x: 111, y: 101 }, 22)).toBe("neighbour");
  });

  it("returns nothing when the tap is beyond the radius of every pin", () => {
    expect(nearestPin(pins, { x: 150, y: 150 }, 22)).toBeNull();
    expect(nearestPin(pins, { x: 0, y: 0 }, 22)).toBeNull();
  });

  it("does not select a pin outside the radius just because it is the closest one", () => {
    const one = [{ slug: "lonely", x: 500, y: 500 }];
    expect(nearestPin(one, { x: 470, y: 500 }, 22)).toBeNull();
    expect(nearestPin(one, { x: 478, y: 500 }, 22)).toBe("lonely");
  });

  it("treats the radius as inclusive and ignores a zero or negative radius", () => {
    const one = [{ slug: "pin", x: 200, y: 200 }];
    expect(nearestPin(one, { x: 222, y: 200 }, 22)).toBe("pin");
    expect(nearestPin(one, { x: 222.5, y: 200 }, 22)).toBeNull();
    expect(nearestPin(one, { x: 200, y: 200 }, 0)).toBeNull();
    expect(nearestPin(one, { x: 200, y: 200 }, -5)).toBeNull();
  });

  it("resolves pins that share a coordinate to the first one in list order", () => {
    const stacked = [
      { slug: "first", x: 50, y: 50 },
      { slug: "second", x: 50, y: 50 },
    ];
    expect(nearestPin(stacked, { x: 50, y: 50 }, 22)).toBe("first");
  });

  it("skips pins whose screen position is not a real number", () => {
    const broken = [
      { slug: "nan", x: NaN, y: 100 },
      { slug: "ok", x: 100, y: 100 },
    ];
    expect(nearestPin(broken, { x: 100, y: 100 }, 22)).toBe("ok");
    expect(nearestPin(broken, { x: NaN, y: 100 }, 22)).toBeNull();
    expect(nearestPin([], { x: 10, y: 10 }, 22)).toBeNull();
  });
});
