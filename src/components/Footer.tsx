import React from 'react';
import { BibhuFooterLogo, SocialIconsRow } from './BrandMarks';

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="w-full bg-white text-black py-12 sm:py-16 px-5 sm:px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-6 sm:gap-7">
        <BibhuFooterLogo className="text-black" />
        <button
          type="button"
          onClick={onOpenContact}
          className="font-display text-sm sm:text-[15px] font-medium tracking-[0.08em] text-black border border-black/45 hover:border-black hover:bg-black hover:text-white transition-colors px-12 sm:px-14 py-3.5 min-h-[44px] whitespace-nowrap"
        >
          CONTACT
        </button>
        <SocialIconsRow />
      </div>
    </footer>
  );
}
