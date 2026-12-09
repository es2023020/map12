// Single source of truth for every count the site shows.
// Nothing on a page may type a number of compounds, developers, destinations or
// launches: each one is read from the data the app actually renders.
import { compounds } from "@/data/compounds";
import { developers } from "@/data/developers";
import { destinations } from "@/data/destinations";
import { newLaunchProjects } from "@/data/new-launches";

/** Compounds currently in the atlas. */
export const compoundCount = compounds.length;
/** Developers currently in the atlas. */
export const developerCount = developers.length;
/** Destinations currently in the atlas. */
export const destinationCount = destinations.length;
/** Flagged new launches. */
export const launchCount = newLaunchProjects.length;

/** "380+" style label, for copy that says "380+ compounds". */
export const compoundCountPlus = `${compoundCount}+`;
export const developerCountPlus = `${developerCount}+`;
export const destinationCountPlus = `${destinationCount}+`;

/** Groups of thousands for big numbers ("1,204"). */
export const formatCount = (n: number) => n.toLocaleString("en-US");
