import { SvgLayerTemplate } from '../types';

export const SVG_LAYER_TEMPLATES: SvgLayerTemplate[] = [
  {
    id: 'soundpack-arch',
    name: 'BI₿HU BEATS Arch',
    subtitle: 'Multi-layer sample pack cover',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <g id="layer-backdrop" data-layer-name="Background Texture">
    <rect width="800" height="800" fill="#5A1C0E"/>
    <rect x="28" y="28" width="744" height="744" fill="none" stroke="#D9A05B" stroke-width="2" opacity="0.45"/>
    <circle cx="400" cy="360" r="320" fill="#8C3118" opacity="0.35"/>
  </g>
  <g id="layer-arch" data-layer-name="Mughal Arch Frame">
    <path d="M175 610 L175 305 Q175 215 260 185 Q325 140 400 92 Q475 140 540 185 Q625 215 625 305 L625 610 Z" fill="#18272F" stroke="#E8B968" stroke-width="8"/>
    <path d="M192 595 L192 312 Q192 228 270 200 Q332 156 400 112 Q468 156 530 200 Q608 228 608 312 L608 595 Z" fill="#E87A3E" opacity="0.92"/>
  </g>
  <g id="layer-sky" data-layer-name="Sun & Horizon">
    <circle cx="400" cy="340" r="118" fill="#FDE08D"/>
    <rect x="192" y="420" width="416" height="175" fill="#7D291C"/>
  </g>
  <g id="layer-palace" data-layer-name="Palace Silhouette">
    <path d="M240 595 L240 475 L295 475 L295 435 Q335 385 370 435 L370 365 Q400 280 430 365 L430 435 Q465 385 505 435 L505 475 L560 475 L560 595 Z" fill="#140C09"/>
    <rect x="398" y="255" width="4" height="58" fill="#140C09"/>
    <polygon points="402,256 452,270 402,284" fill="#E8B968"/>
  </g>
  <g id="layer-typography" data-layer-name="Title & Edition Copy">
    <text x="400" y="676" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="56" font-weight="600" letter-spacing="6">BI₿HU BEATS</text>
    <line x1="210" y1="708" x2="320" y2="708" stroke="#E8B968" stroke-width="2"/>
    <line x1="480" y1="708" x2="590" y2="708" stroke="#E8B968" stroke-width="2"/>
    <text x="400" y="717" text-anchor="middle" fill="#E8B968" font-family="Oswald, sans-serif" font-size="26" letter-spacing="8">VOL. 5</text>
    <text x="400" y="754" text-anchor="middle" fill="#F2E6D8" font-family="Plus Jakarta Sans, sans-serif" font-size="16" letter-spacing="6">COMPLETE EDITION</text>
  </g>
</svg>`,
  },
  {
    id: 'tour-poster',
    name: 'Live Visual Poster',
    subtitle: 'Stark monochrome concert flyer',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <g id="layer-canvas" data-layer-name="Obsidian Canvas">
    <rect width="800" height="800" fill="#0A0A0A"/>
    <rect x="36" y="36" width="728" height="728" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  </g>
  <g id="layer-beams" data-layer-name="Stage Light Beams">
    <polygon points="400,110 80,680 280,680" fill="#FFFFFF" opacity="0.12"/>
    <polygon points="400,110 520,680 720,680" fill="#FFFFFF" opacity="0.12"/>
    <polygon points="400,110 310,680 490,680" fill="#D4D4D4" opacity="0.18"/>
  </g>
  <g id="layer-geometry" data-layer-name="Sacred Geometry Emblem">
    <circle cx="400" cy="360" r="170" fill="none" stroke="#FFFFFF" stroke-width="3"/>
    <polygon points="400,190 547,445 253,445" fill="none" stroke="#E5E5E5" stroke-width="3"/>
    <polygon points="400,530 547,275 253,275" fill="none" stroke="#A3A3A3" stroke-width="2"/>
    <circle cx="400" cy="360" r="24" fill="#FFFFFF"/>
  </g>
  <g id="layer-copy" data-layer-name="Headline & Details">
    <text x="400" y="138" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="68" font-weight="700" letter-spacing="12">BI₿HU BEATS</text>
    <text x="400" y="618" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="42" font-weight="600" letter-spacing="8">LIVE SESSION</text>
    <text x="400" y="668" text-anchor="middle" fill="#D4D4D4" font-family="Plus Jakarta Sans, sans-serif" font-size="20" letter-spacing="5">SPOTIFY · INSTAGRAM · YOUTUBE</text>
    <text x="400" y="718" text-anchor="middle" fill="#A3A3A3" font-family="Oswald, sans-serif" font-size="18" letter-spacing="6">OFFICIAL VISUAL</text>
  </g>
</svg>`,
  },
  {
    id: 'single-sleeve',
    name: 'Single Release Sleeve',
    subtitle: 'Minimalist geometric record cover',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <g id="layer-bg" data-layer-name="Deep Crimson Backdrop">
    <rect width="800" height="800" fill="#12090D"/>
    <rect x="0" y="520" width="800" height="280" fill="#2A0B14"/>
  </g>
  <g id="layer-sun" data-layer-name="Eclipse Ring">
    <circle cx="400" cy="365" r="210" fill="#E11D48"/>
    <circle cx="400" cy="365" r="168" fill="#12090D"/>
    <circle cx="400" cy="365" r="96" fill="#FDE68A" opacity="0.16"/>
  </g>
  <g id="layer-waves" data-layer-name="Soundwave Bars">
    <rect x="260" y="340" width="12" height="50" fill="#FFFFFF"/>
    <rect x="290" y="310" width="12" height="110" fill="#FFFFFF"/>
    <rect x="320" y="275" width="12" height="180" fill="#FFFFFF"/>
    <rect x="350" y="325" width="12" height="80" fill="#F43F5E"/>
    <rect x="380" y="245" width="12" height="240" fill="#FFFFFF"/>
    <rect x="410" y="295" width="12" height="140" fill="#F43F5E"/>
    <rect x="440" y="265" width="12" height="200" fill="#FFFFFF"/>
    <rect x="470" y="318" width="12" height="94" fill="#FFFFFF"/>
    <rect x="500" y="338" width="12" height="54" fill="#FFFFFF"/>
    <rect x="530" y="352" width="12" height="26" fill="#FFFFFF"/>
  </g>
  <g id="layer-titles" data-layer-name="Track & Artist Labels">
    <text x="400" y="654" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="68" font-weight="600" letter-spacing="12">ETERNAL</text>
    <text x="400" y="704" text-anchor="middle" fill="#FDA4AF" font-family="Plus Jakarta Sans, sans-serif" font-size="22" letter-spacing="8">BI₿HU BEATS · ORIGINAL MIX</text>
    <text x="400" y="748" text-anchor="middle" fill="#A3A3A3" font-family="Oswald, sans-serif" font-size="16" letter-spacing="6">OFFICIAL RELEASE</text>
  </g>
</svg>`,
  },
  {
    id: 'festival-flyer',
    name: 'Stage Visual',
    subtitle: 'High-contrast cyan & gold LED backdrop',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <g id="layer-stage-bg" data-layer-name="Stage Backdrop">
    <rect width="800" height="800" fill="#06141F"/>
    <line x1="0" y1="600" x2="800" y2="600" stroke="#0EA5E9" stroke-width="3" opacity="0.7"/>
    <line x1="0" y1="640" x2="800" y2="640" stroke="#0EA5E9" stroke-width="2" opacity="0.4"/>
    <line x1="0" y1="690" x2="800" y2="690" stroke="#0EA5E9" stroke-width="1" opacity="0.3"/>
  </g>
  <g id="layer-grid" data-layer-name="Perspective Lines">
    <line x1="400" y1="540" x2="40" y2="800" stroke="#22D3EE" stroke-width="2" opacity="0.5"/>
    <line x1="400" y1="540" x2="220" y2="800" stroke="#22D3EE" stroke-width="2" opacity="0.5"/>
    <line x1="400" y1="540" x2="400" y2="800" stroke="#22D3EE" stroke-width="2" opacity="0.5"/>
    <line x1="400" y1="540" x2="580" y2="800" stroke="#22D3EE" stroke-width="2" opacity="0.5"/>
    <line x1="400" y1="540" x2="760" y2="800" stroke="#22D3EE" stroke-width="2" opacity="0.5"/>
  </g>
  <g id="layer-monolith" data-layer-name="Stage Diamond Monolith">
    <polygon points="400,115 585,330 400,545 215,330" fill="#0B2A3E" stroke="#F59E0B" stroke-width="6"/>
    <polygon points="400,165 535,330 400,495 265,330" fill="#0EA5E9" opacity="0.22" stroke="#22D3EE" stroke-width="2"/>
    <circle cx="400" cy="330" r="56" fill="#F59E0B"/>
  </g>
  <g id="layer-text" data-layer-name="Stage Typography">
    <text x="400" y="348" text-anchor="middle" fill="#06141F" font-family="Oswald, sans-serif" font-size="44" font-weight="700" letter-spacing="4">BI₿HU</text>
    <text x="400" y="612" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="52" font-weight="600" letter-spacing="10">BI₿HU BEATS</text>
    <text x="400" y="668" text-anchor="middle" fill="#FDE68A" font-family="Plus Jakarta Sans, sans-serif" font-size="20" letter-spacing="5">ORIGINAL PRODUCTIONS</text>
  </g>
</svg>`,
  },
];
