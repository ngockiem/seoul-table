'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import ResilientImage from '@/components/ResilientImage';
import { SCENE03_BACKGROUNDS, TRANSLATIONS, type Lang } from '@/lib/seoulTableData';

interface SceneSignaturesProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
}

const SPECIALTIES = [
  {
    idx: 0,
    revealClass: 'reveal-step-1 md:ml-1',
    dotOffset: '-left-10 sm:-left-16',
    metaKey: 's3.step1.meta',
    titleKey: 's3.step1.title',
    descKey: 's3.step1.desc',
  },
  {
    idx: 1,
    revealClass: 'reveal-step-2 md:ml-6',
    dotOffset: '-left-10 sm:-left-16 md:-left-[88px]',
    metaKey: 's3.step2.meta',
    titleKey: 's3.step2.title',
    descKey: 's3.step2.desc',
  },
  {
    idx: 2,
    revealClass: 'reveal-step-3 md:ml-1',
    dotOffset: '-left-10 sm:-left-16',
    metaKey: 's3.step3.meta',
    titleKey: 's3.step3.title',
    descKey: 's3.step3.desc',
  },
  {
    idx: 3,
    revealClass: 'reveal-step-4 md:ml-5',
    dotOffset: '-left-10 sm:-left-16 md:-left-[84px]',
    metaKey: 's3.step4.meta',
    titleKey: 's3.step4.title',
    descKey: 's3.step4.desc',
  },
] as const;

export default function SceneSignatures({
  isActive,
  sceneStateClass,
  lang,
}: SceneSignaturesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const t = TRANSLATIONS[lang];

  const startAutoRotate = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % 4);
    }, 2500);
  }, []);

  useEffect(() => {
    if (isActive) {
      startAutoRotate();
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, startAutoRotate]);

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    if (isActive) startAutoRotate();
  };

  return (
    <section
      id="scene-2"
      className={`scene-panel ${sceneStateClass} bg-warm-black overflow-y-auto md:overflow-hidden flex items-center`}
      aria-label="The Soul of Korean BBQ"
    >
      {/* Full-Bleed Crossfading Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {SCENE03_BACKGROUNDS.map((bg, i) => (
          <ResilientImage
            key={bg.alt}
            src={bg.src}
            fallbackKey={bg.fallbackKey}
            alt={bg.alt}
            priority={isActive}
            className={`bg-layer ${
              i === activeIdx ? 'is-active' : ''
            } absolute inset-0 w-full h-full object-cover object-center`}
          />
        ))}
        <div className="absolute inset-0 bg-deep-charcoal/55 md:bg-deep-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-charcoal/95 via-deep-charcoal/75 to-deep-charcoal/20" />
      </div>

      {/* Subtle Top-Right Korean Cloud Line-Art Accent */}
      <svg
        className="hidden md:block absolute top-24 right-16 w-48 h-32 text-champagne-gold opacity-20 pointer-events-none"
        viewBox="0 0 220 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 90C20 72 38 62 55 68C66 46 96 42 114 58C128 45 158 50 165 70C184 66 204 80 198 100H38C18 100 10 98 20 90Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M62 112H172"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-20 pb-4 md:pt-28 md:pb-16">
        <div className="max-w-3xl flex flex-col items-start">
          <span className="reveal-item reveal-from-right reveal-d1 font-label text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade">
            {t['s3.eyebrow']}
          </span>
          <h2 className="reveal-item reveal-from-right reveal-d2 font-display text-[1.55rem] leading-tight sm:text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance mt-gutter-xs i18n-fade">
            {t['s3.heading']}
          </h2>

          {/* White Ink-Brush Line + 4 Interactive Editorial Specialty Steps */}
          <div className="relative w-full max-w-xl mt-3 md:mt-gutter-lg pl-10 sm:pl-16">
            <svg
              aria-hidden="true"
              viewBox="0 0 110 640"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 h-full overflow-visible"
            >
              <defs>
                <linearGradient id="whiteInkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F1E8D8" stopOpacity="0.92" />
                  <stop offset="50%" stopColor="#F1E8D8" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#F1E8D8" stopOpacity="0.52" />
                </linearGradient>
              </defs>
              <g className="silk-brush-group">
                <path
                  d="M 34 0
                       C 62 46, 74 96, 46 148
                       C 22 194, 14 238, 38 284
                       C 66 336, 76 390, 44 450
                       C 20 496, 16 546, 40 594
                       C 48 612, 48 626, 40 640
                       L 36 640
                       C 40 624, 36 608, 28 588
                       C 4 538, 12 486, 36 440
                       C 64 386, 52 334, 26 284
                       C 4 238, 16 192, 38 144
                       C 60 96, 48 46, 30 0 Z"
                  fill="url(#whiteInkGrad)"
                />
                <path
                  d="M 32 10 C 56 52, 66 98, 42 146 C 20 192, 14 238, 34 284 C 58 336, 66 388, 38 446 C 16 492, 14 542, 36 590"
                  fill="none"
                  stroke="#1E1714"
                  strokeOpacity="0.28"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <path
                  d="M 32 0 C 58 46, 70 96, 44 147 C 20 194, 14 238, 36 284 C 62 336, 70 389, 41 448 C 18 494, 15 544, 38 592 C 44 610, 44 625, 38 640"
                  fill="none"
                  stroke="#C6A36B"
                  strokeOpacity="0.58"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="silk-stream-infinity"
                />
              </g>
            </svg>

            <ol className="flex flex-col gap-3 md:gap-gutter-xl pb-gutter-xs md:pb-gutter-md">
              {SPECIALTIES.map((sp) => {
                const selected = sp.idx === activeIdx;
                return (
                  <li
                    key={sp.metaKey}
                    className={`reveal-item reveal-from-line ${sp.revealClass} relative`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(sp.idx)}
                      aria-pressed={selected}
                      className={`specialty-step-btn ${
                        selected ? 'is-active' : ''
                      } group relative w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne-gold rounded-sm cursor-pointer`}
                    >
                      <span
                        aria-hidden="true"
                        className={`specialty-dot ${
                          selected
                            ? 'is-active bg-champagne-gold'
                            : 'bg-on-surface/45 group-hover:bg-champagne-gold'
                        } absolute ${sp.dotOffset} top-1.5 w-2.5 h-2.5 rounded-full transition-all duration-300`}
                      />
                      <div className="flex flex-col gap-0.5 md:gap-gutter-xs max-w-sm">
                        <span className="font-label text-[11px] sm:text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade">
                          {t[sp.metaKey]}
                        </span>
                        <h3 className="font-headline text-body-lg md:text-headline-md text-on-surface leading-snug text-balance i18n-fade">
                          {t[sp.titleKey]}
                        </h3>
                        <p className="font-body text-label-sm md:text-body-md text-on-surface/95 text-pretty leading-snug md:leading-relaxed line-clamp-2 md:line-clamp-none i18n-fade">
                          {t[sp.descKey]}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
