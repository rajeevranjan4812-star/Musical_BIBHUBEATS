import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Volume2 } from 'lucide-react';
import { EXTRA_DHARMA_PACKS, HERO_STUDIO_IMAGE, SOUND_PACKS } from '../data/catalog';
import { SoundPack } from '../types';
import { BespokeCoverSvg, ResilientImage } from './ArtworkCover';

interface ProductionPageProps {
  onSelectPack: (pack: SoundPack) => void;
  onOpenLayerStudio: (templateId?: string) => void;
}

export function ProductionPage({ onSelectPack, onOpenLayerStudio }: ProductionPageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [showMorePacks, setShowMorePacks] = useState(false);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 380;
    el.scrollBy({ left: dir * (cardWidth + 24), behavior: 'smooth' });
  };

  return (
    <main className="bg-black text-white w-full">
      {/* Studio Hero with Centered Condensed Headline */}
      <section className="relative w-full h-[54vh] min-h-[400px] sm:h-[68vh] lg:h-[78vh] max-h-[800px] overflow-hidden bg-black flex items-center justify-center">
        <ResilientImage
          src={HERO_STUDIO_IMAGE}
          alt="BI₿HU BEATS producing inside the studio with guitar, headphones, and laptop"
          className="absolute inset-0 w-full h-full object-cover object-[center_58%] img-exif-upright"
          fallbackTitle="BI₿HU BEATS"
          fallbackSubtitle="STUDIO PRODUCTION"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/38" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/45 to-transparent" />
        <h1 className="relative z-10 font-display text-5xl sm:text-7xl md:text-8xl lg:text-[108px] font-semibold tracking-[0.06em] text-white text-center px-6 drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
          BI₿HU BEATS
        </h1>
      </section>

      {/* Sounds of KSHMR Carousel Section */}
      <section className="relative w-full bg-black py-16 sm:py-24 overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
          {/* Left Circular Arrow */}
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label="Scroll sound packs left"
            className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-[#d4d4d4] text-black hover:bg-white transition-colors absolute left-5 lg:left-7 top-[42%] -translate-y-1/2 z-20 shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
          </button>

          {/* Right Circular Arrow */}
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label="Scroll sound packs right"
            className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-[#d4d4d4] text-black hover:bg-white transition-colors absolute right-5 lg:right-7 top-[42%] -translate-y-1/2 z-20 shadow-lg"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={1.75} />
          </button>

          {/* Horizontal Pack Row */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2"
          >
            {SOUND_PACKS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                onClick={() => onSelectPack(pack)}
                className="group snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-[calc((100%-48px)/3)] flex flex-col items-center text-center"
              >
                <div className="relative w-full aspect-square overflow-hidden bg-neutral-950 border border-white/10">
                  {pack.image ? (
                    <>
                      <ResilientImage
                        src={pack.image}
                        alt={pack.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={pack.title}
                        fallbackSubtitle={pack.subtitle}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex flex-col items-center justify-end pb-5 sm:pb-6 px-4">
                        <span className="font-display text-base sm:text-lg lg:text-xl font-medium tracking-[0.2em] text-white drop-shadow">
                          BI₿HU BEATS
                        </span>
                        <span className="font-display text-[11px] sm:text-xs tracking-[0.3em] text-amber-200/95 mt-1">
                          — {pack.shortTitle} —
                        </span>
                        <span className="font-sans text-[10px] tracking-[0.28em] text-white/75 mt-1.5">
                          {pack.subtitle}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                      <BespokeCoverSvg
                        variant={pack.variant || 'arch-emerald'}
                        title={pack.title}
                        subtitle={pack.subtitle}
                      />
                    </div>
                  )}

                  {/* Subtle hover preview indicator */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-display tracking-[0.08em]">
                    <Volume2 className="w-3.5 h-3.5" />
                    PREVIEW
                  </div>
                </div>

                <span className="font-display text-base sm:text-lg font-medium tracking-[0.06em] text-white mt-5 sm:mt-6 group-hover:text-white/80 transition-colors">
                  {pack.title}
                </span>
              </button>
            ))}
          </div>

          {/* Mobile Scroll Arrows */}
          <div className="flex sm:hidden items-center justify-center gap-5 mt-6">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll sound packs left"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-[#d4d4d4] text-black"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll sound packs right"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-[#d4d4d4] text-black"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Hairline Divider & Light Gray Banner Bar */}
      <section className="w-full bg-black border-t border-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setShowMorePacks((prev) => !prev)}
          className="w-full bg-[#d9d9d9] hover:bg-white text-black transition-colors py-3.5 sm:py-4 px-5 flex items-center justify-center gap-3 font-display text-sm sm:text-lg md:text-xl font-medium tracking-[0.05em]"
        >
          <span>MORE SOUND PACKS FROM BI₿HU BEATS AVAILABLE HERE</span>
          {showMorePacks ? (
            <ChevronUp className="w-5 h-5 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 shrink-0" />
          )}
        </button>

        {showMorePacks && (
          <div className="max-w-[1280px] mx-auto pt-10 pb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-white/15 pt-8">
              {EXTRA_DHARMA_PACKS.map((item) => (
                <div
                  key={item.name}
                  className="border-b border-white/15 pb-5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <h3 className="font-display text-lg tracking-[0.04em] text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs text-white/60 mt-1 flex items-center gap-2">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.count}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.format}</span>
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenLayerStudio('soundpack-arch')}
                      className="font-display text-xs tracking-[0.1em] text-white/80 hover:text-white underline underline-offset-4"
                    >
                      CUSTOMIZE COVER LAYERS
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
