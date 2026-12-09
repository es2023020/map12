import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap,
  useMapEvents,
  ZoomControl,
  LayersControl,
  ScaleControl,
  LayerGroup,
  Polygon,
} from "react-leaflet";
import L from "leaflet";
import { useLeafletContext } from "@react-leaflet/core";
import { buildProjectPopupHtml } from "@/lib/map-popup";
import type { FlyTarget } from "./fly-target";
import { nearestPin } from "./nearest-pin";
import { useCurrency } from "@/lib/use-currency";
import { formatCurrency } from "@/lib/currency";

function MapClickEvents({ onMapClick }: { onMapClick?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}
import type { Compound } from "@/data/compounds";
import { destinations, destinationColor } from "@/data/destinations";
import { landmarks as allLandmarks, landmarkColors, type Landmark } from "@/data/landmarks";
import { availability } from "@/data/availability";
import {
  WIKIMAPIA_API_KEY,
  resolveWikimapiaLocation,
  wikimapiaLocations,
  getWikimapiaBoxPlaces,
  type WikimapiaPlace,
} from "@/lib/wikimapia";

// Override getTileUrl directly — Leaflet's {s} substitution doesn't work well
// for Wikimapia's numeric subdomain scheme (i0–i15), so we build the URL ourselves.
const WikimapiaTileLayerClass = L.TileLayer.extend({
  getTileUrl: function (coords: L.Coords) {
    const x = coords.x;
    const y = coords.y;
    const z = (this as any)._getZoomForUrl();
    const num = (((x % 4) + 4) % 4) + (((y % 4) + 4) % 4) * 4;
    return `https://i${num}.wikimapia.org/?x=${x}&y=${y}&zoom=${z}&type=&lng=0&key=${WIKIMAPIA_API_KEY}`;
  },
});

function CustomWikimapiaTileLayer({ opacity = 1.0 }: { opacity?: number }) {
  // Attach to the surrounding layer container (the LayersControl base layer group),
  // never straight to the map: adding it to the map made this layer render on top of
  // every base layer, so the satellite imagery was hidden behind Wikimapia tiles.
  const context = useLeafletContext();
  useEffect(() => {
    const container = (context.layerContainer ?? context.map) as L.Map | L.LayerGroup;
    const layer = new (WikimapiaTileLayerClass as any)("", {
      maxZoom: 19,
      opacity,
      attribution: '&copy; <a href="http://wikimapia.org" target="_blank" rel="noopener noreferrer">Wikimapia.org</a>',
    });
    container.addLayer(layer);
    return () => {
      container.removeLayer(layer);
    };
  }, [context, opacity]);
  return null;
}


function getAvailableCount(slug: string): number {
  return availability.find((a) => a.slug === slug)?.totalAvailable ?? 0;
}

function projectIcon(c: Compound, active: boolean, stackCount = 0) {
  const color = destinationColor(c.destination);
  const avail = getAvailableCount(c.slug);
  const availBadge =
    avail > 0 ? `<span class="pt-dot-avail">${avail > 99 ? "99+" : avail}</span>` : "";
  const star = c.flagship ? `<span class="pt-dot-star">★</span>` : "";
  const sizeClass = active ? "pt-dot-lg" : "pt-dot-sm";
  const pulse = active ? `<div class="pt-dot-pulse"></div>` : "";
  const stack = stackCount > 1 ? `<span class="pt-dot-stack">${stackCount}</span>` : "";
  const html = `<div class="pt-dot-wrap">
    ${pulse}
    <div class="pt-dot ${sizeClass} ${active ? "active" : ""}" style="background:${color}"></div>
    ${star}
    ${availBadge}
    ${stack}
  </div>`;
  return L.divIcon({
    html,
    className: "pt-dot-icon",
    iconSize: active ? [28, 28] : [14, 14],
    iconAnchor: active ? [14, 14] : [7, 7],
  });
}

function FocusedProjectPolygon({ focused }: { focused: any }) {
  if (!focused) return null;
  const wmLoc = resolveWikimapiaLocation(focused.slug) || resolveWikimapiaLocation(focused.name);
  const polygon = wmLoc?.polygon || focused.polygon;
  if (!polygon || polygon.length <= 2) return null;
  // Only draw an outline that actually surrounds the project's pin: the Wikimapia name match
  // is loose enough to return a plot in another part of the country.
  if (typeof focused.lat === "number" && typeof focused.lng === "number") {
    const cy = polygon.reduce((s: number, p: any) => s + p.y, 0) / polygon.length;
    const cx = polygon.reduce((s: number, p: any) => s + p.x, 0) / polygon.length;
    if (Math.abs(cy - focused.lat) > 0.02 || Math.abs(cx - focused.lng) > 0.02) return null;
  }

  const positions = polygon.map((p: any) => [p.y, p.x] as [number, number]);

  return (
    <Polygon
      positions={positions}
      pathOptions={{
        color: "#ea580c",
        fillColor: "#f97316",
        fillOpacity: 0.35,
        weight: 3.5,
        dashArray: "6, 6",
      }}
    >
      <Tooltip permanent direction="center" opacity={0.9}>
        <span style={{ fontWeight: 800, color: "#9a3412", fontSize: "11px" }}>📍 {focused.name} Plot</span>
      </Tooltip>
    </Polygon>
  );
}

function landmarkIcon(l: Landmark) {
  const color = landmarkColors[l.category];
  const html = `<div class="pt-lm"><span class="pt-lm-dot" style="background:${color}"></span><span class="pt-lm-label">${l.name}</span></div>`;
  return L.divIcon({ html, className: "pt-lm-icon", iconSize: [10, 10], iconAnchor: [5, 5] });
}

function FlyTo({ target }: { target?: FlyTarget | null }) {
  const map = useMap();
  const lat = target?.center?.[0];
  const lng = target?.center?.[1];
  const zoom = target?.zoom;
  const token = target?.token;

  useEffect(() => {
    if (!token || typeof lat !== "number" || typeof lng !== "number") return;
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    // Surrounding panels resize the map container after Leaflet measured it, which leaves the
    // pin off-centre. Re-measure before flying so the searched project lands in view.
    const fly = () => {
      const size = map.getSize();
      // On phones the map lives behind a tab that hides it, and a hidden panel measures 0x0.
      // Leaflet turns a 0x0 size into NaN coordinates inside flyTo and throws, which used to
      // take the whole page down. Wait for a real size instead of flying blind.
      if (!size || size.x === 0 || size.y === 0) return false;
      try {
        map.invalidateSize();
        map.flyTo([lat, lng], Number.isFinite(zoom) ? (zoom as number) : map.getZoom(), {
          duration: 1.0,
        });
      } catch (err) {
        // A bad target must never break the page; the pin is still on the map either way.
        console.error("Map fly-to skipped:", err);
      }
      return true;
    };

    if (fly()) return;

    const container = map.getContainer();
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            if (fly()) observer?.disconnect();
          });
    observer?.observe(container);
    const giveUp = window.setTimeout(() => observer?.disconnect(), 6000);
    return () => {
      observer?.disconnect();
      window.clearTimeout(giveUp);
    };
  }, [token, lat, lng, zoom, map]);

  return null;
}

