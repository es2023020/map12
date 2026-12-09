// A thumb is wider than the 14px pin it aims at. On phones a tap is resolved to the pin nearest
// the touch point, but only inside a small screen-pixel radius: a tap that lands in open map must
// stay a map tap, never a selection of the closest pin anywhere on screen.
export type ScreenPin = { slug: string; x: number; y: number };
export type ScreenTap = { x: number; y: number };

export function nearestPin(
  pins: ScreenPin[],
  tap: ScreenTap,
  radiusPx: number,
): string | null {
  if (!Number.isFinite(tap.x) || !Number.isFinite(tap.y)) return null;
  if (!Number.isFinite(radiusPx) || radiusPx <= 0) return null;

  let bestSlug: string | null = null;
  let bestDistance = Infinity;
  for (const pin of pins) {
    if (!Number.isFinite(pin.x) || !Number.isFinite(pin.y)) continue;
    const distance = Math.hypot(pin.x - tap.x, pin.y - tap.y);
    if (!Number.isFinite(distance)) continue;
    // Strictly nearer wins, so pins that share a coordinate resolve to the first in list order
    // instead of flickering between them.
    if (distance < bestDistance) {
      bestDistance = distance;
      bestSlug = pin.slug;
    }
  }

  return bestDistance <= radiusPx ? bestSlug : null;
}
