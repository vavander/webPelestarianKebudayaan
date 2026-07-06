"use client";

import dynamic from "next/dynamic";
import type { MapMarker } from "./heritage-map";

// Leaflet needs the browser — load the map client-side only.
const HeritageMap = dynamic(() => import("./heritage-map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-surface-container text-on-surface-variant">
      Memuat peta…
    </div>
  ),
});

export function MapView({ markers }: { markers: MapMarker[] }) {
  return <HeritageMap markers={markers} />;
}