// How far from a pin's centre a thumb may land and still mean that pin.
const PIN_TAP_RADIUS_PX = 22;

/**
 * Phone-only tap resolution. On a narrow screen the pin icons stop taking pointer events, and a
 * tap on the map is matched to the nearest pin within a small radius instead. Desktop and tablet
 * keep Leaflet's own hit testing untouched: the pin under the cursor always wins, and a click in
 * open map stays a click in open map.
 */
function NearestPinTap({
  pins,
  onSelect,
}: {
  pins: { slug: string; lat: number; lng: number }[];
  onSelect?: (slug: string) => void;
}) {
  const map = useMap();
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const container = map.getContainer();
    container.classList.toggle("pt-coarse-hit", narrow);
    return () => container.classList.remove("pt-coarse-hit");
  }, [narrow, map]);

  useEffect(() => {
    if (!narrow || !onSelect) return;
    const onMapClick = (event: L.LeafletMouseEvent) => {
      const points = pins.map((p) => {
        const point = map.latLngToContainerPoint([p.lat, p.lng]);
        return { slug: p.slug, x: point.x, y: point.y };
      });
      const slug = nearestPin(points, event.containerPoint, PIN_TAP_RADIUS_PX);
      if (slug) onSelect(slug);
    };
    map.on("click", onMapClick);
    return () => {
      map.off("click", onMapClick);
    };
  }, [narrow, onSelect, pins, map]);

  return null;
}

type Props = {  compounds: Compound[];
  initialCenter?: [number, number];
  initialZoom?: number;
  focus?: Compound | null;
  activeSlug?: string | null;
  onSelect?: (slug: string) => void;
  onMapClick?: (lat: number, lng: number) => void;
  showLandmarks?: boolean;
  landmarks?: Landmark[];
  className?: string;
  /** Where the map should fly to after mount. Also drives area and single-match search. */
  flyTarget?: FlyTarget | null;
};

