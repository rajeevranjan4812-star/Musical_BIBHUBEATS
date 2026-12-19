import React, { useState } from 'react';
import { CoverVariant } from '../types';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'eager',
  decoding = 'async',
  fetchPriority,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-black text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackTitle && (
          <span className="font-display text-xl tracking-[0.1em] uppercase">{fallbackTitle}</span>
        )}
        {fallbackSubtitle && (
          <span className="text-xs text-white/60 tracking-[0.16em] uppercase mt-1">
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface CoverSvgProps {
  variant: CoverVariant;
  title?: string;
  subtitle?: string;
  palette?: [string, string, string];
  showTitle?: boolean;
  className?: string;
}

export function BespokeCoverSvg({
  variant,
  title,
  subtitle,
  palette = ['#141414', '#b45309', '#fde68a'],
  showTitle = true,
  className = 'w-full h-full block',
}: CoverSvgProps) {
  const [bg, mid, accent] = palette;
  const uid = `cov-${variant}-${(title || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8)}`;

  // Specialized ornate Mughal Arch covers for Sounds of KSHMR Vol. 5 & Vol. 1
  if (variant === 'arch-emerald') {
    return (
      <svg viewBox="0 0 600 600" className={className} xmlns="http://www.w3.org/2000/svg" aria-label={title || 'BI₿HU BEATS Vol. 5'}>
        <defs>
          <radialGradient id={`${uid}-g`} cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#1f7a68" />
            <stop offset="55%" stopColor="#0d3b38" />
            <stop offset="100%" stopColor="#06191a" />
          </radialGradient>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#164e63" />
            <stop offset="55%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill={`url(#${uid}-g)`} />
        <rect x="20" y="20" width="560" height="560" fill="none" stroke="#d4af63" strokeWidth="2" opacity="0.5" />
        <rect x="34" y="34" width="532" height="532" fill="none" stroke="#d4af63" strokeWidth="1" opacity="0.3" />
        {/* Arch frame */}
        <path d="M135 438 L135 228 Q135 152 200 130 Q248 96 300 60 Q352 96 400 130 Q465 152 465 228 L465 438 Z" fill="#071f1f" stroke="#d4af63" strokeWidth="6" />
        <path d="M148 426 L148 234 Q148 164 208 144 Q252 112 300 78 Q348 112 392 144 Q452 164 452 234 L452 426 Z" fill={`url(#${uid}-sky)`} />
        {/* Glowing moon & distant birds */}
        <circle cx="300" cy="212" r="56" fill="#fef3c7" opacity="0.92" />
        <path d="M205 190 Q212 184 218 190 Q224 184 230 190" stroke="#0f3d3e" strokeWidth="2" fill="none" opacity="0.6" />
        <path d="M362 172 Q368 166 374 172 Q380 166 386 172" stroke="#0f3d3e" strokeWidth="2" fill="none" opacity="0.5" />
        {/* Stepwell / temple silhouette */}
        <path d="M148 426 L148 340 L185 340 L185 312 Q212 276 238 312 L238 278 L256 278 L256 250 Q300 195 344 250 L344 278 L362 278 L362 312 Q388 276 415 312 L415 340 L452 340 L452 426 Z" fill="#06191a" />
        {/* Illuminated windows */}
        <rect x="284" y="346" width="32" height="48" rx="16" fill="#fbbf24" opacity="0.82" />
        <rect x="206" y="360" width="14" height="24" rx="7" fill="#fbbf24" opacity="0.55" />
        <rect x="380" y="360" width="14" height="24" rx="7" fill="#fbbf24" opacity="0.55" />
        {/* Flag */}
        <line x1="300" y1="184" x2="300" y2="215" stroke="#06191a" strokeWidth="3" />
        <polygon points="300,185 332,193 300,201" fill="#d4af63" />
        {/* Title lockup */}
        <text x="300" y="492" textAnchor="middle" fill="#f8f5ec" fontFamily="Oswald, sans-serif" fontSize="34" fontWeight="500" letterSpacing="7">BI₿HU BEATS</text>
        <line x1="158" y1="518" x2="246" y2="518" stroke="#d4af63" strokeWidth="1.5" />
        <line x1="354" y1="518" x2="442" y2="518" stroke="#d4af63" strokeWidth="1.5" />
        <text x="300" y="525" textAnchor="middle" fill="#e6c882" fontFamily="Oswald, sans-serif" fontSize="20" letterSpacing="6">VOL. 5</text>
        <text x="300" y="555" textAnchor="middle" fill="#cbd5e1" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" letterSpacing="5">NEW EDITION</text>
      </svg>
    );
  }

  if (variant === 'arch-ivory') {
    return (
      <svg viewBox="0 0 600 600" className={className} xmlns="http://www.w3.org/2000/svg" aria-label={title || 'BI₿HU BEATS Vol. 1'}>
        <defs>
          <radialGradient id={`${uid}-g`} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#6b1d1d" />
            <stop offset="65%" stopColor="#350c0c" />
            <stop offset="100%" stopColor="#140404" />
          </radialGradient>
        </defs>
        <rect width="600" height="600" fill={`url(#${uid}-g)`} />
        <rect x="24" y="24" width="552" height="552" fill="none" stroke="#e5cfb0" strokeWidth="3" opacity="0.7" />
        <path d="M145 430 L145 230 Q145 150 212 128 Q256 96 300 64 Q344 96 388 128 Q455 150 455 230 L455 430 Z" fill="#efe4d2" />
        <path d="M170 430 L170 280 Q210 250 240 280 L240 245 Q300 175 360 245 L360 280 Q390 250 430 280 L430 430 Z" fill="#2a0909" />
        <circle cx="300" cy="182" r="30" fill="#d97706" opacity="0.85" />
        <text x="300" y="492" textAnchor="middle" fill="#f5ede0" fontFamily="Oswald, sans-serif" fontSize="34" fontWeight="500" letterSpacing="7">BI₿HU BEATS</text>
        <line x1="158" y1="518" x2="246" y2="518" stroke="#e5cfb0" strokeWidth="1.5" />
        <line x1="354" y1="518" x2="442" y2="518" stroke="#e5cfb0" strokeWidth="1.5" />
        <text x="300" y="525" textAnchor="middle" fill="#e5cfb0" fontFamily="Oswald, sans-serif" fontSize="20" letterSpacing="6">VOL. 1</text>
        <text x="300" y="555" textAnchor="middle" fill="#d6c5b3" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" letterSpacing="5">ORIGINAL VAULT</text>
      </svg>
    );
  }

  // Diverse bespoke discography graphic compositions matching the visual rhythm of screenshot 3
  const renderArtworkMotif = () => {
    switch (variant) {
      case 'butterfly-crimson':
        return (
          <>
            <path d="M200 210 C90 110, 60 250, 185 260 C95 310, 120 390, 200 295 Z" fill={mid} opacity="0.92" />
            <path d="M200 210 C310 110, 340 250, 215 260 C305 310, 280 390, 200 295 Z" fill={mid} opacity="0.92" />
            <path d="M200 220 C125 148, 108 232, 188 248 Z" fill={accent} opacity="0.55" />
            <path d="M200 220 C275 148, 292 232, 212 248 Z" fill={accent} opacity="0.55" />
            <rect x="196" y="175" width="8" height="145" rx="4" fill="#09090b" />
          </>
        );
      case 'bonfire-red':
        return (
          <>
            <polygon points="0,400 120,170 250,400" fill={mid} opacity="0.7" />
            <polygon points="150,400 290,115 400,400" fill={accent} opacity="0.45" />
            <circle cx="205" cy="245" r="88" fill="#dc2626" opacity="0.6" />
            <rect x="0" y="0" width="400" height="72" fill="#f5ede4" />
            <text x="200" y="50" textAnchor="middle" fill="#180705" fontFamily="Oswald, sans-serif" fontSize="42" fontWeight="700" letterSpacing="8">BONFIRE</text>
          </>
        );
      case 'eclipse-teal':
      case 'solar-ring':
      case 'moon-obsidian':
        return (
          <>
            <circle cx="200" cy="195" r="108" fill={accent} opacity={variant === 'moon-obsidian' ? 0.25 : 0.9} />
            <circle cx="200" cy="195" r="84" fill={bg} />
            <circle cx="200" cy="195" r="138" fill="none" stroke={accent} strokeWidth="2" opacity="0.4" />
            <circle cx="200" cy="195" r="64" fill={mid} opacity="0.35" />
          </>
        );
      case 'oasis-amber':
      case 'fox-dusk':
      case 'days-ochre':
      case 'elephant-rust':
        return (
          <>
            <rect x="0" y="0" width="400" height="235" fill={accent} opacity="0.28" />
            <circle cx="290" cy="108" r="46" fill="#fef3c7" opacity="0.88" />
            <path d="M0 285 Q95 215 190 265 T400 240 L400 400 L0 400 Z" fill={mid} />
            <path d="M0 325 Q120 270 250 320 T400 305 L400 400 L0 400 Z" fill={bg} />
            <polygon points="165,260 200,145 235,260" fill="#1a0f07" />
          </>
        );
      case 'wild-ride-cyan':
      case 'wild-ride-amber':
        return (
          <>
            <circle cx="200" cy="185" r="115" fill={mid} opacity="0.32" />
            <line x1="0" y1="265" x2="400" y2="265" stroke={mid} strokeWidth="3" />
            <line x1="0" y1="295" x2="400" y2="295" stroke={accent} strokeWidth="1.5" opacity="0.5" />
            <line x1="200" y1="265" x2="30" y2="400" stroke={mid} strokeWidth="2" opacity="0.6" />
            <line x1="200" y1="265" x2="370" y2="400" stroke={mid} strokeWidth="2" opacity="0.6" />
            <rect x="112" y="218" width="176" height="44" rx="8" fill="#09090b" stroke={accent} strokeWidth="2" />
            <polygon points="145,218 168,186 248,186 266,218" fill="#09090b" stroke={mid} strokeWidth="2" />
            <circle cx="145" cy="242" r="7" fill={accent} />
            <circle cx="255" cy="242" r="7" fill={accent} />
          </>
        );
      case 'crt-lime':
        return (
          <>
            <rect x="52" y="76" width="296" height="220" rx="14" fill="#172017" stroke="#9ca3af" strokeWidth="10" />
            <rect x="74" y="98" width="252" height="176" rx="6" fill="#071a0e" />
            <polyline
              points="74,186 118,186 138,132 162,240 188,156 212,216 236,120 264,232 288,186 326,186"
              fill="none"
              stroke={accent}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </>
        );
      case 'diamond-prism':
        return (
          <>
            <polygon points="200,72 328,195 200,322 72,195" fill={mid} opacity="0.35" stroke={accent} strokeWidth="4" />
            <polygon points="200,108 288,195 200,282 112,195" fill={accent} opacity="0.45" />
            <polygon points="200,72 246,195 200,322 154,195" fill="#ffffff" opacity="0.25" />
            <line x1="72" y1="195" x2="328" y2="195" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
          </>
        );
      case 'portal-blue':
      case 'eternity-ice':
      case 'stage-beam':
        return (
          <>
            <polygon points="200,40 45,390 355,390" fill={mid} opacity="0.32" />
            <rect x="148" y="88" width="104" height="228" fill={accent} opacity="0.88" />
            <rect x="158" y="100" width="84" height="216" fill="#ffffff" opacity="0.45" />
            <rect x="0" y="314" width="400" height="86" fill={bg} opacity="0.92" />
            <circle cx="200" cy="306" r="10" fill="#09090b" />
          </>
        );
      case 'bad-scarlet':
      case 'bada-crimson':
      case 'crimson-muse':
        return (
          <>
            <circle cx="200" cy="180" r="118" fill={mid} opacity="0.85" />
            <rect x="0" y="0" width="400" height="400" fill={bg} opacity="0.28" />
            <path d="M128 290 C128 195, 272 195, 272 290 Z" fill="#0a0a0a" />
            <circle cx="200" cy="158" r="56" fill="#0a0a0a" />
            <rect x="172" y="148" width="20" height="8" fill="#ffffff" />
            <rect x="208" y="148" width="20" height="8" fill="#ffffff" />
          </>
        );
      case 'kolkata-night':
      case 'devotion-ivory':
      case 'shiva-gold':
      case 'bazaar-copper':
        return (
          <>
            <circle cx="200" cy="160" r="95" fill={accent} opacity="0.38" />
            <path d="M72 340 L72 210 Q112 160 152 210 L152 165 Q200 95 248 165 L248 210 Q288 160 328 210 L328 340 Z" fill="#0b0b0c" stroke={accent} strokeWidth="2.5" />
            <rect x="184" y="232" width="32" height="60" rx="16" fill={mid} opacity="0.85" />
          </>
        );
      case 'serum-magenta':
        return (
          <>
            <rect x="132" y="110" width="136" height="190" rx="34" fill={accent} opacity="0.45" stroke={mid} strokeWidth="6" />
            <rect x="168" y="70" width="64" height="46" rx="6" fill="#e5e7eb" />
            <rect x="148" y="192" width="104" height="92" rx="16" fill={mid} opacity="0.9" />
          </>
        );
      case 'ghosts-cream':
      case 'skull-ember':
        return (
          <>
            <rect x="18" y="18" width="364" height="364" fill="none" stroke={accent} strokeWidth="2" opacity="0.4" />
            <circle cx="200" cy="176" r="88" fill={mid} opacity="0.85" />
            <ellipse cx="168" cy="168" rx="22" ry="26" fill={bg} />
            <ellipse cx="232" cy="168" rx="22" ry="26" fill={bg} />
            <polygon points="200,192 186,222 214,222" fill={bg} />
            <rect x="168" y="238" width="64" height="22" rx="6" fill={accent} opacity="0.85" />
          </>
        );
      default:
        return (
          <>
            <circle cx="200" cy="185" r="126" fill={mid} opacity="0.28" />
            <polygon points="200,82 308,268 92,268" fill="none" stroke={accent} strokeWidth="4" opacity="0.8" />
            <polygon points="200,298 308,112 92,112" fill="none" stroke={mid} strokeWidth="3" opacity="0.7" />
            <circle cx="200" cy="190" r="34" fill={accent} opacity="0.9" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title || variant}
    >
      <defs>
        <radialGradient id={`${uid}-rad`} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor={mid} stopOpacity="0.65" />
          <stop offset="100%" stopColor={bg} />
        </radialGradient>
        <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={bg} />
      <rect width="400" height="400" fill={`url(#${uid}-rad)`} />
      {renderArtworkMotif()}
      <rect width="400" height="400" fill={`url(#${uid}-fade)`} />
      {showTitle && title && variant !== 'bonfire-red' && (
        <g>
          <text
            x="200"
            y="344"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Oswald, sans-serif"
            fontSize={title.length > 14 ? '24' : '32'}
            fontWeight="600"
            letterSpacing="4"
          >
            {title.length > 19 ? `${title.slice(0, 18)}…` : title}
          </text>
          {subtitle && (
            <text
              x="200"
              y="368"
              textAnchor="middle"
              fill={accent}
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="11"
              letterSpacing="3"
              opacity="0.92"
            >
              {subtitle.toUpperCase()}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
