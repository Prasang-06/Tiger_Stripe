// src/components/OccupancyPanel.tsx
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { db } from '../utils/db';
import { exportOccupanciesGeoJSON } from '../utils/occupancy';

interface OccupancyRecord {
  id: string;
  tigerId: string;
  hull: any; // GeoJSON Polygon geometry
  centroid: any; // GeoJSON Point geometry
  areaKm2: number;
  lastUpdated: string;
}

export const OccupancyPanel: React.FC = () => {
  const [occupancies, setOccupancies] = useState<OccupancyRecord[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await db.occupancies.toArray();
      setOccupancies(data);
    };
    load();
  }, []);

  const exportGeoJSON = async () => {
    const fc = await exportOccupanciesGeoJSON();
    const blob = new Blob([JSON.stringify(fc, null, 2)], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tiger_occupancies.geojson';
    a.click();
    URL.revokeObjectURL(url);
  };

  const getColor = (id: string) => {
    const hue = Math.abs(hashCode(id)) % 360;
    return `hsl(${hue}, 60%, 50%)`;
  };

  const hashCode = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return hash;
  };

  return (
    <div className="flex flex-col h-full p-4 space-y-4">
      <h2 className="text-2xl font-bold text-[#C7A85A]">Tiger Occupancy Map</h2>
      <button
        onClick={exportGeoJSON}
        className="self-start px-3 py-1 bg-[#161B14] text-[#C7A85A] border border-[#C7A85A] hover:bg-[#1A1E1A] transition-colors"
      >
        Export GeoJSON
      </button>
      <div className="flex-1">
        <MapContainer center={[0, 0] as any} zoom={2 as any} className="h-full w-full rounded-md">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {occupancies.map(o => (
            <Polygon key={o.id} positions={o.hull.coordinates} pathOptions={{ color: getColor(o.tigerId), fillOpacity: 0.3 }}>
              <Tooltip offset={[0, -10]}>🐅 {o.tigerId}<br/>Area: {o.areaKm2.toFixed(2)} km²</Tooltip>
            </Polygon>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
