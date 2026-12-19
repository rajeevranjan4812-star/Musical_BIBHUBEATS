import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';
import { BibhuBeatsLogo } from './BrandMarks';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'production', label: 'PRODUCTION' },
  { id: 'music', label: 'MUSIC' },
  { id: 'layers', label: 'LAYERS' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasTransparentHero = currentPage === 'home' || currentPage === 'production';
  const solidBg = !hasTransparentHero || scrolled || menuOpen;

  const handleNav = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        solidBg
          ? 'bg-black/95 border-b border-white/10 backdrop-blur-sm'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-8 lg:px-10 h-14 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-white hover:opacity-80 transition-opacity shrink-0 whitespace-nowrap min-h-[44px] flex items-center"
          aria-label="BI₿HU BEATS Home"
        >
          <BibhuBeatsLogo className="h-[19px] sm:h-7 md:h-8 w-auto max-w-[70vw]" />
        </button>

        {/* Zone 2: Desktop single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`font-display text-[13px] lg:text-sm font-medium tracking-[0.08em] whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b ${
                  active
                    ? 'text-white border-white'
                    : 'text-white/85 border-transparent hover:text-white hover:border-white/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-white w-11 h-11 -mr-2 flex items-center justify-center shrink-0"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-black/98 border-b border-white/15 px-5 py-3 flex flex-col"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`font-display text-left text-base tracking-[0.1em] py-3.5 min-h-[44px] border-b border-white/10 last:border-b-0 ${
                  active ? 'text-white' : 'text-white/75'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
