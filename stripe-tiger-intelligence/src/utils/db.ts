// src/utils/db.ts
import Dexie, { Table } from "dexie";

export interface ImageRecord {
  id: string; // UUID
  url: string;
  stationId: string;
  timestamp: string; // ISO string
  gps: { lat: number; lng: number };
  tigerId?: string; // linked Individual ID
  confidence?: number;
}

export interface IndividualRecord {
  id: string; // UUID
  name?: string; // optional human readable name
  stripeSignature: string; // hash of extracted pattern (legacy)
  descriptor?: string; // JSON stringified Float32Array for similarity
}

export interface ReviewRecord {
  id: string; // UUID
  imageId: string;
  candidateIds: string[]; // possible matches
  scores: number[]; // confidence scores
}

export interface AlertRecord {
  id: string; // UUID
  tigerId: string;
  type: string; // e.g., 'RangeShift', 'NewStation', 'BufferIncursion', 'ProlongedAbsence'
  message: string;
  confidence: number; // 0-100
  confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  evidence: string; // detailed supporting evidence
  timestamp: string; // ISO
}

export interface OccupancyRecord {
  id: string; // UUID
  tigerId: string;
  hull: any; // GeoJSON Polygon
  centroid: any; // GeoJSON Point
  areaKm2: number;
  lastUpdated: string; // ISO
}

class TigerDB extends Dexie {
  alerts!: Table<AlertRecord>;
  occupancies!: Table<OccupancyRecord>;
  images!: Table<ImageRecord>;
  individuals!: Table<IndividualRecord>;
  reviews!: Table<ReviewRecord>;
  captures!: Table<any>;
  intelligenceAlerts!: Table<any>;

  constructor() {
    super("TigerIntelligenceDB");
    // Version 1 schema (existing tables)
    this.version(1).stores({
      images: "id, tigerId, stationId, timestamp",
      individuals: "id",
      reviews: "id, imageId",
      alerts: "id, tigerId, type",
      occupancies: "id, tigerId",
      captures: "id, individualId, stationId, timestamp"
    });
    // Version 2 adds intelligenceAlerts table
    this.version(2).stores({
      intelligenceAlerts: "id, tigerId, severity, timestamp"
    });
  }
}

export const db = new TigerDB();
