// Builds the Leaflet popup markup for a project marker.
//
// This lives outside MapView.tsx for one reason: every value that goes into the
// string comes from project data, and project data is imported from developer
// spreadsheets and scraped sources. Nothing here may reach the DOM unescaped.

import { escapeHtml, safeUrl } from "./escape-html";
import { formatCurrency, type CurrencyCode } from "./currency";

export interface ProjectPopupInput {
  name: string;
  slug: string;
  developer?: string;
  hero?: string;
  priceFrom?: number;
  /** The currency the visitor is browsing in. */
  currency?: CurrencyCode;
  deliveryYear?: string | number;
  status?: string;
  km?: number | string | null;
  availableCount?: number;
  types?: string[];
  /** How many projects sit on this exact coordinate, when more than one does. */
  sharedCount?: number;
  sharedNames?: string[];
  sharedTotal?: number;
}

export function buildProjectPopupHtml(project: ProjectPopupInput): string {
  const name = escapeHtml(project.name);
  const slug = encodeURIComponent(project.slug);
  const priceFrom = Number(project.priceFrom ?? 0);

  const kmBadge = project.km
    ? `<span style="display:inline-block; font-size:10px; background:#f0f9ff; color:#0369a1; border:1px solid #bae6fd; padding:1px 5px; border-radius:4px; font-weight:600; margin-left:6px; vertical-align:middle;">km ${escapeHtml(project.km)}</span>`
    : "";

  const availStr =
    (project.availableCount ?? 0) > 0
      ? `<div class="pt-popup-avail">✓ ${escapeHtml(project.availableCount)} units available</div>`
      : `<div class="pt-popup-avail-none">⏳ Not updated yet</div>`;

  const sharedNames = (project.sharedNames ?? []).slice(0, 3);
  const sharedTotal = project.sharedTotal ?? (project.sharedNames ?? []).length;
  const sharedStr =
    sharedNames.length > 0
      ? `<div class="pt-popup-shared">${escapeHtml(project.sharedCount ?? sharedTotal)} projects share this point: ${sharedNames
          .map((n) => escapeHtml(n))
          .join(", ")}${sharedTotal > 3 ? ` and ${escapeHtml(sharedTotal - 3)} more` : ""}</div>`
      : "";

  const typesHtml = (project.types ?? [])
    .slice(0, 4)
    .map((t) => `<span class="pt-popup-type">${escapeHtml(t)}</span>`)
    .join("");

  return `
                  <img class="pt-popup-img" src="${escapeHtml(safeUrl(project.hero))}" alt="${name}" loading="lazy" />
                  <div class="pt-popup-body">
                    <p class="pt-popup-name">${name}${kmBadge}</p>
                    <p class="pt-popup-dev">${escapeHtml(project.developer)}</p>
                    <div class="pt-popup-stats">
                      <div class="pt-popup-stat">
                        <div class="pt-popup-stat-label">From</div>
                        <div class="pt-popup-stat-value">${priceFrom > 0 ? escapeHtml(formatCurrency(priceFrom, project.currency)) : "Price on Request"}</div>
                      </div>
                      <div class="pt-popup-stat">
                        <div class="pt-popup-stat-label">Delivery</div>
                        <div class="pt-popup-stat-value">${escapeHtml(project.deliveryYear)}</div>
                      </div>
                      <div class="pt-popup-stat">
                        <div class="pt-popup-stat-label">Status</div>
                        <div class="pt-popup-stat-value" style="color:${project.status === "RTM" ? "#16a34a" : "#2563eb"};font-size:10px;">${escapeHtml(project.status)}</div>
                      </div>
                    </div>
                    ${availStr}
                    ${sharedStr}
                    <div class="pt-popup-types">${typesHtml}</div>
                    <a class="pt-popup-btn" href="/projects/${escapeHtml(slug)}">View full project →</a>
                  </div>
                `;
}
