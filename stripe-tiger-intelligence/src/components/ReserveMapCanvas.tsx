import React, { useState } from 'react';
import { CameraStation, Tiger } from '../types/intelligence';
import { MapPin, Navigation, Radio, Maximize2, Layers, Eye, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReserveMapCanvasProps {
  stations: CameraStation[];
  tigers: Tiger[];
  selectedTigerId?: string | null;
  onSelectTiger?: (tigerId: string) => void;
  compareTigerIds?: [string, string] | null;
  onStationSelect?: (station: CameraStation) => void;
  focusedLocation?: { lat: number; lng: number } | null;
}

export const ReserveMapCanvas: React.FC<ReserveMapCanvasProps> = ({
  stations,
  tigers,
  selectedTigerId,
  onSelectTiger,
  compareTigerIds,
  onStationSelect,
  focusedLocation
}) => {
  const [activeLayers, setActiveLayers] = useState({
    contour: true,
    stations: true,
    ranges: true,
    tracks: true,
    grid: true
  });

  const [hoveredStation, setHoveredStation] = useState<CameraStation | null>(null);

  // Helper coordinate mapper (maps lat/lng into SVG 800x500 box)
  // Lat range: 21.12 to 21.23 | Lng range: 77.90 to 78.00
  const projectCoords = (lat: number, lng: number) => {
    const minLat = 21.12;
    const maxLat = 21.23;
    const minLng = 77.90;
    const maxLng = 78.00;

    const x = ((lng - minLng) / (maxLng - minLng)) * 760 + 20;
    const y = 480 - ((lat - minLat) / (maxLat - minLat)) * 440;
    return { x, y };
  };

  // Polygon hull coordinates for T-017, T-023, T-031
  const t017Coords = [
    { lat: 21.185, lng: 77.935 },
    { lat: 21.192, lng: 77.962 },
    { lat: 21.170, lng: 77.975 },
    { lat: 21.155, lng: 77.955 },
    { lat: 21.162, lng: 77.930 }
  ].map((c) => projectCoords(c.lat, c.lng));

  const t023Coords = [
    { lat: 21.205, lng: 77.950 },
    { lat: 21.210, lng: 77.980 },
    { lat: 21.180, lng: 77.985 },
    { lat: 21.168, lng: 77.960 },
    { lat: 21.185, lng: 77.945 }
  ].map((c) => projectCoords(c.lat, c.lng));

  const t031Coords = [
    { lat: 21.155, lng: 77.910 },
    { lat: 21.160, lng: 77.940 },
    { lat: 21.135, lng: 77.945 },
    { lat: 21.130, lng: 77.915 }
  ].map((c) => projectCoords(c.lat, c.lng));

  const pointsToSVGPath = (points: { x: number; y: number }[]) => {
    return points.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '') + ' Z';
  };

  return (
    <div className="relative w-full h-full bg-[#0A0D08] border border-[#30382C] overflow-hidden select-none bracket-corners font-mono-tech flex flex-col justify-between">
      {/* SVG Map Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <svg viewBox="0 0 800 500" className="w-full h-full object-cover">
          {/* Defs for Hatching & Radar Gradients */}
          <defs>
            <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1A2218" stroke-width="1" />
            </pattern>

            <pattern id="overlap-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#C7A85A" stroke-width="2.5" opacity="0.6" />
            </pattern>

            <linearGradient id="t017-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C7A85A" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#C7A85A" stopOpacity="0.05" />
            </linearGradient>

            <linearGradient id="t023-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C9A72" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#7C9A72" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Grid Layer */}
          {activeLayers.grid && <rect width="800" height="500" fill="url(#map-grid)" />}

          {/* Topographic Elevation Contour Lines */}
          {activeLayers.contour && (
            <g opacity="0.4" fill="none" stroke="#253022" stroke-width="1">
              <path d="M 50 100 Q 200 40 400 80 T 750 120" />
              <path d="M 30 180 Q 250 120 450 160 T 780 200" />
              <path d="M 20 260 Q 300 200 500 240 T 790 300" stroke-width="1.5" stroke="#30382C" />
              <path d="M 40 340 Q 220 280 480 320 T 760 380" />
              <path d="M 60 420 Q 350 360 550 400 T 740 450" />
              {/* Mountain Escarpment Peak Curves */}
              <circle cx="500" cy="180" r="90" stroke="#30382C" stroke-dasharray="4,4" />
              <circle cx="500" cy="180" r="50" stroke="#30382C" />
              <circle cx="220" cy="320" r="70" stroke="#30382C" stroke-dasharray="4,4" />
            </g>
          )}

          {/* River Stream Vector */}
          <path
            d="M 20 50 Q 200 140 320 260 T 600 480"
            fill="none"
            stroke="#263834"
            stroke-width="3"
            opacity="0.7"
          />

          {/* Reserve Boundary Outer Polygon */}
          <rect
            x="40"
            y="30"
            width="720"
            height="440"
            fill="none"
            stroke="#30382C"
            stroke-width="1.5"
            stroke-dasharray="6,6"
          />

          {/* Territory Polygons */}
          {activeLayers.ranges && (
            <g>
              {/* T-017 Territory */}
              {(!selectedTigerId || selectedTigerId === 'T-017' || compareTigerIds?.includes('T-017')) && (
                <g>
                  <path
                    d={pointsToSVGPath(t017Coords)}
                    fill="url(#t017-grad)"
                    stroke="#C7A85A"
                    stroke-width={selectedTigerId === 'T-017' || compareTigerIds?.includes('T-017') ? '2.5' : '1.5'}
                    stroke-dasharray={selectedTigerId === 'T-017' ? 'none' : '4,2'}
                  />
                  {/* Centroid Tag */}
                  <circle cx="450" cy="220" r="4" fill="#C7A85A" />
                  <text x="460" y="224" fill="#C7A85A" font-size="10" font-weight="bold">
                    T-017 (42.8 km²)
                  </text>
                </g>
              )}

              {/* T-023 Territory */}
              {(!selectedTigerId || selectedTigerId === 'T-023' || compareTigerIds?.includes('T-023')) && (
                <g>
                  <path
                    d={pointsToSVGPath(t023Coords)}
                    fill="url(#t023-grad)"
                    stroke="#7C9A72"
                    stroke-width={selectedTigerId === 'T-023' || compareTigerIds?.includes('T-023') ? '2.5' : '1.5'}
                  />
                  <circle cx="560" cy="150" r="4" fill="#7C9A72" />
                  <text x="570" y="154" fill="#7C9A72" font-size="10" font-weight="bold">
                    T-023 (37.4 km²)
                  </text>
                </g>
              )}

              {/* T-031 Territory */}
              {(!selectedTigerId || selectedTigerId === 'T-031') && (
                <g>
                  <path
                    d={pointsToSVGPath(t031Coords)}
                    fill="#B74B3C"
                    fill-opacity="0.1"
                    stroke="#B74B3C"
                    stroke-width="1.5"
                    stroke-dasharray="2,2"
                  />
                  <circle cx="210" cy="380" r="4" fill="#B74B3C" />
                  <text x="220" y="384" fill="#B74B3C" font-size="10" font-weight="bold">
                    T-031 (28.5 km²)
                  </text>
                </g>
              )}

              {/* Overlap Hatch Area when Compare Mode Active */}
              {compareTigerIds && (
                <g>
                  {/* Overlap Intersect Polygon approximation */}
                  <polygon
                    points="450,220 540,190 510,250 460,260"
                    fill="url(#overlap-hatch)"
                    stroke="#C7A85A"
                    stroke-width="2"
                  />
                  <text x="470" y="240" fill="#E7E3D4" font-size="11" font-weight="bold" className="drop-shadow">
                    OVERLAP: 8.7 km² (20.3%)
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Animated Movement Tracks */}
          {activeLayers.tracks && (
            <g opacity="0.8">
              {/* T-017 Track Path */}
              <motion.path
                d="M 320 260 L 410 200 L 480 230 L 520 180"
                fill="none"
                stroke="#C7A85A"
                stroke-width="2"
                stroke-dasharray="4,4"
                animate={{ strokeDashoffset: [0, -20] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <circle cx="520" cy="180" r="5" fill="#C7A85A" className="animate-ping" />

              {/* T-023 Track Path */}
              <motion.path
                d="M 600 120 L 550 160 L 480 230"
                fill="none"
                stroke="#7C9A72"
                stroke-width="2"
                stroke-dasharray="4,4"
                animate={{ strokeDashoffset: [0, -20] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              />
            </g>
          )}

          {/* Radar Sweep Arc */}
          <g transform="translate(400, 250)" className="animate-radar origin-center opacity-30 pointer-events-none">
            <path d="M 0 0 L 380 -100 A 400 400 0 0 1 380 100 Z" fill="url(#t017-grad)" />
          </g>

          {/* Focused Alert Pin Pulse */}
          {focusedLocation && (
            <g>
              {(() => {
                const pt = projectCoords(focusedLocation.lat, focusedLocation.lng);
                return (
                  <g>
                    <circle cx={pt.x} cy={pt.y} r="24" fill="none" stroke="#B74B3C" stroke-width="2" className="animate-ping" />
                    <circle cx={pt.x} cy={pt.y} r="8" fill="#B74B3C" />
                    <text x={pt.x + 12} y={pt.y + 4} fill="#B74B3C" font-size="12" font-weight="bold">
                      TARGET ALERT LOCK
                    </text>
                  </g>
                );
              })()}
            </g>
          )}

          {/* Camera Stations Pins */}
          {activeLayers.stations &&
            stations.map((st) => {
              const pt = projectCoords(st.latitude, st.longitude);
              const isHovered = hoveredStation?.id === st.id;

              return (
                <g
                  key={st.id}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  className="cursor-pointer group"
                  onClick={() => onStationSelect && onStationSelect(st)}
                  onMouseEnter={() => setHoveredStation(st)}
                  onMouseLeave={() => setHoveredStation(null)}
                >
                  <circle
                    r={isHovered ? '8' : '5'}
                    fill={st.status === 'ONLINE' ? '#7C9A72' : '#C7A85A'}
                    stroke="#0B0D0A"
                    stroke-width="2"
                    className="transition-all duration-150"
                  />
                  {isHovered && <circle r="14" fill="none" stroke="#7C9A72" stroke-width="1.5" className="animate-ping" />}

                  <text
                    x="8"
                    y="4"
                    fill={isHovered ? '#C7A85A' : '#E7E3D4'}
                    font-size="9"
                    font-weight="bold"
                    className="pointer-events-none uppercase tracking-wider"
                  >
                    {st.id}
                  </text>
                </g>
              );
            })}
        </svg>
      </div>

      {/* Top Map Toolbar Controls */}
      <div className="relative z-10 p-3 flex justify-between items-start pointer-events-none">
        <div className="bg-[#0B0D0A]/90 border border-[#30382C] px-3 py-1.5 backdrop-blur text-xs space-y-1 pointer-events-auto">
          <div className="flex items-center gap-2 text-[#C7A85A] font-bold uppercase">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>TOPOGRAPHIC GIS MATRIX // SECTOR-04</span>
          </div>
          <div className="text-[10px] text-[#7C9A72]">
            BOUNDS: 21.120°N - 21.230°N | 77.900°E - 78.000°E
          </div>
        </div>

        {/* Layer Toggles */}
        <div className="bg-[#0B0D0A]/90 border border-[#30382C] p-1.5 backdrop-blur flex items-center gap-1 text-[11px] pointer-events-auto">
          <button
            onClick={() => setActiveLayers((prev) => ({ ...prev, ranges: !prev.ranges }))}
            className={`px-2 py-1 border transition-colors ${
              activeLayers.ranges ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A]' : 'border-transparent text-[#7C9A72]'
            }`}
          >
            RANGES
          </button>
          <button
            onClick={() => setActiveLayers((prev) => ({ ...prev, stations: !prev.stations }))}
            className={`px-2 py-1 border transition-colors ${
              activeLayers.stations ? 'border-[#7C9A72] bg-[#161B14] text-[#7C9A72]' : 'border-transparent text-[#7C9A72]'
            }`}
          >
            STATIONS
          </button>
          <button
            onClick={() => setActiveLayers((prev) => ({ ...prev, tracks: !prev.tracks }))}
            className={`px-2 py-1 border transition-colors ${
              activeLayers.tracks ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A]' : 'border-transparent text-[#7C9A72]'
            }`}
          >
            TRACKS
          </button>
        </div>
      </div>

      {/* Station Tooltip Hover Popup */}
      {hoveredStation && (
        <div className="absolute bottom-12 left-6 z-20 bg-[#0B0D0A] border border-[#C7A85A] p-3 text-xs space-y-1 bracket-corners max-w-xs shadow-xl">
          <div className="text-[#C7A85A] font-bold font-tech uppercase">{hoveredStation.name}</div>
          <div className="text-[#7C9A72] text-[11px]">
            GPS: {hoveredStation.latitude}° N, {hoveredStation.longitude}° E
          </div>
          <div className="text-[#E7E3D4] text-[11px]">CAPTURES: {hoveredStation.totalCaptures.toLocaleString()}</div>
          <div className="text-[#7C9A72] text-[11px]">LAST CAPTURE: {hoveredStation.lastCapture}</div>
          <div className="text-[#C7A85A] text-[10px] pt-1 border-t border-[#30382C]">
            INDIVIDUALS: {hoveredStation.identifiedTigers.join(', ')}
          </div>
        </div>
      )}

      {/* Bottom Map Status Readout */}
      <div className="relative z-10 p-3 border-t border-[#30382C] bg-[#0B0D0A]/90 backdrop-blur flex justify-between items-center text-[10px] text-[#7C9A72]">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#C7A85A]" /> T-017 (42.8 km²)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#7C9A72]" /> T-023 (37.4 km²)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#B74B3C]" /> T-031 (28.5 km²)
          </span>
        </div>
        <div>
          RADAR SWEEP: <span className="text-[#C7A85A]">ACTIVE</span>
        </div>
      </div>
    </div>
  );
};
