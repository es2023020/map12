/**
 * Master plans for projects that have none in the generated project data.
 *
 * compounds.generated.ts is written by the admin save action, so a plan added there by hand
 * would be lost on the next save. These entries fill the gap instead, and only for a project
 * that has no masterPlanUrl of its own: an existing plan is never replaced.
 *
 * Files live at public/projects/<slug>/master-plan.jpg.
 */
export const masterPlanOverrides: Record<string, string> = {
  "kayan-city": "/Masterplans/kayan-city.jpg",
  "eastvale": "/Masterplans/eastvale.jpg",
  "v40-district": "/projects/v40-district/master-plan.jpg",
  "el-patio-townside": "/projects/el-patio-townside/master-plan.jpg",
  "naia-west": "/projects/naia-west/master-plan.jpg",
  "talda": "/projects/talda/master-plan.jpg",
  "square-one": "/projects/square-one/master-plan.jpg",
  "the-gray-hdp": "/projects/the-gray-hdp/master-plan.jpg",
  "grand-lane": "/projects/grand-lane/master-plan.jpg",
  "terrace-sheikh-zayed": "/projects/terrace-sheikh-zayed/master-plan.jpg",
  "club-hills-residence": "/projects/club-hills-residence/master-plan.jpg",
  "the-island-marina-5": "/projects/the-island-marina-5/master-plan.jpg",
  "rock-green": "/projects/rock-green/master-plan.jpg",
  "rock-white": "/projects/rock-white/master-plan.jpg",
  "rock-yard": "/projects/rock-yard/master-plan.jpg",
  "eastshire": "/projects/eastshire/master-plan.jpg",
  "cityzen": "/projects/cityzen/master-plan.jpg",
  "noll-new-cairo": "/projects/noll-new-cairo/master-plan.jpg",
  "jadie-residence": "/projects/jadie-residence/master-plan.jpg",
  "101-premium-compound": "/projects/101-premium-compound/master-plan.jpg",
  "riza-2-compound": "/projects/riza-2-compound/master-plan.jpg",
  "capital-gardens": "/projects/capital-gardens/master-plan.jpg",
  "palm-hills-october": "/projects/palm-hills-october/master-plan.jpg",
  "beachfront-towers": "/projects/beachfront-towers/master-plan.jpg",
  "bluetree": "/projects/bluetree/master-plan.jpg",
  "the-c": "/projects/the-c/master-plan.jpg",
  "keeva": "/projects/keeva/master-plan.jpg",
  "rosail-city": "/projects/rosail-city/master-plan.jpg",
  "business-district": "/projects/business-district/master-plan.jpg",
};
