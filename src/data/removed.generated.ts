// Projects removed from the app on the user's instruction (25 Nov 2026): includes all Roya Developments projects.
export const removedProjectSlugs: ReadonlySet<string> = new Set([
  // Duplicate of elm-tree-park: "Elm Tree" is one phase inside Sarai, and this
  // record carried a Westway / New Zayed identity that no source supports.
  "elm-tree-new-zayed",
  "blumar",
  "blumar-sokhna",
  "zayed-2000",
  "murano",
  "neopolis",
  "promenade",
  "iconic-tower-district",
  "business-district-nac",
  "soma-bay",
  "coral-coves",
  "hyde-park-west",
  "zg2",
  "green-town",
  "covaya",
  "telal-east",
  "telal-soul",
  "telal-sokhna",
  "telal-shores",
  "oak-residences",
  "telal",
  "saada",
  "saada-sahel",
  "sa-ada-sahel",
  "horizon-by-saada",
  "stella-heights",
  "stella-sidi-abdel-rahman",
  "stella-di-mare",
  "riviera",
  "golden-heights-1",
  "golden-heights-2",
  // Removed 8 Dec 2026: Sayed asked for Il Latini SED to come off the app.
  "il-latini-sed",
  // Removed 8 Dec 2026: duplicate of esse-residence (Madinet Masr, Sarai).
  // No Esse Residence exists in the New Capital, so the NAC copy is gone.
  "esse-residence-nac",
]);
