import { describe, expect, it } from "vitest";
import { pickFlyTarget, PROJECT_ZOOM } from "../src/components/map/fly-target";

// The live phone crash: tapping a pin called flyTo with a coordinate Leaflet could not use and
// the whole /map page died with "Invalid LatLng object: (NaN, NaN)". Everything that leaves this
// function has to survive a JSON round trip as two finite numbers.
const stored = (v: unknown) => JSON.parse(JSON.stringify(v));

describe("pickFlyTarget", () => {
  it("flies to the selected project's own pin", () => {
    const t = pickFlyTarget({ active: { slug: "marassi", lat: 30.867223, lng: 28.91696 } });
    expect(t).not.toBeNull();
    expect(t!.center).toEqual([30.867223, 28.91696]);
    expect(t!.zoom).toBe(PROJECT_ZOOM);
    expect(t!.token).toBe("project:marassi");
    expect(stored(t!.center)).toEqual([30.867223, 28.91696]);
  });

  it("flies nowhere when the selected project has no coordinate", () => {
    expect(pickFlyTarget({ active: { slug: "no-pin", lat: null, lng: null } })).toBeNull();
    expect(pickFlyTarget({ active: { slug: "no-pin" } })).toBeNull();
    expect(pickFlyTarget({ active: { slug: "nan", lat: NaN, lng: 31 } })).toBeNull();
    expect(pickFlyTarget({ active: { slug: "text", lat: "30.1", lng: "31.2" } })).toBeNull();
  });

  it("does not drift to another area when the selected project has no pin", () => {
    const t = pickFlyTarget({
      active: { slug: "no-pin" },
      area: { slug: "ain-sokhna", center: [29.6, 32.3], zoom: 11 },
      matches: [{ slug: "one", lat: 30.1, lng: 31.2 }],
    });
    expect(t).toBeNull();
  });

  it("uses the area centre and zoom when a destination is picked", () => {
    const t = pickFlyTarget({ area: { slug: "new-cairo", center: [30.03, 31.47], zoom: 12 } });
    expect(t).not.toBeNull();
    expect(t!.center).toEqual([30.03, 31.47]);
    expect(t!.zoom).toBe(12);
    expect(t!.token).toBe("area:new-cairo:12");
  });

  it("ignores an area whose centre is not a usable coordinate", () => {
    const t = pickFlyTarget({
      area: { slug: "broken", center: [NaN, 31.47], zoom: 12 },
      matches: [{ slug: "one", lat: 30.1, lng: 31.2 }],
    });
    expect(t).not.toBeNull();
    expect(t!.token).toBe("match:one");
  });

  it("lands on the pin when a search leaves exactly one project", () => {
    const t = pickFlyTarget({ matches: [{ slug: "marassi", lat: 30.867223, lng: 28.91696 }] });
    expect(t).not.toBeNull();
    expect(t!.center).toEqual([30.867223, 28.91696]);
    expect(t!.zoom).toBe(PROJECT_ZOOM);
    expect(t!.token).toBe("match:marassi");
  });

  it("stays put for zero matches or a wide result set", () => {
    expect(pickFlyTarget({ matches: [] })).toBeNull();
    expect(
      pickFlyTarget({
        matches: [
          { slug: "a", lat: 30.1, lng: 31.2 },
          { slug: "b", lat: 30.2, lng: 31.3 },
        ],
      }),
    ).toBeNull();
    expect(pickFlyTarget({})).toBeNull();
  });

  it("never returns a coordinate that is not two finite numbers", () => {
    const inputs = [
      { active: { slug: "a", lat: Infinity, lng: 31 } },
      { area: { slug: "b", center: [29.5, undefined], zoom: 9 } },
      { matches: [{ slug: "c", lat: 30, lng: NaN }] },
    ];
    for (const input of inputs) {
      const t = pickFlyTarget(input as never);
      if (!t) continue;
      expect(Number.isFinite(t.center[0])).toBe(true);
      expect(Number.isFinite(t.center[1])).toBe(true);
      expect(Number.isFinite(t.zoom)).toBe(true);
    }
  });
});
