"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import Link from "next/link";

export interface MapMarker {
  id: string;
  title: string;
  label: string;
  type: "cagar-budaya" | "opk";
  lat: number;
  lng: number;
  href: string;
}

export default function HeritageMap({ markers }: { markers: MapMarker[] }) {
  // Center on the average of markers, fallback to Gorontalo.
  const center: [number, number] = markers.length
    ? [
        markers.reduce((s, m) => s + m.lat, 0) / markers.length,
        markers.reduce((s, m) => s + m.lng, 0) / markers.length,
      ]
    : [0.6999, 122.4467];

  return (
    <MapContainer
      center={center}
      zoom={markers.length > 1 ? 5 : 9}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((m) => {
        const color = m.type === "opk" ? "#0F0F0F" : "#C7A252";
        return (
          <CircleMarker
            key={m.id}
            center={[m.lat, m.lng]}
            radius={9}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: color,
              fillOpacity: 0.9,
            }}
          >
            <Popup>
              <div style={{ minWidth: 160 }}>
                <span
                  style={{
                    color: "#C7A252",
                    fontSize: 10,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    fontWeight: 700,
                  }}
                >
                  {m.label}
                </span>
                <div style={{ fontWeight: 700, fontSize: 15, margin: "2px 0 6px" }}>
                  {m.title}
                </div>
                <Link
                  href={m.href}
                  style={{ color: "#0F0F0F", fontWeight: 600, fontSize: 13 }}
                >
                  Lihat detail →
                </Link>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
