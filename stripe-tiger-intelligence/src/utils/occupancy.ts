// src/utils/occupancy.ts
import { db } from "./db";
import * as turf from "@turf/turf";

/**
 * Compute home‑range occupancy for each tiger based on captured locations.
 * Uses a simple convex‑hull (fast) via @turf/turf.
 * Stores result in the `occupancies` table.
 */
export async function computeOccupancies(): Promise<void> {
  // Gather all captures and group by individual (tiger) ID
  const captures = await db.captures.toArray();
  const groups: Record<string, { lat: number; lng: number }[]> = {};
  for (const cap of captures) {
    const tigerId = cap.individualId as string;
    if (!tigerId) continue;
    if (!groups[tigerId]) groups[tigerId] = [];
    groups[tigerId].push({ lat: cap.latitude, lng: cap.longitude });
  }

  // Process each tiger
  for (const [tigerId, pts] of Object.entries(groups)) {
    if (pts.length < 3) {
      // Not enough points for a polygon – skip
      continue;
    }
    const turfPoints = pts.map(p => turf.point([p.lng, p.lat]));
    const featureCollection = turf.featureCollection(turfPoints);
    const hull = turf.convex(featureCollection);
    if (!hull) continue;
    const centroid = turf.centroid(hull);
    const areaSqMeters = turf.area(hull);
    const areaKm2 = areaSqMeters / 1_000_000;

    // Upsert occupancy record
    await db.occupancies.put({
      id: crypto.randomUUID(),
      tigerId,
      hull: hull.geometry,
      centroid: centroid.geometry,
      areaKm2,
      lastUpdated: new Date().toISOString(),
    });
  }
}

/**
 * Export all occupancy polygons as a GeoJSON FeatureCollection.
 */
export async function exportOccupanciesGeoJSON(): Promise<GeoJSON.FeatureCollection> {
  const occs = await db.occupancies.toArray();
  const features = occs.map(o => ({
    type: "Feature" as const,
    geometry: o.hull,
    properties: {
      tigerId: o.tigerId,
      areaKm2: o.areaKm2,
      centroid: o.centroid,
    },
  }));
  return {
    type: "FeatureCollection",
    features,
  };
}
