// Where the map should fly to. Kept as a plain function so the choice can be tested without
// a browser: every value that reaches Leaflet's flyTo has to be a real, finite coordinate.
export type FlyTarget = { center: [number, number]; zoom: number; token: string };

type PointLike = { slug?: string | null; lat?: unknown; lng?: unknown } | null | undefined;
type AreaLike =
  | { slug?: string | null; center?: unknown; zoom?: unknown }
  | null
  | undefined;

export const PROJECT_ZOOM = 14;
const AREA_ZOOM_FALLBACK = 8;

const finite = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

function pointOf(p: PointLike): [number, number] | null {
  if (!p) return null;
  return finite(p.lat) && finite(p.lng) ? [p.lat, p.lng] : null;
}

export function pickFlyTarget(input: {
  active?: PointLike;
  area?: AreaLike;
  matches?: PointLike[] | null;
}): FlyTarget | null {
  // A selected project owns the map. If it has no usable coordinate we fly nowhere: drifting
  // off to some other area while the panel talks about this project is worse than staying put.
  if (input.active) {
    const point = pointOf(input.active);
    if (!point) return null;
    return { center: point, zoom: PROJECT_ZOOM, token: `project:${input.active.slug ?? ""}` };
  }

  const area = input.area;
  if (area && Array.isArray(area.center) && finite(area.center[0]) && finite(area.center[1])) {
    const zoom = finite(area.zoom) ? area.zoom : AREA_ZOOM_FALLBACK;
    return {
      center: [area.center[0], area.center[1]],
      zoom,
      token: `area:${area.slug ?? ""}:${zoom}`,
    };
  }

  // A search or filter that leaves exactly one project on the map should land on its pin.
  const matches = input.matches ?? [];
  if (matches.length === 1) {
    const point = pointOf(matches[0]);
    if (point) return { center: point, zoom: PROJECT_ZOOM, token: `match:${matches[0]?.slug ?? ""}` };
  }

  return null;
}