export function MapView({
  compounds,
  initialCenter = [29.5, 31.0],
  initialZoom = 6,
  focus,
  activeSlug,
  onSelect,
  onMapClick,
  showLandmarks = true,
  landmarks: lmProp,
  className,
  flyTarget,
}: Props) {
  const { currency } = useCurrency();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const activeId = activeSlug ?? focus?.slug ?? null;

  // The map flies to the project's own pin, the same coordinate its marker is drawn at.
  // This used to prefer a Wikimapia lookup, whose loose name matching sent 113 projects to a
  // point more than 500 m from their own pin (Marassi Red Sea landed in Alexandria, 686 km
  // away). Wikimapia is still used for outlines, never for where the map goes.
  const rawFocused = focus ?? (activeId ? (compounds.find((c) => c.slug === activeId) ?? null) : null);
  const focused = useMemo(() => {
    if (!rawFocused) return null;
    if (
      typeof rawFocused.lat !== "number" ||
      typeof rawFocused.lng !== "number" ||
      !Number.isFinite(rawFocused.lat) ||
      !Number.isFinite(rawFocused.lng)
    ) {
      return null;
    }
    return rawFocused;
  }, [rawFocused]);

  // A project picked from search must be on the map even when the active filters leave it
  // out of the list, otherwise the map flies to a point with no pin on it.
  const markerList = useMemo(() => {
    if (!focused) return compounds;
    return compounds.some((c) => c.slug === focused.slug) ? compounds : [...compounds, focused];
  }, [compounds, focused]);

  // Projects that share one coordinate are shown with a count, so landing on a shared point
  // reads as "several projects here" rather than as the wrong project.
  const coordKeyOf = (c: Compound) => `${Number(c.lat).toFixed(4)},${Number(c.lng).toFixed(4)}`;
  const coordGroups = useMemo(() => {
    const groups = new Map<string, Compound[]>();
    for (const c of markerList) {
      if (
        typeof c.lat !== "number" ||
        typeof c.lng !== "number" ||
        !Number.isFinite(c.lat) ||
        !Number.isFinite(c.lng)
      )
        continue;
      const key = coordKeyOf(c);
      const list = groups.get(key);
      if (list) list.push(c);
      else groups.set(key, [c]);
    }
    return groups;
  }, [markerList]);
  const stackCountOf = (c: Compound) => (coordGroups.get(coordKeyOf(c)) ?? []).length;

  const baseIcons = useMemo(
    () => new Map(markerList.map((c) => [c.slug, projectIcon(c, false, stackCountOf(c))])),
    [markerList, coordGroups],
  );
  const activeIcon = useMemo(() => {
    if (!activeId) return null;
    const activeComp = markerList.find((c) => c.slug === activeId);
    return activeComp ? projectIcon(activeComp, true, stackCountOf(activeComp)) : null;
  }, [activeId, markerList, coordGroups]);
  const lmList = lmProp ?? allLandmarks;
  const lmIcons = useMemo(() => new Map(lmList.map((l) => [l.id, landmarkIcon(l)])), [lmList]);
  // Every pin the map actually draws, for phone tap resolution.
  const pinPoints = useMemo(
    () =>
      markerList
        .filter(
          (c) =>
            typeof c.lat === "number" &&
            typeof c.lng === "number" &&
            Number.isFinite(c.lat) &&
            Number.isFinite(c.lng),
        )
        .map((c) => ({ slug: c.slug, lat: c.lat as number, lng: c.lng as number })),
    [markerList],
  );
  const containerRef = useRef<HTMLDivElement>(null);

  if (!ready) {
    return (
      <div ref={containerRef} className={className} style={{ background: "oklch(0.92 0.03 220)" }}>
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          Loading map…
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <style>{`
        .pt-dot-avail {
          position: absolute;
          top: -7px;
          right: -9px;
          background: #f97316;
          color: #fff;
          font-size: 8px;
          font-weight: 700;
          border-radius: 99px;
          padding: 1px 3px;
          line-height: 1.3;
          white-space: nowrap;
          border: 1px solid white;
          z-index: 2;
        }
        .pt-popup-img {
          width: 100%;
          height: 120px;
          object-fit: cover;
          border-radius: 8px 8px 0 0;
          display: block;
        }
        .pt-popup-body { padding: 10px 12px 12px; }
        .pt-popup-name { font-size: 13px; font-weight: 700; color: #1a2b3c; margin: 0 0 2px; line-height: 1.3; }
        .pt-popup-dev { font-size: 11px; color: #64748b; margin: 0 0 8px; }
        .pt-popup-stats { display: flex; gap: 10px; margin-bottom: 8px; }
        .pt-popup-stat { flex: 1; }
        .pt-popup-stat-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.08em; color: #94a3b8; margin-bottom: 1px; }
        .pt-popup-stat-value { font-size: 12px; font-weight: 600; color: #1a2b3c; }
        .pt-popup-avail { font-size: 11px; color: #16a34a; font-weight: 600; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 4px 8px; display: inline-block; margin-bottom: 8px; }
        .pt-popup-avail-none { font-size: 11px; color: #d97706; font-weight: 600; background: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; padding: 4px 8px; display: inline-block; margin-bottom: 8px; }
        .pt-popup-types { display: flex; flex-wrap: wrap; gap: 3px; margin-bottom: 8px; }
        .pt-popup-type { font-size: 10px; background: #f1f5f9; color: #475569; border-radius: 99px; padding: 2px 7px; font-weight: 500; }
        .pt-popup-btn { display: block; width: 100%; text-align: center; background: #1a2b3c; color: #fff; border-radius: 6px; padding: 7px 10px; font-size: 12px; font-weight: 600; text-decoration: none; margin-top: 4px; }
        .pt-popup-btn:hover { background: #2a3f55; }
        .pt-popup-shared { font-size: 10px; color: #7c2d12; background: #fff7ed; border: 1px solid #fed7aa; border-radius: 6px; padding: 4px 8px; margin-bottom: 8px; line-height: 1.35; }
        .pt-dot-stack {
          position: absolute;
          bottom: -7px;
          left: -8px;
          background: #1a2b3c;
          color: #fff;
          font-size: 8px;
          font-weight: 700;
          border-radius: 99px;
          padding: 0 3px;
          line-height: 1.4;
          border: 1px solid #fff;
          z-index: 2;
        }
        .leaflet-popup-content-wrapper { border-radius: 10px !important; padding: 0 !important; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.15) !important; border: 1px solid #e2e8f0 !important; }
        .leaflet-popup-content { margin: 0 !important; width: 220px !important; }
        .leaflet-popup-tip-container { margin-top: -1px; }
        .pt-wm-pin { width: 12px; height: 12px; display: flex; align-items: center; justify-center: center; }
        .pt-wm-dot { width: 8px; height: 8px; background: #f97316; border: 1.5px solid #ffffff; border-radius: 99px; box-shadow: 0 0 6px rgba(249, 115, 22, 0.6); }
        @keyframes pt-pulse-beacon {
          0% { transform: scale(0.6); opacity: 0.9; }
          100% { transform: scale(2.8); opacity: 0; }
        }
        .pt-dot-pulse {
          position: absolute;
          top: -4px;
          left: -4px;
          width: 28px;
          height: 28px;
          border-radius: 9999px;
          background: #f97316;
          animation: pt-pulse-beacon 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
          pointer-events: none;
          z-index: 0;
        }
      `}</style>
      <MapContainer
        center={
          focused && typeof focused.lat === "number" && typeof focused.lng === "number" && Number.isFinite(focused.lat) && Number.isFinite(focused.lng)
            ? [focused.lat, focused.lng]
            : (Array.isArray(initialCenter) && Number.isFinite(initialCenter[0]) && Number.isFinite(initialCenter[1])
                ? initialCenter
                : [29.5, 31.0])
        }
        zoom={focused ? Math.max(14, initialZoom) : initialZoom}
        zoomControl={false}
        scrollWheelZoom
        preferCanvas={false}
        style={{ height: "100%", width: "100%" }}
      >
        <MapClickEvents onMapClick={onMapClick} />
        <FocusedProjectPolygon focused={focused} />
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Satellite">
            <TileLayer
              attribution="Tiles &copy; Esri"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              maxZoom={19}
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Wikimapia Map (Real Wikimapia)">
            <LayerGroup>
              <TileLayer
                attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                maxZoom={19}
              />
              <CustomWikimapiaTileLayer opacity={1.0} />
            </LayerGroup>
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Wikimapia Satellite Hybrid">
            <LayerGroup>
              <TileLayer
                attribution="Tiles &copy; Esri"
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                maxZoom={19}
              />
              <CustomWikimapiaTileLayer opacity={0.85} />
            </LayerGroup>
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="OpenStreetMap">
            <TileLayer
              attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxZoom={19}
            />
          </LayersControl.BaseLayer>

          <LayersControl.Overlay name="Wikimapia Outlines &amp; Polygons">
            <WikimapiaPlacesOverlay />
          </LayersControl.Overlay>
          <LayersControl.Overlay name="Project Markers &amp; Pins" checked>
            <LayerGroup>
              {markerList.map((c) => {
                if (typeof c.lat !== "number" || typeof c.lng !== "number" || !Number.isFinite(c.lat) || !Number.isFinite(c.lng)) return null;
                const sharedCount = stackCountOf(c);
                const othersHere = (coordGroups.get(coordKeyOf(c)) ?? []).filter((x) => x.slug !== c.slug);
                const areaColor_ = destinationColor(c.destination);
                const avail = getAvailableCount(c.slug);
                const popupHtml = buildProjectPopupHtml({
                  name: c.name,
                  slug: c.slug,
                  developer: c.developer,
                  hero: c.hero,
                  priceFrom: c.priceFrom,
                  currency,
                  deliveryYear: c.deliveryYear,
                  status: c.status,
                  km: c.km,
                  availableCount: avail,
                  types: c.types ?? [],
                  sharedCount,
                  sharedNames: othersHere.map((x) => x.name),
                  sharedTotal: othersHere.length,
                });

                return (
                  <Marker
                    key={c.slug}
                    position={[c.lat, c.lng]}
                    icon={
                      c.slug === activeId && activeIcon
                        ? activeIcon
                        : baseIcons.get(c.slug) || projectIcon(c, false)
                    }
                    eventHandlers={onSelect ? { click: () => onSelect(c.slug) } : undefined}
                  >
                    <Popup closeButton={true} maxWidth={220} minWidth={220}>
                      <div dangerouslySetInnerHTML={{ __html: popupHtml }} />
                    </Popup>
                    <Tooltip direction="top" offset={[0, -8]} opacity={0.96} permanent={c.slug === activeId}>
                      <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 1 }}>
                        {c.name} {c.km ? `(km ${c.km})` : ""}
                      </div>
                      <div style={{ fontSize: 10, color: "#64748b" }}>
                        {c.priceFrom > 0 ? `${formatCurrency(c.priceFrom, currency)}+` : "Price on Request"}
                        {avail > 0 ? ` · ${avail} units avail.` : ""}
                      </div>
                    </Tooltip>
                  </Marker>
                );
              })}
            </LayerGroup>
          </LayersControl.Overlay>
        </LayersControl>
        <ZoomControl position="bottomright" />
        <ScaleControl position="bottomleft" metric imperial={false} />
        <FlyTo target={flyTarget ?? null} />
        <NearestPinTap pins={pinPoints} onSelect={onSelect} />

        {showLandmarks &&
          lmList.map((l) => {
            if (typeof l.lat !== "number" || typeof l.lng !== "number" || !Number.isFinite(l.lat) || !Number.isFinite(l.lng)) return null;
            return (
              <Marker
                key={l.id}
                position={[l.lat, l.lng]}
                icon={lmIcons.get(l.id)!}
                interactive={false}
                keyboard={false}
              />
            );
          })}
      </MapContainer>
    </div>
  );
}

