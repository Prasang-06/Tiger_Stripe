import { db } from './db';
import { IntelligenceAlert } from '../types/intelligence';
import { OccupancyRecord } from './db';
import { subHours, parseISO } from 'date-fns';

/**
 * Analyze recent processing run and generate intelligence alerts.
 * Currently implements:
 *  - Range shift detection based on occupancy area change.
 *    (core threshold 15 km², buffer threshold 5 km² – using 15 km² as default).
 *    Additional checks (first station capture, buffer incursion, prolonged absence)
 *    are placeholders for future extension.
 */
export async function analyzeRun(): Promise<void> {
  // Fetch all occupancy records grouped by tigerId
  const all = await db.occupancies.toArray();
  const byTiger: Record<string, OccupancyRecord[]> = {};
  for (const rec of all) {
    if (!byTiger[rec.tigerId]) byTiger[rec.tigerId] = [];
    byTiger[rec.tigerId].push(rec);
  }

  const alerts: IntelligenceAlert[] = [];

  for (const tigerId of Object.keys(byTiger)) {
    const records = byTiger[tigerId].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime());
    if (records.length < 2) continue; // Need at least two records to compare
    const latest = records[0];
    const previous = records[1];
    const diff = latest.areaKm2 - previous.areaKm2;
    const threshold = 15; // core threshold; could be dynamic based on region
    if (diff >= threshold) {
      const alert: IntelligenceAlert = {
        id: crypto.randomUUID(),
        severity: 'HIGH',
        title: 'Range Shift Detected',
        timestamp: new Date().toISOString(),
        tigerId,
        tigerName: '', // will be populated by UI if needed
        details: `Home‑range increased by ${diff.toFixed(2)} km² (previous: ${previous.areaKm2.toFixed(2)} km², current: ${latest.areaKm2.toFixed(2)} km²).`,
        rangeShiftKm2: diff,
        previousRangeKm2: previous.areaKm2,
        currentRangeKm2: latest.areaKm2,
        thresholdKm2: threshold,
        read: false,
      };
      alerts.push(alert);
    }
    // Placeholder for other checks (first capture, buffer incursion, prolonged absence)
  }

  // Persist alerts to DB
  for (const a of alerts) {
    // @ts-ignore – Table<any> in db schema
    await (db as any).intelligenceAlerts.add(a);
  }
}
