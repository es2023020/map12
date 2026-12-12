export type AnalyticsEvent = {
  type: "view" | "save" | "unsave" | "share" | "call" | "search" | "limit_hit" | "conversion";
  slug?: string; // project slug (for view/save/share/call)
  area?: string; // destination / area (for search / view)
  query?: string; // raw search text
  priceRange?: string; // e.g. "5-10M"
  timestamp: number;
  meta?: any;
};

const WEIGHTS: Partial<Record<AnalyticsEvent["type"], number>> = {
  view: 1,
  save: 3,
  share: 5,
  call: 7,
};
const WINDOW_MS = 72 * 60 * 60 * 1000;
type Counts = { views: number; engagement: number };
export function buildFollowUpWatchlist<
  T extends { slug: string; name: string; destination: string },
>(events: readonly AnalyticsEvent[], projects: readonly T[], now = Date.now()) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const projectCounts = new Map<string, Counts>();
  const areaCounts = new Map<string, Counts>();
  const add = (map: Map<string, Counts>, key: string, event: AnalyticsEvent, weight: number) => {
    const counts = map.get(key) ?? { views: 0, engagement: 0 };
    counts.engagement += weight;
    counts.views += event.type === "view" ? 1 : 0;
    map.set(key, counts);
  };
  for (const event of events) {
    const weight = WEIGHTS[event.type];
    if (
      !weight ||
      !event.slug ||
      !Number.isFinite(event.timestamp) ||
      event.timestamp > now ||
      now - event.timestamp > WINDOW_MS
    )
      continue;
    const project = bySlug.get(event.slug);
    if (!project) continue;
    add(projectCounts, project.slug, event, weight);
    if (project.destination) add(areaCounts, project.destination, event, weight);
  }
  const rank = ([a, x]: [string, Counts], [b, y]: [string, Counts]) =>
    y.engagement - x.engagement || a.localeCompare(b);
  return {
    projects: [...projectCounts]
      .sort(rank)
      .slice(0, 5)
      .map(([slug, counts]) => ({ project: bySlug.get(slug)!, ...counts })),
    areas: [...areaCounts]
      .sort(rank)
      .slice(0, 5)
      .map(([area, counts]) => ({ area, ...counts })),
  };
}
