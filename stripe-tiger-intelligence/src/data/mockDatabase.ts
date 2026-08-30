import { Tiger, CameraStation, ProcessingRun, IntelligenceAlert, Capture } from '../types/intelligence';
import { generateCameraTrapSVG } from '../utils/imageGenerators';

export const INITIAL_TIGERS: Tiger[] = [
  {
    id: 'T-017',
    knownAs: 'THE NORTHERN MALE',
    sex: 'MALE',
    estimatedAge: '7–9 YRS',
    firstSeen: '14 FEB 2024',
    lastSeen: '18 AUG 2026',
    confidence: 98.74,
    stripeSignature: '║█║▌║█║▌│║▌║▌█║',
    stripeEmbedding: [0.94, 0.88, 0.12, 0.76, 0.99, 0.45, 0.82, 0.91, 0.14, 0.67, 0.89, 0.95, 0.33, 0.78, 0.84, 0.91],
    leftFlankExtracted: true,
    rightFlankExtracted: true,
    facialSignature: 'FACIAL_VECTOR_V4_9921',
    capturesCount: 428,
    stationsCount: 17,
    rangeKm2: 42.8,
    bufferRangeKm2: 11.2,
    centroid: { lat: 21.1738, lng: 77.9481, label: 'NORTHERN RIDGE CORE' },
    status: 'ACTIVE',
    coverImage: generateCameraTrapSVG('T-017', 'tiger', 'LEFT FLANK'),
    historicalImages: [
      generateCameraTrapSVG('T-017', 'tiger', 'LEFT FLANK'),
      generateCameraTrapSVG('T-017', 'tiger', 'RIGHT FLANK'),
      generateCameraTrapSVG('T-017', 'tiger', 'FACIAL SCAN')
    ],
    stations: ['C-041', 'C-012', 'C-084', 'C-033', 'C-115'],
    sightings: [
      { id: 'S-901', timestamp: '18 AUG 2026 04:17', stationId: 'C-041', latitude: 21.1738, longitude: 77.9481, flank: 'LEFT', confidence: 98.74, imageUrl: generateCameraTrapSVG('T-017', 'tiger', 'LEFT FLANK') },
      { id: 'S-900', timestamp: '16 AUG 2026 22:04', stationId: 'C-012', latitude: 21.1690, longitude: 77.9350, flank: 'RIGHT', confidence: 97.20, imageUrl: generateCameraTrapSVG('T-017', 'tiger', 'RIGHT FLANK') },
      { id: 'S-898', timestamp: '12 AUG 2026 01:45', stationId: 'C-084', latitude: 21.1810, longitude: 77.9590, flank: 'LEFT', confidence: 99.10, imageUrl: generateCameraTrapSVG('T-017', 'tiger', 'LEFT FLANK') },
      { id: 'S-880', timestamp: '04 AUG 2026 19:12', stationId: 'C-033', latitude: 21.1620, longitude: 77.9620, flank: 'FRONTAL', confidence: 96.80, imageUrl: generateCameraTrapSVG('T-017', 'tiger', 'FRONTAL') },
    ]
  },
  {
    id: 'T-023',
    knownAs: 'THE RIDGE FEMALE',
    sex: 'FEMALE',
    estimatedAge: '5–6 YRS',
    firstSeen: '03 NOV 2024',
    lastSeen: '18 AUG 2026',
    confidence: 96.20,
    stripeSignature: '▌│█║▌║│▌█║▌│║█▌',
    stripeEmbedding: [0.81, 0.76, 0.44, 0.89, 0.72, 0.61, 0.94, 0.68, 0.23, 0.81, 0.77, 0.69, 0.52, 0.85, 0.71, 0.63],
    leftFlankExtracted: true,
    rightFlankExtracted: true,
    facialSignature: 'FACIAL_VECTOR_V4_8812',
    capturesCount: 312,
    stationsCount: 14,
    rangeKm2: 37.4,
    bufferRangeKm2: 9.8,
    centroid: { lat: 21.1920, lng: 77.9650, label: 'EASTERN ESCARPMENT' },
    status: 'ALERT',
    coverImage: generateCameraTrapSVG('T-023', 'tiger', 'RIGHT FLANK'),
    historicalImages: [
      generateCameraTrapSVG('T-023', 'tiger', 'RIGHT FLANK'),
      generateCameraTrapSVG('T-023', 'tiger', 'LEFT FLANK')
    ],
    stations: ['C-041', 'C-109', 'C-033', 'C-072'],
    sightings: [
      { id: 'S-899', timestamp: '18 AUG 2026 04:17', stationId: 'C-041', latitude: 21.1738, longitude: 77.9481, flank: 'RIGHT', confidence: 96.20, imageUrl: generateCameraTrapSVG('T-023', 'tiger', 'RIGHT FLANK') },
      { id: 'S-885', timestamp: '14 AUG 2026 05:30', stationId: 'C-109', latitude: 21.1950, longitude: 77.9710, flank: 'LEFT', confidence: 95.80, imageUrl: generateCameraTrapSVG('T-023', 'tiger', 'LEFT FLANK') },
    ]
  },
  {
    id: 'T-031',
    knownAs: 'SHADOW MALE',
    sex: 'MALE',
    estimatedAge: '4 YRS',
    firstSeen: '19 JAN 2025',
    lastSeen: '30 JUL 2026',
    confidence: 89.10,
    stripeSignature: '║▌│█║▌│█║▌│█║▌│',
    stripeEmbedding: [0.65, 0.54, 0.81, 0.42, 0.69, 0.77, 0.53, 0.61, 0.48, 0.72, 0.59, 0.41, 0.88, 0.63, 0.55, 0.49],
    leftFlankExtracted: true,
    rightFlankExtracted: false,
    facialSignature: 'FACIAL_VECTOR_V4_3301',
    capturesCount: 189,
    stationsCount: 9,
    rangeKm2: 28.5,
    bufferRangeKm2: 8.4,
    centroid: { lat: 21.1450, lng: 77.9210, label: 'SOUTHERN RAVINES' },
    status: 'UNOBSERVED',
    coverImage: generateCameraTrapSVG('T-031', 'tiger', 'LEFT FLANK'),
    historicalImages: [
      generateCameraTrapSVG('T-031', 'tiger', 'LEFT FLANK')
    ],
    stations: ['C-041', 'C-008', 'C-072'],
    sightings: [
      { id: 'S-750', timestamp: '30 JUL 2026 08:22', stationId: 'C-008', latitude: 21.1450, longitude: 77.9210, flank: 'LEFT', confidence: 89.10, imageUrl: generateCameraTrapSVG('T-031', 'tiger', 'LEFT FLANK') }
    ]
  },
  {
    id: 'T-009',
    knownAs: 'GHATS MATRIARCH',
    sex: 'FEMALE',
    estimatedAge: '10–11 YRS',
    firstSeen: '08 JAN 2023',
    lastSeen: '17 AUG 2026',
    confidence: 99.10,
    stripeSignature: '██║▌│█║▌│██║▌│█',
    stripeEmbedding: [0.98, 0.91, 0.05, 0.82, 0.95, 0.39, 0.88, 0.96, 0.08, 0.74, 0.92, 0.98, 0.21, 0.83, 0.89, 0.94],
    leftFlankExtracted: true,
    rightFlankExtracted: true,
    facialSignature: 'FACIAL_VECTOR_V4_1109',
    capturesCount: 512,
    stationsCount: 22,
    rangeKm2: 54.1,
    bufferRangeKm2: 14.5,
    centroid: { lat: 21.2150, lng: 77.9100, label: 'WESTERN VALLEY' },
    status: 'ACTIVE',
    coverImage: generateCameraTrapSVG('T-009', 'tiger', 'LEFT FLANK'),
    historicalImages: [generateCameraTrapSVG('T-009', 'tiger', 'LEFT FLANK')],
    stations: ['C-012', 'C-084', 'C-115'],
    sightings: [
      { id: 'S-895', timestamp: '17 AUG 2026 14:22', stationId: 'C-012', latitude: 21.2150, longitude: 77.9100, flank: 'LEFT', confidence: 99.10, imageUrl: generateCameraTrapSVG('T-009', 'tiger', 'LEFT FLANK') }
    ]
  },
  {
    id: 'T-044',
    knownAs: 'TADOBA DOMINANT',
    sex: 'MALE',
    estimatedAge: '6 YRS',
    firstSeen: '11 DEC 2024',
    lastSeen: '15 AUG 2026',
    confidence: 95.80,
    stripeSignature: '║█▌│║█▌│║█▌│║█▌',
    stripeEmbedding: [0.88, 0.79, 0.21, 0.85, 0.81, 0.52, 0.79, 0.84, 0.19, 0.77, 0.83, 0.88, 0.31, 0.79, 0.81, 0.86],
    leftFlankExtracted: true,
    rightFlankExtracted: true,
    facialSignature: 'FACIAL_VECTOR_V4_4402',
    capturesCount: 276,
    stationsCount: 12,
    rangeKm2: 33.9,
    bufferRangeKm2: 9.1,
    centroid: { lat: 21.1300, lng: 77.9800, label: 'SOUTH EAST CORRIDOR' },
    status: 'MONITORING',
    coverImage: generateCameraTrapSVG('T-044', 'tiger', 'RIGHT FLANK'),
    historicalImages: [generateCameraTrapSVG('T-044', 'tiger', 'RIGHT FLANK')],
    stations: ['C-033', 'C-072'],
    sightings: [
      { id: 'S-872', timestamp: '15 AUG 2026 21:09', stationId: 'C-033', latitude: 21.1300, longitude: 77.9800, flank: 'RIGHT', confidence: 95.80, imageUrl: generateCameraTrapSVG('T-044', 'tiger', 'RIGHT FLANK') }
    ]
  }
];

