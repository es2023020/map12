import { staticCompounds } from "./src/data/compounds";
const missing = ["101-premium-compound","alburouj","rosail-city","riza-2-compound","v40-district","jadie-residence","noll-new-cairo","ever-new-cairo","talda","square-one","the-gray-hdp","grand-lane","terrace-sheikh-zayed","club-hills-residence","the-island-marina-5","naia-west","katameya-forty","capital-gardens","eastshire","cityzen","keeva","business-district","el-patio-townside","rock-green","rock-white","rock-yard","bluetree","the-c","azzar-islands","il-latini-sed","beachfront-towers","palm-hills-october","esse-residence-nac"];
for (const s of missing) {
  const c = staticCompounds.find((x) => x.slug === s);
  if (!c) { console.log(s, "| NOT FOUND"); continue; }
  console.log([s, c.name, c.developer, c.destination, (c as any).masterPlanUrl ?? "-"].join(" | "));
}
