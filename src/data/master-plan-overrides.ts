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
  "v40-district": "/projects/v40-district/master-plan.jpg",
  "el-patio-townside": "/projects/el-patio-townside/master-plan.jpg",
  "naia-west": "/projects/naia-west/master-plan.jpg",
};
