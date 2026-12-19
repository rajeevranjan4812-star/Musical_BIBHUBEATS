import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Layers,
  Pause,
  Play,
  RefreshCw,
  ShoppingCart,
} from 'lucide-react';
import {
  BEAT22_STORE_URL,
  Beat22Listing,
  FALLBACK_BEAT22_BEATS,
  SAMPLE_AUDIO_TRACKS,
  normalizeBeat22Items,
} from '../data/beat22';
import { ResilientImage } from './ArtworkCover';

interface MusicPageProps {
  onOpenLayerStudio: (templateId?: string) => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export function MusicPage({ onOpenLayerStudio }: MusicPageProps) {
  const [beats, setBeats] = useState<Beat22Listing[]>(FALLBACK_BEAT22_BEATS);
  const [isSyncing, setIsSyncing] = useState(false);

  // Built-in sample audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const loadBeat22Catalog = useCallback(async (signal?: AbortSignal) => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/beat22', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal,
      });
      if (!response.ok) return;
      const json = (await response.json()) as {
        beats?: Beat22Listing[];
        data?: unknown;
      };

      const nextBeats = Array.isArray(json.beats)
        ? json.beats
        : normalizeBeat22Items(json.data);

      if (nextBeats.length > 0) {
        setBeats(nextBeats);
      }
    } catch {
      // Keep fallback/previous live catalog silently if network fails or request is aborted
    } finally {
      if (!signal?.aborted) {
        setIsSyncing(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadBeat22Catalog(controller.signal);
    return () => controller.abort();
  }, [loadBeat22Catalog]);

  // Stop audio playback when leaving the Music page
  useEffect(() => {
    const el = audioRef.current;
    return () => {
      if (el) {
        el.pause();
      }
    };
  }, []);

  const toggleSampleTrack = (trackId: string, src: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (activeTrackId === trackId) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
      return;
    }

    audio.src = src;
    audio.currentTime = 0;
    setActiveTrackId(trackId);
    setCurrentTime(0);
    setDuration(0);
    void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  const handleSeek = (trackId: string, ratio: number) => {
    const audio = audioRef.current;
    if (!audio || activeTrackId !== trackId || !Number.isFinite(duration) || duration <= 0) {
      return;
    }
    const nextTime = Math.max(0, Math.min(duration, ratio * duration));
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <main className="bg-black text-white w-full pt-22 sm:pt-32 pb-16 sm:pb-32 px-4 sm:px-8 lg:px-12">
      {/* Shared hidden HTML5 audio element for real MP3 sample playback */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
      />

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

        {/* Live Auto-Synced Beat22 Store Catalog */}
        <section aria-label="Beats available on Beat22">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-display text-lg sm:text-xl font-medium tracking-[0.08em] text-white">
              BEAT22 STORE
            </h2>
            <button
              type="button"
              onClick={() => void loadBeat22Catalog()}
              disabled={isSyncing}
              className="inline-flex items-center gap-2 text-xs font-display tracking-[0.1em] text-white/60 hover:text-white transition-colors min-h-[44px] px-2 disabled:opacity-50"
              aria-label="Refresh Beat22 store listings"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'SYNCING' : 'REFRESH'}</span>
            </button>
          </div>

          <div className="border-t border-white/15">
            {beats.map((beat, index) => (
              <div
                key={beat.id}
                className="flex flex-col md:grid md:grid-cols-[44px_60px_1fr_auto_auto] md:items-center gap-3 md:gap-6 py-5 sm:py-6 border-b border-white/15 hover:bg-white/[0.03] transition-colors px-1 sm:px-3"
              >
                <span className="hidden md:block font-display text-sm text-white/45 tracking-[0.08em] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-4 min-w-0 md:contents">
                  <div className="w-14 h-14 sm:w-[60px] sm:h-[60px] shrink-0 bg-neutral-900 border border-white/15 overflow-hidden">
                    {beat.coverUrl ? (
                      <ResilientImage
                        src={beat.coverUrl}
                        alt={beat.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        fallbackTitle="BB"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display text-sm tracking-[0.1em] text-white/70">
                        BB
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl sm:text-[24px] font-medium tracking-[0.04em] text-white break-words">
                      {beat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/60 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{beat.producer}</span>
                      {beat.bpm > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{beat.bpm} BPM</span>
                        </>
                      )}
                      {beat.musicalKey && beat.musicalKey !== '—' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{beat.musicalKey}</span>
                        </>
                      )}
                    </p>
                  </div>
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

        {/* Sample Audio Previews Section */}
        <section aria-label="Sample beats audio preview" className="mt-14 sm:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-medium tracking-[0.08em] text-white">
                SAMPLE BEATS
              </h2>
              <p className="text-xs sm:text-sm text-white/60 mt-1">
                Play sample previews below and explore full beats on Beat22.
              </p>
            </div>
          </div>

          <div className="border-t border-white/15">
            {SAMPLE_AUDIO_TRACKS.map((track, index) => {
              const isActive = activeTrackId === track.id;
              const playingThis = isActive && isPlaying;
              const trackDuration = isActive && duration > 0 ? duration : 0;
              const progressPct =
                isActive && trackDuration > 0
                  ? Math.min(100, (currentTime / trackDuration) * 100)
                  : 0;

              return (
                <div
                  key={track.id}
                  className="flex flex-col md:grid md:grid-cols-[44px_52px_1fr_auto] md:items-center gap-4 md:gap-6 py-5 sm:py-6 border-b border-white/15 hover:bg-white/[0.03] transition-colors px-1 sm:px-3"
                >
                  <span className="hidden md:block font-display text-sm text-white/45 tracking-[0.08em] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-4 min-w-0 md:contents">
                    <button
                      type="button"
                      onClick={() => toggleSampleTrack(track.id, track.audioSrc)}
                      aria-label={playingThis ? `Pause ${track.title}` : `Play ${track.title}`}
                      className={`w-12 h-12 shrink-0 flex items-center justify-center border transition-colors ${
                        playingThis
                          ? 'bg-white text-black border-white'
                          : 'bg-black text-white border-white/40 hover:border-white hover:bg-white/10'
                      }`}
                    >
                      {playingThis ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg sm:text-[22px] font-medium tracking-[0.04em] text-white break-words">
                          {track.title}
                        </h3>
                        <span className="text-xs font-display tracking-[0.08em] text-white/55 tabular-nums whitespace-nowrap shrink-0">
                          {isActive ? formatSeconds(currentTime) : '0:00'} /{' '}
                          {trackDuration > 0 ? formatSeconds(trackDuration) : track.durationLabel}
                        </span>
                      </div>

                      {/* Minimal interactive seek bar */}
                      <div
                        role="slider"
                        tabIndex={isActive ? 0 : -1}
                        aria-label={`Seek ${track.title}`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(progressPct)}
                        onClick={(e) => {
                          if (!isActive) {
                            toggleSampleTrack(track.id, track.audioSrc);
                            return;
                          }
                          const rect = e.currentTarget.getBoundingClientRect();
                          const ratio = (e.clientX - rect.left) / rect.width;
                          handleSeek(track.id, ratio);
                        }}
                        onKeyDown={(e) => {
                          if (!isActive || trackDuration <= 0) return;
                          if (e.key === 'ArrowRight') {
                            handleSeek(track.id, (currentTime + 5) / trackDuration);
                          } else if (e.key === 'ArrowLeft') {
                            handleSeek(track.id, (currentTime - 5) / trackDuration);
                          }
                        }}
                        className="mt-3 py-1.5 cursor-pointer group"
                      >
                        <div className="w-full h-[2px] bg-white/20 overflow-hidden">
                          <div
                            className="h-full bg-white transition-[width] duration-100 ease-linear"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={track.exploreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 border border-white/40 hover:bg-white hover:text-black hover:border-white text-white transition-colors font-display text-xs tracking-[0.1em] px-5 sm:px-6 py-3 min-h-[44px] whitespace-nowrap"
                  >
                    <span>EXPLORE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* Direct Store Footer Actions */}
        <div className="mt-10 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 pt-2">
          <p className="text-xs sm:text-sm text-white/55 text-center sm:text-left">
            Browse previews, licensing options, and new releases directly at{' '}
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
