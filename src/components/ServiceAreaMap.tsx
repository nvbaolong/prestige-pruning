"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";

export type SuburbPin = {
  name: string;
  lat: number;
  lng: number;
  detail: string;
};

export const SUBURB_PINS: SuburbPin[] = [
  {
    name: "Eltham",
    lat: -37.7136,
    lng: 145.1481,
    detail: "Home base · Same-week inspections",
  },
  {
    name: "Diamond Creek",
    lat: -37.6736,
    lng: 145.1586,
    detail: "Local crews daily · Free written quotes",
  },
  {
    name: "Greensborough",
    lat: -37.7037,
    lng: 145.1079,
    detail: "Residential, schools & council work",
  },
  {
    name: "Montmorency",
    lat: -37.7186,
    lng: 145.1206,
    detail: "AS 4373 pruning & sectional removals",
  },
  {
    name: "Research",
    lat: -37.7022,
    lng: 145.1842,
    detail: "Bushland & habitat tree specialists",
  },
  {
    name: "Hurstbridge",
    lat: -37.6389,
    lng: 145.195,
    detail: "Acreage work & storm response",
  },
  {
    name: "Warrandyte",
    lat: -37.7429,
    lng: 145.2175,
    detail: "Mature eucalypts & crane removals",
  },
  {
    name: "Templestowe",
    lat: -37.7569,
    lng: 145.1456,
    detail: "Pruning, hedging & arborist reports",
  },
];

const DEFAULT_CENTER: [number, number] = [-37.708, 145.155];
const DEFAULT_ZOOM = 11;

function createPinIcon(active: boolean) {
  const bg = active ? "#9ccb3b" : "#2b5038";
  const ring = active ? "rgba(156,203,59,0.35)" : "rgba(43,80,56,0.22)";
  const iconColor = active ? "#14271c" : "#f3efe4";
  const size = active ? 40 : 32;

  return L.divIcon({
    className: "prestige-map-pin",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `
      <div style="
        width:${size}px;
        height:${size}px;
        border-radius:999px;
        background:${bg};
        box-shadow:0 0 0 ${active ? 7 : 4}px ${ring}, 0 6px 14px rgba(20,39,28,0.35);
        display:flex;
        align-items:center;
        justify-content:center;
        transition:all 0.2s ease;
        cursor:pointer;
      ">
        <svg width="${active ? 18 : 15}" height="${active ? 18 : 15}" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </div>
    `,
  });
}

type ServiceAreaMapProps = {
  selectedSuburb: string | null;
  onSelectSuburb: (suburb: string | null) => void;
};

export default function ServiceAreaMap({
  selectedSuburb,
  onSelectSuburb,
}: ServiceAreaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const onSelectRef = useRef(onSelectSuburb);
  onSelectRef.current = onSelectSuburb;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 18,
      }
    ).addTo(map);

    // Primary Diamond Valley & Melbourne North-East service coverage circle
    L.circle([-37.708, 145.155], {
      radius: 9500,
      color: "#2b5038",
      weight: 1.5,
      dashArray: "6 6",
      fillColor: "#58805b",
      fillOpacity: 0.12,
    }).addTo(map);

    // Add suburb markers
    const markers = new Map<string, L.Marker>();
    SUBURB_PINS.forEach((pin) => {
      const marker = L.marker([pin.lat, pin.lng], {
        icon: createPinIcon(false),
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:var(--font-dm-sans),sans-serif;padding:2px 2px;">
            <div style="font-weight:600;font-size:14px;color:#17201a;margin-bottom:2px;">${pin.name}</div>
            <div style="font-size:12px;color:#56615a;">${pin.detail}</div>
          </div>`,
          { closeButton: false, offset: [0, -2] }
        );

      marker.on("click", () => {
        onSelectRef.current(pin.name);
      });

      markers.set(pin.name, marker);
    });

    mapRef.current = map;
    markersRef.current = markers;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Sync marker icons, flyTo & popup whenever selectedSuburb changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker, name) => {
      marker.setIcon(createPinIcon(selectedSuburb === name));
    });

    if (!selectedSuburb || selectedSuburb === "All suburbs") {
      map.closePopup();
      map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.65 });
      return;
    }

    const pin = SUBURB_PINS.find((p) => p.name === selectedSuburb);
    if (pin) {
      map.flyTo([pin.lat, pin.lng], 13, { duration: 0.65 });
      const marker = markersRef.current.get(pin.name);
      marker?.openPopup();
    }
  }, [selectedSuburb]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full z-0"
      aria-label="Melbourne north-east service area map"
    />
  );
}