export const INITIAL_STATIONS: CameraStation[] = [
  { id: 'C-041', name: 'STATION C-041 (NORTH RIDGE PASS)', latitude: 21.1738, longitude: 77.9481, region: 'NORTH SECTOR', totalCaptures: 1284, lastCapture: '18 AUG 2026 04:17', identifiedTigers: ['T-017', 'T-023', 'T-031'], status: 'ONLINE', elevation: 640 },
  { id: 'C-012', name: 'STATION C-012 (RIVERBED BEND)', latitude: 21.1690, longitude: 77.9350, region: 'WEST SECTOR', totalCaptures: 942, lastCapture: '17 AUG 2026 22:04', identifiedTigers: ['T-017', 'T-009'], status: 'ONLINE', elevation: 520 },
  { id: 'C-084', name: 'STATION C-084 (HIGH ESCARPMENT)', latitude: 21.1810, longitude: 77.9590, region: 'NORTH SECTOR', totalCaptures: 1105, lastCapture: '16 AUG 2026 01:45', identifiedTigers: ['T-017', 'T-009'], status: 'ONLINE', elevation: 710 },
  { id: 'C-109', name: 'STATION C-109 (EASTERN STREAM)', latitude: 21.1950, longitude: 77.9710, region: 'EAST SECTOR', totalCaptures: 680, lastCapture: '14 AUG 2026 05:30', identifiedTigers: ['T-023'], status: 'ONLINE', elevation: 490 },
  { id: 'C-033', name: 'STATION C-033 (CENTRAL CORRIDOR)', latitude: 21.1620, longitude: 77.9620, region: 'CORE ZONE', totalCaptures: 1840, lastCapture: '18 AUG 2026 03:11', identifiedTigers: ['T-017', 'T-023', 'T-044'], status: 'ONLINE', elevation: 580 },
  { id: 'C-115', name: 'STATION C-115 (GORGE CLIFFS)', latitude: 21.2010, longitude: 77.9250, region: 'WEST SECTOR', totalCaptures: 512, lastCapture: '12 AUG 2026 18:40', identifiedTigers: ['T-017', 'T-009'], status: 'STANDBY', elevation: 780 },
  { id: 'C-072', name: 'STATION C-072 (SOUTH TANK)', latitude: 21.1390, longitude: 77.9400, region: 'SOUTH SECTOR', totalCaptures: 890, lastCapture: '15 AUG 2026 11:22', identifiedTigers: ['T-023', 'T-031', 'T-044'], status: 'ONLINE', elevation: 460 },
  { id: 'C-008', name: 'STATION C-008 (BOUNDARY BUFFER)', latitude: 21.1450, longitude: 77.9210, region: 'SOUTH SECTOR', totalCaptures: 415, lastCapture: '30 JUL 2026 08:22', identifiedTigers: ['T-031'], status: 'ONLINE', elevation: 430 },
];

