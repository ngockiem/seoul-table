'use client';

import { Menu } from 'lucide-react';
import type { Lang } from '@/lib/seoulTableData';
import { TRANSLATIONS } from '@/lib/seoulTableData';

interface SiteHeaderProps {
  currentScene: number;
  lang: Lang;
  onGoToScene: (idx: number) => void;
  onSetLang: (lang: Lang) => void;
  onOpenBooking: () => void;
  onOpenMobileDrawer: () => void;
}

const NAV_ITEMS = [
  { scene: 1, key: 'nav.story' },
  { scene: 3, key: 'nav.menu' },
  { scene: 4, key: 'nav.experience' },
  { scene: 5, key: 'nav.location' },
] as const;

export default function SiteHeader({
  currentScene,
  lang,
  onGoToScene,
  onSetLang,
  onOpenBooking,
  onOpenMobileDrawer,
}: SiteHeaderProps) {
  const t = TRANSLATIONS[lang];
  const isIvoryScene = currentScene === 1;

  return (
    <header
      id="site-header"
      className={`absolute top-0 left-0 right-0 z-40 px-gutter-lg md:px-page-margin py-gutter-lg transition-colors duration-state-change ${
        isIvoryScene ? 'bg-deep-charcoal/90 backdrop-blur-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-md">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onGoToScene(0)}
          className="flex items-center gap-gutter-sm text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm shrink-0"
        >
          <svg
            className="w-7 h-7 text-champagne-gold shrink-0"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1" />
            <circle
              cx="16"
              cy="16"
              r="10"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="2 2"
            />
            <path
              d="M16 7C18.5 10.5 21 12.5 25 16C21 19.5 18.5 21.5 16 25C13.5 21.5 11 19.5 7 16C11 12.5 13.5 10.5 16 7Z"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
          <div className="flex flex-col">
            <span className="font-headline text-headline-md tracking-widest text-on-surface group-hover:text-champagne-gold transition-colors duration-state-change leading-none whitespace-nowrap">
              SEOUL TABLE
            </span>
            <span className="font-label text-label-sm text-champagne-gold uppercase tracking-widest mt-gutter-xs whitespace-nowrap">
              Korean Dining
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const active = currentScene === item.scene;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onGoToScene(item.scene)}
                className={`nav-link font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change i18n-fade whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-champagne-gold'
                    : 'text-on-surface hover:text-champagne-gold'
                }`}
              >
                {t[item.key]}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + Book CTA + Mobile Toggle */}
        <div className="flex items-center gap-gutter-md md:gap-gutter-lg shrink-0">
          <div
            role="group"
            aria-label="Language Switcher"
            className="hidden sm:flex items-center gap-gutter-sm border-r border-outline-subtle pr-gutter-md"
          >
            {(['vi', 'ko', 'en'] as const).map((code, i) => (
              <div key={code} className="flex items-center gap-gutter-sm">
                {i > 0 && (
                  <span className="text-outline-subtle font-label text-label-sm" aria-hidden="true">
                    |
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onSetLang(code)}
                  className={`lang-btn font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    lang === code
                      ? 'text-champagne-gold'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="luxury-submit-btn hidden sm:inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-transparent text-champagne-gold border border-champagne-gold font-label text-label-lg uppercase tracking-widest rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="i18n-fade">{t['nav.book']}</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileDrawer}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline text-champagne-gold hover:border-champagne-gold transition-colors duration-state-change cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
