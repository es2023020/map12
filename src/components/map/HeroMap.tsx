import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import { destinations } from "@/data/destinations";
import { compounds } from "@/data/compounds";

// A still, decorative map for the home hero: no zoom buttons, no layer switcher, no
// attribution strip, no scale bar. It is a picture of where the atlas covers, and the
// button above it goes to the real map.
const dotIcon = L.divIcon({
  html: '<span class="atlas-hero-dot"></span>',
  className: "atlas-hero-dot-wrap",
  iconSize: [10, 10],
  iconAnchor: [5, 5],
});

// The three destination labels the hero shows, read from the data rather than typed.
const labelled = ["ras-el-hekma", "hacienda-bay", "marassi"];

export function HeroMap({ className }: { className?: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const pins = compounds.filter(
    (c) =>
      typeof c.lat === "number" &&
      typeof c.lng === "number" &&
      Number.isFinite(c.lat) &&
      Number.isFinite(c.lng) &&
      (c.destination === "ras-el-hekma" || c.destination === "sidi-abdelrahman"),
  );

  const labels = destinations.filter((d) => labelled.includes(d.slug));

  return (
    <div className={className}>
      <style>{`
        .atlas-hero-dot {
          display: block;
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: #35d0c0;
          box-shadow: 0 0 0 3px rgba(53, 208, 192, 0.18), 0 0 12px 5px rgba(53, 208, 192, 0.35);
        }
        .atlas-hero-dot-wrap { background: transparent; border: 0; }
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
        .leaflet-container { background: #0b2233; }
      `}</style>
      {ready && (
        <MapContainer
          center={[31.02, 28.6]}
          zoom={9}
          zoomControl={false}
          attributionControl={false}
          dragging={false}
          scrollWheelZoom={false}
          doubleClickZoom={false}
          touchZoom={false}
          keyboard={false}
          boxZoom={false}
          zoomSnap={0}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" maxZoom={19} />
          {pins.map((c) => (
            <Marker key={c.slug} position={[c.lat as number, c.lng as number]} icon={dotIcon} interactive={false} />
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
