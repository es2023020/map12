type SearchableProject = {
  slug: string;
  name: string;
  developer: string;
  destination: string;
  types: readonly string[];
  priceFrom?: number | null;
};

function words(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function findWorkspaceProjects<T extends SearchableProject>(
  projects: readonly T[],
  query: string,
  limit = 6,
): T[] {
  const expanded = query
    .trim()
    .toLowerCase()
    .replace(/(\d)\s*,\s*(?=\d{3}\b)/g, "$1");
  const priceToken = expanded.match(
    /(?:^|\s)(?:egp\s*)?(\d+(?:\.\d+)?)\s*(million\b|m\b|k\b|egp\b|(?=\s|$))/i,
  );
  const rawPrice = priceToken ? Number(priceToken[1]) : 0;
  const unit = priceToken?.[2];
  const budget =
    unit === "m" || unit === "million"
      ? rawPrice
      : unit === "k"
        ? rawPrice / 1000
        : rawPrice >= 100_000
          ? rawPrice / 1_000_000
          : null;
  const searchText =
    budget !== null && priceToken ? expanded.replace(priceToken[0], " ") : expanded;
  const tokens = words(searchText).split(/\s+/).filter(Boolean);
  if (!tokens.length && budget === null) return [];
  return projects
    .flatMap((project) => {
      const name = words(project.name);
      const fields = words(
        [project.name, project.slug, project.developer, project.destination, ...project.types].join(
          " ",
        ),
      );
      if (!tokens.every((token) => fields.includes(token))) return [];
      const price = project.priceFrom ?? 0;
      if (budget !== null && (!Number.isFinite(price) || price <= 0 || price > budget)) return [];
      const score = tokens.reduce((n, token) => n + (name.includes(token) ? 1 : 0), 0);
      return [{ project, score, price }];
    })
    .sort((a, b) => b.score - a.score || (budget !== null ? b.price - a.price : 0))
    .slice(0, limit)
    .map((entry) => entry.project);
}
