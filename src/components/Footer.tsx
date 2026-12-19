import React from 'react';
import { BibhuFooterLogo, SocialIconsRow } from './BrandMarks';

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="relative w-full bg-white text-black pt-12 pb-8 sm:py-16 px-5 sm:px-6">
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

      {/* Discreet developer GitHub mark */}
      <div className="mt-6 flex justify-end sm:mt-0 sm:absolute sm:bottom-3 sm:right-4">
        <a
          href="https://github.com/rajeevranjan4812-star"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Powered by Rajeev Ranjan on GitHub"
          title="GitHub · rajeevranjan4812-star"
          className="text-black/30 hover:text-black/80 transition-colors w-9 h-9 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
