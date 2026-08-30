export interface TigerSighting {
  id: string;
  timestamp: string;
  stationId: string;
  latitude: number;
  longitude: number;
  flank: 'LEFT' | 'RIGHT' | 'FRONTAL';
  confidence: number;
  imageUrl: string;
}

export interface Tiger {
  id: string; // e.g. "T-017"
  knownAs: string; // e.g. "THE NORTHERN MALE"
  sex: 'MALE' | 'FEMALE' | 'UNKNOWN';
  estimatedAge: string; // e.g. "7–9 YRS"
  firstSeen: string; // e.g. "14.02.2024"
  lastSeen: string; // e.g. "18.08.2026"
  confidence: number; // e.g. 98.74
  stripeSignature: string; // ASCII visual stripe vector
  stripeEmbedding: number[]; // 16-dim visual feature vector
  leftFlankExtracted: boolean;
  rightFlankExtracted: boolean;
  facialSignature: string;
  capturesCount: number;
  stationsCount: number;
  rangeKm2: number; // e.g. 42.8
  bufferRangeKm2: number; // e.g. 11.2
  centroid: {
    lat: number;
    lng: number;
    label: string;
  };
  status: 'ACTIVE' | 'MONITORING' | 'ALERT' | 'UNOBSERVED';
  coverImage: string;
  historicalImages: string[];
  stations: string[]; // station IDs
  sightings: TigerSighting[];
}

export interface Capture {
  id: string;
  tigerId: string | null;
  predictedTigerId?: string;
  image: string;
  stationId: string;
  stationName: string;
  timestamp: string;
  latitude: number;
  longitude: number;
  confidence: number;
  flank: 'LEFT' | 'RIGHT' | 'FRONTAL' | 'UNKNOWN';
  stripeEmbedding: number[];
  isBlank: boolean;
  isVerified: boolean;
  topMatches?: { tigerId: string; score: number }[];
}

export interface CameraStation {
  id: string; // e.g. "STATION C-041"
  name: string;
  latitude: number;
  longitude: number;
  region: string;
  totalCaptures: number;
  lastCapture: string;
  identifiedTigers: string[]; // tiger IDs
  status: 'ONLINE' | 'STANDBY' | 'MAINTENANCE';
  elevation: number;
}

export interface ProcessingRun {
  id: string; // e.g. "RUN #00842"
  startedAt: string;
  completedAt: string;
  totalImages: number; // 2,841,932
  blankImages: number; // 917,914
  retainedImages: number; // 1,924,018
  tigerDetections: number; // 4,827
  newIndividuals: number; // 47
  newCapturesCount: number; // 12
  alertsTriggered: number; // 4
  storageSavedGb: number; // 184.7
  processingTimeSaved: string; // "02:14:37"
  status: 'COMPLETED' | 'IN_PROGRESS' | 'SCHEDULED';
}

export interface IntelligenceAlert {
  id: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  timestamp: string;
  tigerId: string;
  tigerName: string;
  stationId?: string;
  location?: { lat: number; lng: number };
  details: string;
  rangeShiftKm2?: number;
  previousRangeKm2?: number;
  currentRangeKm2?: number;
  thresholdKm2?: number;
  read: boolean;
}
