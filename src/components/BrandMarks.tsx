import React from 'react';

/**
 * Geometric linework wordmark matching the sharp angular style from the reference header.
 * Reads: BI₿HU BEATS
 */
export function BibhuBeatsLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 436 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="BI₿HU BEATS"
      role="img"
    >
      {/* B */}
      <path
        d="M10 10V46M10 10H26C32.5 10 36 13.5 36 19C36 24 32.5 27.5 26 27.5H10M10 27.5H27.5C34.5 27.5 38 31.2 38 36.8C38 42.5 34.5 46 27.5 46H10"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* I with geometric dots */}
      <path
        d="M58 17V39"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="58" cy="11" r="2.2" fill="currentColor" />
      <circle cx="58" cy="45" r="2.2" fill="currentColor" />

      {/* ₿ (Bitcoin-style B with double top & bottom vertical bars) */}
      <path
        d="M84 11V45M84 11H100C106.5 11 110 14.2 110 19.5C110 24.2 106.5 27.5 100 27.5H84M84 27.5H101.5C108.5 27.5 112 31 112 36.3C112 41.8 108.5 45 101.5 45H84"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M91 5.5V11M99 5.5V11M91 45V50.5M99 45V50.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* H with diamond hourglass center bar (inspired by reference) */}
      <path
        d="M132 10V46M160 10V46M132 28L146 19L160 28L146 37L132 28Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="146" cy="12" r="2" fill="currentColor" />
      <circle cx="146" cy="44" r="2" fill="currentColor" />

      {/* U */}
      <path
        d="M180 10V32C180 41 186 46 194.5 46C203 46 209 41 209 32V10"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle separator dot between BI₿HU and BEATS */}
      <circle cx="228" cy="28" r="2.2" fill="currentColor" opacity="0.6" />

      {/* B */}
      <path
        d="M248 10V46M248 10H264C270.5 10 274 13.5 274 19C274 24 270.5 27.5 264 27.5H248M248 27.5H265.5C272.5 27.5 276 31.2 276 36.8C276 42.5 272.5 46 265.5 46H248"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* E */}
      <path
        d="M318 10H293V46H318M293 28H313"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* A */}
      <path
        d="M332 46L347 10L362 46M338.5 33H355.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* T */}
      <path
        d="M370 10H397M383.5 10V46"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* S with geometric inner dots */}
      <path
        d="M427 14C424 10 415 9 410 13C405 17 406 23 413 25L422 28C430 30 431 38 425 43C419 48 408 47 404 41"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="416" cy="17.5" r="2.1" fill="currentColor" />
      <circle cx="416" cy="37.5" r="2.1" fill="currentColor" />
    </svg>
  );
}

export function BibhuFooterLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center font-sans font-black tracking-[0.14em] sm:tracking-[0.18em] text-xl sm:text-3xl leading-none select-none text-center ${className}`}
      aria-label="BI₿HU BEATS"
    >
      <span>BI₿HU BEATS</span>
    </div>
  );
}

export function SocialIconsRow() {
  const socials = [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/bibhubeat?gwpx=MXFxNWhhNGxqa2hsNA==',
      svg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/share/1CXBMKpSuB/',
      svg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      label: 'Spotify',
      href: 'https://open.spotify.com/artist/5sL9L8IEXpt73TS2IRBqhE?nd=1&dlsi=0016ab4bcfe2475e',
      svg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.58 14.43a.62.62 0 0 1-.86.2c-2.36-1.44-5.33-1.77-8.83-.97a.62.62 0 0 1-.27-1.22c3.83-.87 7.12-.5 9.76 1.12a.62.62 0 0 1 .2.87zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 1 1-.45-1.5c3.65-1.11 8.19-.57 11.28 1.34a.78.78 0 0 1 .26 1.07zm.1-2.83C14.66 8.95 9.31 8.77 6.22 9.71a.94.94 0 1 1-.54-1.8c3.55-1.08 9.45-.87 13.18 1.34a.94.94 0 0 1-.96 1.63z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@Realbibhu',
      svg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      label: 'Gmail (bibhumusic@gmail.com)',
      href: 'mailto:bibhumusic@gmail.com',
      svg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2.5" />
          <path d="M2.5 6.5 12 13l9.5-6.5" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-8">
      {socials.map((item) => {
        const isMail = item.href.startsWith('mailto:');
        return (
          <a
            key={item.label}
            href={item.href}
            target={isMail ? undefined : '_blank'}
            rel={isMail ? undefined : 'noopener noreferrer'}
            aria-label={item.label}
            title={item.label}
            className="text-black hover:opacity-55 transition-opacity w-11 h-11 flex items-center justify-center"
          >
            {item.svg}
          </a>
        );
      })}
    </div>
  );
}
