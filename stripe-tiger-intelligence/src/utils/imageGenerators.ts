// Utility to generate realistic infrared/night-vision camera trap frame SVG data URIs
export function generateCameraTrapSVG(
  tigerId: string = 'T-017',
  type: 'tiger' | 'blank' | 'flank' | 'thermal' = 'tiger',
  flankLabel: string = 'LEFT FLANK'
): string {
  const width = 640;
  const height = 400;

  if (type === 'blank') {
    // Empty night vegetation frame
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
        <rect width="${width}" height="${height}" fill="#0A0D08"/>
        <!-- Noise background -->
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0.4 0"/>
        </filter>
        <rect width="${width}" height="${height}" filter="url(#noise)"/>
        <!-- Foliage silhouettes -->
        <path d="M 20 400 Q 80 250 140 400 M 100 400 Q 180 220 260 400 M 350 400 Q 420 280 500 400 M 480 400 Q 560 210 620 400" stroke="#172014" stroke-width="8" fill="none" opacity="0.6"/>
        <path d="M 0 320 Q 120 180 240 380 M 300 350 Q 450 190 600 360" stroke="#121810" stroke-width="4" fill="none" opacity="0.4"/>
        <!-- InfraRed Timestamp Overlay -->
        <rect x="15" y="15" width="180" height="24" fill="#000000" opacity="0.7" rx="2"/>
        <text x="25" y="31" fill="#7C9A72" font-family="monospace" font-size="11" font-weight="bold">IR CAM-084 | 03:42:19</text>
        <text x="520" y="385" fill="#30382C" font-family="monospace" font-size="11">NO TARGET</text>
      </svg>
    `;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  if (type === 'flank') {
    // Isolated flank stripe pattern
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" height="240">
        <rect width="400" height="240" fill="#121610"/>
        <rect x="5" y="5" width="390" height="230" fill="#1C2319" stroke="#30382C" stroke-width="1"/>
        <!-- Flank base coat -->
        <ellipse cx="200" cy="120" rx="170" ry="90" fill="#C7A85A" opacity="0.25"/>
        <!-- Stripe Vector Patterns -->
        <g stroke="#0B0D0A" stroke-width="6" stroke-linecap="round" fill="none">
          <path d="M 70 60 Q 90 120 75 180"/>
          <path d="M 110 50 Q 135 110 115 190 M 130 90 Q 150 130 125 170"/>
          <path d="M 160 45 Q 185 125 165 195"/>
          <path d="M 200 40 Q 220 115 195 200 M 215 80 Q 235 140 210 175"/>
          <path d="M 250 45 Q 275 120 255 195"/>
          <path d="M 290 55 Q 310 115 295 185 M 310 95 Q 330 135 305 165"/>
          <path d="M 335 70 Q 355 120 340 170"/>
        </g>
        <!-- Feature Points -->
        <circle cx="160" cy="90" r="3" fill="#B74B3C"/>
        <circle cx="200" cy="120" r="3" fill="#B74B3C"/>
        <circle cx="250" cy="85" r="3" fill="#B74B3C"/>
        <line x1="160" y1="90" x2="200" y2="120" stroke="#B74B3C" stroke-dasharray="2,2" stroke-width="1"/>
        <line x1="200" y1="120" x2="250" y2="85" stroke="#B74B3C" stroke-dasharray="2,2" stroke-width="1"/>
        <!-- Metadata -->
        <text x="15" y="222" fill="#C7A85A" font-family="monospace" font-size="10">${flankLabel} :: STRIPE_HASH_${tigerId}</text>
        <text x="320" y="222" fill="#7C9A72" font-family="monospace" font-size="10">98.74% MATCH</text>
      </svg>
    `;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  // Standard Infrared Tiger Capture with Bounding Box & Keypoints
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      <!-- Nightvision dark green/charcoal background -->
      <rect width="${width}" height="${height}" fill="#0D110B"/>
      <!-- Grid Overlay -->
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1A2218" stroke-width="1"/>
      </pattern>
      <rect width="${width}" height="${height}" fill="url(#grid)"/>
      
      <!-- Background Vegetation -->
      <path d="M 0 350 Q 150 200 300 400 M 200 400 Q 380 180 550 400 M 450 380 Q 550 220 640 380" stroke="#1B2418" stroke-width="6" fill="none"/>

      <!-- Tiger Body Silhouette & Infrared Heat Signature -->
      <g opacity="0.9">
        <!-- Tiger Body Shape -->
        <path d="M 160 250 Q 200 180 320 180 Q 440 190 480 230 Q 510 250 530 280 Q 510 330 450 330 Q 320 340 190 320 Q 150 300 160 250 Z" fill="#252D20" stroke="#3A4633" stroke-width="2"/>
        <!-- Head -->
        <path d="M 160 250 Q 130 230 110 250 Q 100 280 130 300 Q 170 300 180 270 Z" fill="#2E3828" stroke="#3A4633" stroke-width="2"/>
        <!-- Tail -->
        <path d="M 480 230 Q 550 200 580 260" stroke="#252D20" stroke-width="12" stroke-linecap="round" fill="none"/>

        <!-- Tiger Stripes -->
        <g stroke="#0B0D0A" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.95">
          <path d="M 210 200 Q 220 250 215 310"/>
          <path d="M 250 195 Q 265 255 255 315"/>
          <path d="M 290 190 Q 310 250 295 320 M 310 220 Q 325 270 310 310"/>
          <path d="M 350 195 Q 370 255 355 320"/>
          <path d="M 390 200 Q 410 255 395 315 M 415 230 Q 430 275 415 310"/>
          <path d="M 450 215 Q 465 260 455 305"/>
        </g>

        <!-- Eye Reflective Glow -->
        <circle cx="125" cy="255" r="4" fill="#E7E3D4" filter="drop-shadow(0 0 4px #C7A85A)"/>
        <circle cx="145" cy="253" r="4" fill="#E7E3D4" filter="drop-shadow(0 0 4px #C7A85A)"/>
      </g>

      <!-- AI Detection Bounding Box -->
      <rect x="90" y="165" width="455" height="175" fill="none" stroke="#C7A85A" stroke-width="1.5" stroke-dasharray="8,4"/>
      <!-- Bounding Box Corners -->
      <path d="M 90 185 L 90 165 L 110 165" stroke="#C7A85A" stroke-width="3" fill="none"/>
      <path d="M 525 165 L 545 165 L 545 185" stroke="#C7A85A" stroke-width="3" fill="none"/>
      <path d="M 90 320 L 90 340 L 110 340" stroke="#C7A85A" stroke-width="3" fill="none"/>
      <path d="M 525 340 L 545 340 L 545 320" stroke="#C7A85A" stroke-width="3" fill="none"/>

      <!-- Keypoint Feature Mesh -->
      <circle cx="255" cy="220" r="3" fill="#7C9A72"/>
      <circle cx="310" cy="235" r="3" fill="#7C9A72"/>
      <circle cx="370" cy="225" r="3" fill="#7C9A72"/>
      <circle cx="410" cy="245" r="3" fill="#7C9A72"/>
      <line x1="255" y1="220" x2="310" y2="235" stroke="#7C9A72" stroke-width="1" opacity="0.6"/>
      <line x1="310" y1="235" x2="370" y2="225" stroke="#7C9A72" stroke-width="1" opacity="0.6"/>
      <line x1="370" y1="225" x2="410" y2="245" stroke="#7C9A72" stroke-width="1" opacity="0.6"/>

      <!-- Top AI Tag Label -->
      <rect x="90" y="137" width="220" height="26" fill="#C7A85A"/>
      <text x="98" y="154" fill="#0B0D0A" font-family="monospace" font-size="12" font-weight="bold">${tigerId} | CONF: 98.74%</text>

      <!-- Bottom Camera Info Overlay -->
      <rect x="15" y="360" width="260" height="25" fill="#0B0D0A" opacity="0.8" rx="2"/>
      <text x="25" y="377" fill="#E7E3D4" font-family="monospace" font-size="11">STATION C-041 | 21.1738°N 77.9481°E</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