export const INITIAL_RUNS: ProcessingRun[] = [
  {
    id: 'RUN #00842',
    startedAt: '18 AUG 2026 04:00',
    completedAt: '18 AUG 2026 04:21',
    totalImages: 2841932,
    retainedImages: 1924018,
    blankImages: 917914,
    tigerDetections: 4827,
    newIndividuals: 47,
    newCapturesCount: 12,
    alertsTriggered: 4,
    storageSavedGb: 184.7,
    processingTimeSaved: '02:14:37',
    status: 'COMPLETED'
  },
  {
    id: 'RUN #00841',
    startedAt: '17 AUG 2026 12:00',
    completedAt: '17 AUG 2026 12:18',
    totalImages: 2795410,
    retainedImages: 1890200,
    blankImages: 905210,
    tigerDetections: 4790,
    newIndividuals: 47,
    newCapturesCount: 8,
    alertsTriggered: 2,
    storageSavedGb: 181.2,
    processingTimeSaved: '02:11:05',
    status: 'COMPLETED'
  },
  {
    id: 'RUN #00840',
    startedAt: '16 AUG 2026 20:00',
    completedAt: '16 AUG 2026 20:23',
    totalImages: 2750100,
    retainedImages: 1860000,
    blankImages: 890100,
    tigerDetections: 4710,
    newIndividuals: 46,
    newCapturesCount: 14,
    alertsTriggered: 1,
    storageSavedGb: 178.4,
    processingTimeSaved: '02:08:12',
    status: 'COMPLETED'
  }
];

