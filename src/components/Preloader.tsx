import React, { useEffect, useState } from 'react';
import { BibhuBeatsLogo } from './BrandMarks';

interface PreloaderProps {
  images: string[];
  onDone?: () => void;
  safetyTimeoutMs?: number;
}

/**
 * Full-screen minimalist loader that preloads and decodes site imagery
 * in parallel before smoothly revealing the main content.
 */
export function Preloader({
  images,
  onDone,
  safetyTimeoutMs = 4500,
}: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let active = true;
    let finished = false;
    const total = images.length;

    const finish = () => {
      if (finished || !active) return;
      finished = true;
      setProgress(100);
      // Small frame pause so the bar completes visually before fading out
      window.setTimeout(() => {
        if (!active) return;
        setFading(true);
        window.setTimeout(() => {
          if (!active) return;
          onDone?.();
        }, 420);
      }, 160);
    };

    if (total === 0) {
      finish();
      return () => {
        active = false;
      };
    }

    let settled = 0;
    const onAssetSettled = () => {
      if (!active || finished) return;
      settled += 1;
      setProgress(Math.round((settled / total) * 100));
      if (settled >= total) {
        finish();
      }
    };

    const timeoutId = window.setTimeout(finish, safetyTimeoutMs);

    const preloaders = images.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';

      let counted = false;
      const markDone = () => {
        if (counted) return;
        counted = true;
        onAssetSettled();
      };

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(markDone).catch(markDone);
        } else {
          markDone();
        }
      };
      img.onerror = markDone;
      img.src = src;

      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === 'function') {
          img.decode().then(markDone).catch(markDone);
        } else {
          markDone();
        }
      }

      return img;
    });

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      preloaders.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [images, onDone, safetyTimeoutMs]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-center px-6 transition-opacity duration-400 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label={`Loading BI₿HU BEATS (${progress}%)`}
    >
      <div className="flex flex-col items-center gap-8 w-full max-w-xs">
        <BibhuBeatsLogo className="h-8 sm:h-10 w-auto max-w-[240px] sm:max-w-[300px] text-white" />

        <div className="w-48 sm:w-64 flex flex-col items-center gap-3">
          <div className="w-full h-[2px] bg-white/15 overflow-hidden">
            <div
              className="h-full bg-white transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="w-full flex items-center justify-between text-[11px] font-display tracking-[0.18em] text-white/60 uppercase">
            <span>Loading</span>
            <span className="tabular-nums text-white/90">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
