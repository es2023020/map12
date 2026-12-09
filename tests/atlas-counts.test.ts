import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compounds } from "@/data/compounds";
import { developers } from "@/data/developers";
import { destinations } from "@/data/destinations";
import { newLaunchProjects } from "@/data/new-launches";
import {
  compoundCount,
  developerCount,
  destinationCount,
  launchCount,
  phaseCompoundCount,
  topLevelCompoundCount,
} from "@/lib/atlas-counts";

const route = (name: string) =>
  readFileSync(fileURLToPath(new URL(`../src/routes/${name}`, import.meta.url)), "utf8");

// A typed count is a three-digit number (or a two-digit one) sitting next to the
// noun it counts: "380+ compounds", "26 prime destinations", "136+ developers".
const typedCount = /\b\d{2,3}\+?\s*(?:mapped\s+|prime\s+|residential\s+and\s+coastal\s+)?(?:compounds?|developers?|destinations?|projects?|launches?)\b/gi;

const pages = [
  "index.tsx",
  "about.tsx",
  "compare.tsx",
  "map.tsx",
  "developer-partnership.tsx",
  "ar.index.tsx",
];

describe("atlas counts", () => {
  it("reads every count off the data the app renders", () => {
    expect(compoundCount).toBe(compounds.length);
    expect(developerCount).toBe(developers.length);
    expect(destinationCount).toBe(destinations.length);
    expect(launchCount).toBe(newLaunchProjects.length);
  });

  it("counts a real, non-empty atlas", () => {
    expect(compoundCount).toBeGreaterThan(100);
    expect(developerCount).toBeGreaterThan(10);
    expect(destinationCount).toBeGreaterThan(5);
  });

  it("leaves no page typing its own count", () => {
    // A UI limit ("add up to 10 compounds") is not a claim about the atlas.
    const isLimit = (before: string) => /(up to|max\.?|maximum|limit of)\s*$/i.test(before);
    const offenders = pages.flatMap((page) => {
      const source = route(page);
      return [...source.matchAll(typedCount)]
        .filter((m) => !isLimit(source.slice(Math.max(0, (m.index ?? 0) - 12), m.index ?? 0)))
        .map((m) => `${page}: ${m[0]}`);
    });
    expect(offenders).toEqual([]);
  });
});

// /projects shows one card per top-level project; phases open inside their parent.
// The listing, the "showing N of M" line and the home page link must all agree.
describe("the projects listing count", () => {
  it("splits the atlas into top-level projects and their phases", () => {
    expect(topLevelCompoundCount).toBe(compounds.filter((c) => !c.parentSlug).length);
    expect(phaseCompoundCount).toBe(compounds.filter((c) => c.parentSlug).length);
    expect(topLevelCompoundCount + phaseCompoundCount).toBe(compoundCount);
  });

  it("takes the listing count from the data, never a typed number", () => {
    const listing = route("projects.index.tsx");
    expect(listing).toContain("mainCompounds.length} projects");
    expect(listing).toContain("compounds.length - mainCompounds.length} phases");
  });

  it("links to the listing with the number the listing shows", () => {
    const home = route("index.tsx");
    expect(home).toContain("View all ${topLevelCompoundCount} projects");
  });
});
