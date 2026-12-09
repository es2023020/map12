import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import { useNavigate } from "@tanstack/react-router";
import { destinations } from "@/data/destinations";
import { compounds } from "@/data/compounds";

// A real map in the hero: it drags, pinches and double-click zooms, and every pin is a
// live link to its project. It still has no map chrome: no zoom buttons, no layer
// switcher, no attribution strip, no scale bar. Wheel zoom stays off until someone
// clicks the map, so scrolling the home page is never trapped by the hero.
const dotIcon = L.divIcon({
  html: '<span class="atlas-hero-dot"></span>',
  className: "atlas-hero-dot-wrap",
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

// The three destination labels the hero shows, read from the data rather than typed.
const labelled = ["ras-el-hekma", "hacienda-bay", "marassi"];

export function HeroMap({ className }: { className?: string }) {
  const [ready, setReady] = useState(false);
  const [wheelOn, setWheelOn] = useState(false);
  // On a touch screen the hero map starts with drag switched off, so a finger that
  // lands on it still scrolls the page. One tap hands the map the gesture.
  const [coarse, setCoarse] = useState(false);
  const [armed, setArmed] = useState(false);
  // The hero map is a narrow band on a phone, so it frames the pins itself instead of
  // inheriting the desktop centre: nothing gets sliced at an edge and the pins are not
  // jammed into a corner.
  const [compact, setCompact] = useState(false);
  const [map, setMap] = useState<L.Map | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setReady(true);
    setCoarse(typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);
    const mq = window.matchMedia("(max-width: 1023px)");
    setCompact(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!map) return;
    const arm = () => {
      setWheelOn(true);
      setArmed(true);
    };
    map.on("click", arm);
    return () => {
      map.off("click", arm);
    };
  }, [map]);

  const pins = useMemo(
    () =>
      compounds.filter(
        (c) =>
          typeof c.lat === "number" &&
          typeof c.lng === "number" &&
          Number.isFinite(c.lat) &&
          Number.isFinite(c.lng) &&
          (c.destination === "ras-el-hekma" || c.destination === "sidi-abdelrahman"),
      ),
    [],
  );

  const labels = destinations.filter((d) => labelled.includes(d.slug));

  useEffect(() => {
    if (!map || !compact) return;
    // A phone hero is a narrow band, so it gets its own framing: a step further out
    // than the desktop view and centred on the pinned coast, so no destination label
    // is sliced by the frame and the pins are not jammed into a corner.
    map.invalidateSize();
    map.setView([31.0, 28.45], 8, { animate: false });
  }, [map, compact]);

  return (
    <div className={className}>
      <style>{`
        .atlas-hero-dot {
          display: block;
          width: 9px;
          height: 9px;
          border-radius: 999px;
          background: #35d0c0;
          box-shadow: 0 0 0 2px rgba(11, 34, 51, 0.85), 0 0 0 4px rgba(53, 208, 192, 0.22), 0 0 12px 4px rgba(53, 208, 192, 0.35);
        }
        .atlas-hero-dot-wrap { background: transparent; border: 0; }
        .atlas-hero-dot-wrap:hover .atlas-hero-dot {
          background: #ffffff;
          box-shadow: 0 0 0 2px rgba(11, 34, 51, 0.85), 0 0 0 5px rgba(53, 208, 192, 0.45), 0 0 14px 6px rgba(53, 208, 192, 0.5);
        }
        .atlas-hero-label {
          background: transparent;
          border: 0;
          box-shadow: none;
          padding: 0;
          color: #e8eef2;
          font-size: 11px;
          letter-spacing: 0.04em;
        }
        .atlas-hero-label::before { display: none; }
        .atlas-hero-tip {
          background: rgba(11, 34, 51, 0.94);
          border: 1px solid rgba(53, 208, 192, 0.35);
          border-radius: 6px;
          color: #ffffff;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 8px;
          box-shadow: none;
        }
        .atlas-hero-tip::before { display: none; }
        .leaflet-container { background: #0b2233; }
      `}</style>
      {ready && (
        <MapContainer
          ref={setMap}
          center={[31.02, 28.6]}
          zoom={9}
          zoomControl={false}
          attributionControl={false}
          dragging={!coarse || armed}
          scrollWheelZoom={wheelOn}
          doubleClickZoom
          touchZoom
          keyboard
          boxZoom
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" maxZoom={19} />
          {pins.map((c) => (
            <Marker
              key={c.slug}
              position={[c.lat as number, c.lng as number]}
              icon={dotIcon}
              keyboard={false}
              eventHandlers={{
                click: () => navigate({ to: "/projects/$slug", params: { slug: c.slug } }),
              }}
            >
              <Tooltip direction="top" offset={[0, -8]} className="atlas-hero-tip" opacity={1}>
                {c.name}
              </Tooltip>
            </Marker>
          ))}
          {labels.map((d) => (
            <Marker key={d.slug} position={d.center} icon={dotIcon} interactive={false}>
              <Tooltip permanent direction="right" offset={[8, 0]} className="atlas-hero-label" opacity={1}>
                {d.name}
              </Tooltip>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
}