export const INITIAL_ALERTS: IntelligenceAlert[] = [
  {
    id: 'ALT-109',
    severity: 'HIGH',
    title: 'T-023 ENTERED BUFFER ZONE',
    timestamp: '04:17:32',
    tigerId: 'T-023',
    tigerName: 'THE RIDGE FEMALE',
    stationId: 'C-041',
    location: { lat: 21.1738, lng: 77.9481 },
    details: 'Subject T-023 detected crossing primary boundary polygon into northern agricultural buffer zone.',
    rangeShiftKm2: 4.2,
    previousRangeKm2: 37.4,
    currentRangeKm2: 41.6,
    thresholdKm2: 3.0,
    read: false
  },
  {
    id: 'ALT-108',
    severity: 'MEDIUM',
    title: 'T-017 DETECTED AT NEW STATION',
    timestamp: '12:41:08',
    tigerId: 'T-017',
    tigerName: 'THE NORTHERN MALE',
    stationId: 'C-109',
    location: { lat: 21.1950, lng: 77.9710 },
    details: 'First recorded presence of T-017 at East Sector Station C-109 extending territorial corridor eastwards.',
    rangeShiftKm2: 3.1,
    read: false
  },
  {
    id: 'ALT-107',
    severity: 'HIGH',
    title: 'T-031 ABSENT FOR 19 DAYS',
    timestamp: '08:22:51',
    tigerId: 'T-031',
    tigerName: 'SHADOW MALE',
    stationId: 'C-008',
    location: { lat: 21.1450, lng: 77.9210 },
    details: 'No camera trap ingestion matched T-031 stripe embeddings across 184 stations for > 450 hours. Dispatching field survey team.',
    read: true
  },
  {
    id: 'ALT-106',
    severity: 'MEDIUM',
    title: 'T-017 RANGE SHIFT +18.4 km²',
    timestamp: '02:15:10',
    tigerId: 'T-017',
    tigerName: 'THE NORTHERN MALE',
    location: { lat: 21.1738, lng: 77.9481 },
    details: 'Convex hull spatial expansion detected. Core territory expanded by 18.4 km² over past 30 days.',
    rangeShiftKm2: 18.4,
    previousRangeKm2: 24.4,
    currentRangeKm2: 42.8,
    thresholdKm2: 15.0,
    read: true
  }
];