function WikimapiaPlacesOverlay() {
  const map = useMap();
  const [bounds, setBounds] = useState(() => map.getBounds());
  const [zoom, setZoom] = useState(() => map.getZoom());

  useEffect(() => {
    const updateView = () => {
      setBounds(map.getBounds());
      setZoom(map.getZoom());
    };
    map.on("moveend", updateView);
    return () => {
      map.off("moveend", updateView);
    };
  }, [map]);

  if (zoom < 12) return null;

  const places = Object.values(wikimapiaLocations).filter((p: any) => {
    if (!p.lat || !p.lng) return false;
    return (
      p.lat >= bounds.getSouth() &&
      p.lat <= bounds.getNorth() &&
      p.lng >= bounds.getWest() &&
      p.lng <= bounds.getEast()
    );
  });

  return (
    <LayerGroup>
      {places.map((place: any) => {
        const positions = place.polygon?.map((p: any) => [p.y, p.x] as [number, number]);
        if (!positions || positions.length <= 2) return null;
        return (
          <Polygon
            key={place.id || place.name}
            positions={positions}
            pathOptions={{ color: "#f97316", fillColor: "#f97316", fillOpacity: 0.15, weight: 1.5 }}
          />
        );
      })}
    </LayerGroup>
  );
}

export { destinations };
