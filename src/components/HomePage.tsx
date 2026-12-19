import React from 'react';
import {
  ARTIST_BIO_PARAGRAPHS,
  ARTIST_PORTRAIT_IMAGE,
  HERO_LANDING_IMAGE,
} from '../data/catalog';
import { ResilientImage } from './ArtworkCover';

interface HomePageProps {
  onOpenBio: () => void;
}

export function HomePage({ onOpenBio }: HomePageProps) {
  return (
    <main className="bg-black text-white w-full">
      {/* Full-bleed Original Studio Hero Photo */}
      <section className="relative w-full h-[50vh] min-h-[320px] sm:h-[70vh] lg:h-[80vh] max-h-[840px] overflow-hidden bg-black">
        <ResilientImage
          src={HERO_LANDING_IMAGE}
          alt="BI₿HU BEATS working at the studio desk with headphones and laptop"
          className="w-full h-full object-cover object-[28%_22%] sm:object-[center_22%]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          fallbackTitle="BI₿HU BEATS"
          fallbackSubtitle="OFFICIAL"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </section>

      {/* Editorial Portrait + Overlapping White Card */}
      <section className="w-full bg-black pt-10 sm:pt-24 pb-14 sm:pb-28 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1280px] mx-auto relative flex flex-col md:flex-row items-center">
          <div className="w-full md:w-[68%] lg:w-[66%] aspect-[4/5] sm:aspect-[4/4.2] bg-white overflow-hidden shrink-0">
            <ResilientImage
              src={ARTIST_PORTRAIT_IMAGE}
              alt="Portrait of BI₿HU BEATS"
              className="w-full h-full object-cover object-top"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              fallbackTitle="BI₿HU BEATS"
              fallbackSubtitle="ARTIST & PRODUCER"
            />
          </div>

          <div className="w-full md:w-[44%] lg:w-[42%] bg-white text-black border border-black/10 p-6 sm:p-11 lg:p-14 md:-ml-[10%] lg:-ml-[11%] relative z-10 mt-0 shadow-[0_24px_60px_rgba(0,0,0,0.45)] flex flex-col items-center text-center">
            <div className="space-y-4 font-sans text-[14px] sm:text-[14.5px] lg:text-[15.5px] leading-[1.68] text-[#1f1f1f] max-w-[38ch]">
              {ARTIST_BIO_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenBio}
              className="mt-7 sm:mt-9 w-full sm:w-auto font-display text-sm sm:text-[15px] font-medium tracking-[0.07em] text-black border border-black/45 hover:border-black hover:bg-black hover:text-white transition-colors px-10 sm:px-14 py-3.5 min-h-[44px] whitespace-nowrap"
            >
              LEARN MORE HERE
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
