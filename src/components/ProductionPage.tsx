import React from 'react';
import { HERO_STUDIO_IMAGE } from '../data/catalog';
import { ResilientImage } from './ArtworkCover';

interface ProductionPageProps {
  onOpenLayerStudio: (templateId?: string) => void;
}

export function ProductionPage({ onOpenLayerStudio }: ProductionPageProps) {
  return (
    <main className="bg-black text-white w-full">
      {/* Studio Hero with Centered Condensed Headline */}
      <section className="relative w-full h-[54vh] min-h-[340px] sm:h-[68vh] lg:h-[78vh] max-h-[800px] overflow-hidden bg-black flex items-center justify-center">
        <ResilientImage
          src={HERO_STUDIO_IMAGE}
          alt="BI₿HU BEATS producing inside the studio with guitar, headphones, and laptop"
          className="absolute inset-0 w-full h-full object-cover object-[center_58%]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          fallbackTitle="BI₿HU BEATS"
          fallbackSubtitle="STUDIO PRODUCTION"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/38" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-black via-black/45 to-transparent" />
        <h1 className="relative z-10 font-display text-4xl sm:text-7xl md:text-8xl lg:text-[108px] font-semibold tracking-[0.06em] text-white text-center px-5 drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
          BI₿HU BEATS
        </h1>
      </section>

      {/* Clean Releases & Sound Packs Notice */}
      <section className="w-full bg-black border-t border-white/15 py-14 sm:py-24 px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.08em] text-white">
            OFFICIAL SOUND PACKS &amp; BEATS
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-white/65 max-w-[46ch]">
            Official BI₿HU BEATS production packs and studio releases will be added here soon. In
            the meantime, listen to the latest releases on Spotify and YouTube.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-3 w-full sm:w-auto">
            <a
              href="https://open.spotify.com/artist/5sL9L8IEXpt73TS2IRBqhE?nd=1&dlsi=0016ab4bcfe2475e"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs sm:text-sm tracking-[0.1em] bg-white text-black hover:bg-neutral-200 transition-colors px-8 py-3.5 min-h-[44px] flex items-center justify-center whitespace-nowrap"
            >
              LISTEN ON SPOTIFY
            </a>
            <button
              type="button"
              onClick={() => onOpenLayerStudio('soundpack-arch')}
              className="font-display text-xs sm:text-sm tracking-[0.1em] border border-white/40 text-white hover:border-white hover:bg-white/10 transition-colors px-8 py-3.5 min-h-[44px] flex items-center justify-center whitespace-nowrap"
            >
              OPEN LAYER STUDIO
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