export const INITIAL_CAPTURES_FOR_REVIEW: Capture[] = [
  {
    id: 'CAP-9901',
    tigerId: null,
    predictedTigerId: 'T-017',
    image: generateCameraTrapSVG('T-017', 'tiger', 'UNKNOWN FLANK'),
    stationId: 'C-041',
    stationName: 'STATION C-041 (NORTH RIDGE PASS)',
    timestamp: '18 AUG 2026 03:52',
    latitude: 21.1738,
    longitude: 77.9481,
    confidence: 82.1,
    flank: 'LEFT',
    stripeEmbedding: [0.90, 0.84, 0.18, 0.72, 0.91, 0.48, 0.79, 0.88, 0.20, 0.69, 0.84, 0.90, 0.38, 0.75, 0.81, 0.88],
    isBlank: false,
    isVerified: false,
    topMatches: [
      { tigerId: 'T-017', score: 82.1 },
      { tigerId: 'T-023', score: 76.3 },
      { tigerId: 'T-031', score: 71.8 }
    ]
  },
  {
    id: 'CAP-9902',
    tigerId: null,
    predictedTigerId: 'T-023',
    image: generateCameraTrapSVG('T-023', 'tiger', 'RIGHT FLANK'),
    stationId: 'C-109',
    stationName: 'STATION C-109 (EASTERN STREAM)',
    timestamp: '18 AUG 2026 02:14',
    latitude: 21.1950,
    longitude: 77.9710,
    confidence: 79.4,
    flank: 'RIGHT',
    stripeEmbedding: [0.78, 0.71, 0.49, 0.84, 0.69, 0.58, 0.89, 0.64, 0.29, 0.78, 0.72, 0.65, 0.58, 0.81, 0.67, 0.59],
    isBlank: false,
    isVerified: false,
    topMatches: [
      { tigerId: 'T-023', score: 79.4 },
      { tigerId: 'T-044', score: 74.8 },
      { tigerId: 'T-017', score: 68.2 }
    ]
  },
  {
    id: 'CAP-9903',
    tigerId: null,
    predictedTigerId: 'NEW_SUBJECT',
    image: generateCameraTrapSVG('T-NEW', 'tiger', 'UNRECOGNIZED'),
    stationId: 'C-115',
    stationName: 'STATION C-115 (GORGE CLIFFS)',
    timestamp: '17 AUG 2026 23:41',
    latitude: 21.2010,
    longitude: 77.9250,
    confidence: 54.2,
    flank: 'FRONTAL',
    stripeEmbedding: [0.33, 0.41, 0.92, 0.28, 0.44, 0.85, 0.31, 0.47, 0.82, 0.39, 0.43, 0.38, 0.91, 0.44, 0.39, 0.35],
    isBlank: false,
    isVerified: false,
    topMatches: [
      { tigerId: 'T-031', score: 54.2 },
      { tigerId: 'T-009', score: 49.8 },
      { tigerId: 'T-017', score: 41.0 }
    ]
  }
];
