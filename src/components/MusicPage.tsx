import React from 'react';
import { ExternalLink, Layers, ShoppingCart } from 'lucide-react';

interface MusicPageProps {
  onOpenLayerStudio: (templateId?: string) => void;
}

const BEAT22_STORE_URL = 'https://beat22.com/@bibhubeat';

interface BeatListing {
  id: string;
  title: string;
  producer: string;
  bpm: number;
  musicalKey: string;
  price: string;
  href: string;
}

const REAL_BEATS: BeatListing[] = [
  {
    id: 'desi-rutba-haryanvi',
    title: 'DESI RUTBA haryanvi',
    producer: 'Bibhu Beat',
    bpm: 106,
    musicalKey: 'D# Minor',
    price: '₹599',
    href: BEAT22_STORE_URL,
  },
  {
    id: 'saza-e-maut-dril',
    title: 'saza e maut dril',
    producer: 'Bibhu Beat',
    bpm: 140,
    musicalKey: 'F Minor',
    price: '₹999',
    href: BEAT22_STORE_URL,
  },
];

export function MusicPage({ onOpenLayerStudio }: MusicPageProps) {
  return (
    <main className="bg-black text-white w-full pt-22 sm:pt-32 pb-16 sm:pb-32 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1160px] mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 border-b border-white/15 pb-6 sm:pb-7 mb-8 sm:mb-12">
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em]">
              MUSIC
            </h1>
            <p className="text-xs sm:text-sm text-white/65 mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Bibhu Beat</span>
              <span aria-hidden="true">·</span>
              <span>Music Producer &amp; Mixing Engineer</span>
              <span aria-hidden="true">·</span>
              <span>Beat22 Official Store</span>
            </p>
          </div>

          <a
            href={BEAT22_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-black hover:bg-neutral-200 transition-colors font-display text-xs sm:text-sm font-medium tracking-[0.1em] px-7 py-3.5 min-h-[44px] whitespace-nowrap shrink-0"
          >
            <span>VISIT BEAT22 STORE</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Real Beats Catalog from beat22.com/@bibhubeat */}
        <section aria-label="Beats available on Beat22">
          <div className="border-t border-white/15">
            {REAL_BEATS.map((beat, index) => (
              <div
                key={beat.id}
                className="flex flex-col md:grid md:grid-cols-[52px_1fr_auto_auto] md:items-center gap-3 md:gap-8 py-5 sm:py-7 border-b border-white/15 hover:bg-white/[0.03] transition-colors px-1 sm:px-3"
              >
                <span className="hidden md:block font-display text-sm text-white/45 tracking-[0.08em] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <h2 className="font-display text-xl sm:text-[26px] font-medium tracking-[0.04em] text-white break-words">
                    {beat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/60 mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span>{beat.producer}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{beat.bpm} BPM</span>
                    <span aria-hidden="true">·</span>
                    <span>{beat.musicalKey}</span>
                  </p>
                </div>

                {/* Mobile inline price + action row; desktop flows into grid columns */}
                <div className="flex items-center justify-between gap-4 pt-1 md:pt-0 md:contents">
                  <div className="font-display text-xl sm:text-2xl font-semibold tracking-[0.04em] text-white tabular-nums md:text-right">
                    {beat.price}
                  </div>

                  <a
                    href={beat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-white/40 hover:bg-white hover:text-black hover:border-white text-white transition-colors font-display text-xs tracking-[0.1em] px-5 sm:px-6 py-3 min-h-[44px] whitespace-nowrap"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>LISTEN &amp; BUY</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Store Footer Actions */}
        <div className="mt-10 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 pt-2">
          <p className="text-xs sm:text-sm text-white/55 text-center sm:text-left">
            Browse previews, licensing options, and upcoming releases directly at{' '}
            <a
              href={BEAT22_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-white/80"
            >
              beat22.com/@bibhubeat
            </a>
            .
          </p>

          <button
            type="button"
            onClick={() => onOpenLayerStudio('single-sleeve')}
            className="inline-flex items-center gap-2 text-xs font-display tracking-[0.1em] text-white/75 hover:text-white underline underline-offset-4 min-h-[44px] whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>CUSTOMIZE COVER ART</span>
          </button>
        </div>
      </div>
    </main>
  );
}
