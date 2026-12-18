import React, { useMemo, useState } from 'react';
import { Layers, Pause, Play, X } from 'lucide-react';
import { DISCOGRAPHY_RELEASES } from '../data/catalog';
import { ReleaseCategory, ReleaseItem } from '../types';
import { synthPreview } from '../utils/audioPreview';
import { BespokeCoverSvg } from './ArtworkCover';

interface MusicPageProps {
  onOpenLayerStudio: (templateId?: string) => void;
}

const FILTER_OPTIONS: { id: 'all' | ReleaseCategory; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'singles', label: 'SINGLES' },
  { id: 'albums', label: 'ALBUMS' },
  { id: 'collabs', label: 'COLLABS' },
  { id: 'remixes', label: 'REMIXES' },
];

export function MusicPage({ onOpenLayerStudio }: MusicPageProps) {
  const [filter, setFilter] = useState<'all' | ReleaseCategory>('all');
  const [selected, setSelected] = useState<ReleaseItem | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const mainReleases = useMemo(
    () =>
      DISCOGRAPHY_RELEASES.filter(
        (r) => r.section === 'main' && (filter === 'all' || r.category === filter)
      ),
    [filter]
  );

  const archiveReleases = useMemo(
    () =>
      DISCOGRAPHY_RELEASES.filter(
        (r) => r.section === 'archive' && (filter === 'all' || r.category === filter)
      ),
    [filter]
  );

  const closeModal = () => {
    synthPreview.stop();
    setPlayingId(null);
    setSelected(null);
  };

  const togglePlay = (item: ReleaseItem) => {
    const started = synthPreview.toggle(item.id, item.bpm, item.scale, () => {
      setPlayingId(null);
    });
    setPlayingId(started ? item.id : null);
  };

  const renderGrid = (items: ReleaseItem[]) => {
    const remainder = items.length % 4;
    const fullRows = remainder === 0 ? items : items.slice(0, items.length - remainder);
    const tailRow = remainder === 0 ? [] : items.slice(items.length - remainder);

    const renderTile = (release: ReleaseItem) => (
      <button
        key={release.id}
        type="button"
        onClick={() => setSelected(release)}
        className="group relative aspect-square w-full overflow-hidden bg-neutral-950 focus-visible:ring-2 focus-visible:ring-white"
        aria-label={`${release.title} by ${release.artist}`}
      >
        <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]">
          <BespokeCoverSvg
            variant={release.variant}
            title={release.title}
            subtitle={release.artist}
            palette={release.palette}
          />
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex flex-col items-center justify-center p-3 opacity-0 group-hover:opacity-100">
          <Play className="w-8 h-8 text-white fill-white mb-2" />
          <span className="font-display text-xs tracking-[0.12em] text-white">
            {release.year}
          </span>
        </div>
      </button>
    );

    return (
      <div className="space-y-3 sm:space-y-4">
        {fullRows.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {fullRows.map(renderTile)}
          </div>
        )}
        {tailRow.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {tailRow.map((item) => (
              <div
                key={item.id}
                className="w-[calc(50%-6px)] md:w-[calc((100%-48px)/4)] shrink-0"
              >
                {renderTile(item)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <main className="bg-black text-white w-full pt-24 sm:pt-28 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        {/* Clean Minimal Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 mb-8 sm:mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em]">
            MUSIC
          </h1>
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`font-display text-xs sm:text-sm tracking-[0.1em] pb-1 border-b transition-colors whitespace-nowrap ${
                    active
                      ? 'text-white border-white'
                      : 'text-white/60 border-transparent hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Discography Artwork Grid */}
        {mainReleases.length > 0 && renderGrid(mainReleases)}

        {/* Distinct Vertical Break matching Screenshot 3 Archive Section */}
        {archiveReleases.length > 0 && (
          <div className={mainReleases.length > 0 ? 'mt-20 sm:mt-28 pt-10 border-t border-white/10' : ''}>
            {mainReleases.length > 0 && (
              <h2 className="font-display text-center text-xl sm:text-2xl tracking-[0.1em] text-white/75 mb-8">
                REMIXES &amp; ARCHIVE
              </h2>
            )}
            {renderGrid(archiveReleases)}
          </div>
        )}

        {mainReleases.length === 0 && archiveReleases.length === 0 && (
          <div className="py-24 text-center text-white/60">
            No releases match this filter yet.
          </div>
        )}
      </div>

      {/* Release Detail Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="release-modal-title"
        >
          <div
            className="bg-[#0d0d0d] border border-white/20 w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close release details"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/75 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-square w-full bg-black">
              <BespokeCoverSvg
                variant={selected.variant}
                title={selected.title}
                subtitle={selected.artist}
                palette={selected.palette}
              />
            </div>

            <div className="p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs text-white/60 tracking-[0.14em] uppercase flex items-center gap-2">
                  <span>{selected.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selected.year}</span>
                </p>
                <h3
                  id="release-modal-title"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.04em] text-white mt-2"
                >
                  {selected.title}
                </h3>
                <p className="text-sm text-white/80 mt-1">{selected.artist}</p>

                <div className="mt-6 border-t border-white/15 pt-4 grid grid-cols-3 gap-4 text-left">
                  <div>
                    <div className="text-[11px] text-white/50 tracking-[0.1em]">BPM</div>
                    <div className="font-display text-lg tabular-nums mt-0.5">{selected.bpm}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/50 tracking-[0.1em]">KEY</div>
                    <div className="font-display text-lg mt-0.5">{selected.musicalKey}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/50 tracking-[0.1em]">LENGTH</div>
                    <div className="font-display text-lg tabular-nums mt-0.5">
                      {selected.duration}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-white/60 mt-4">Label: {selected.label}</p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => togglePlay(selected)}
                  className="w-full py-3 px-5 bg-white text-black hover:bg-neutral-200 transition-colors font-display text-sm font-medium tracking-[0.1em] flex items-center justify-center gap-2.5"
                >
                  {playingId === selected.id ? (
                    <>
                      <Pause className="w-4 h-4 fill-black" />
                      STOP SYNTH PREVIEW
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-black" />
                      PLAY SYNTH PREVIEW
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const tpl = selected.templateId;
                    closeModal();
                    onOpenLayerStudio(tpl);
                  }}
                  className="w-full py-3 px-5 border border-white/35 text-white hover:border-white hover:bg-white/10 transition-colors font-display text-sm font-medium tracking-[0.1em] flex items-center justify-center gap-2.5"
                >
                  <Layers className="w-4 h-4" />
                  EDIT COVER IN LAYER STUDIO
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
