'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import ResilientImage from '@/components/ResilientImage';
import {
  SCENE01_BG_IMG,
  STORY_SLIDES,
  TRANSLATIONS,
  type Lang,
  type StorySlide,
} from '@/lib/seoulTableData';

interface SceneFirstImpressionProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
  onGoToScene: (idx: number) => void;
}

function StoryTabIcon({ id }: { id: StorySlide['id'] }) {
  if (id === 'onggi') {
    return (
      <svg
        className="tab-svg"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g className="svg-onggi-steam">
          <path d="M21 12C20 9.5 22 7.5 21 5" strokeWidth="1.15" />
          <path d="M27 11.5C28 9 26 7 27 4.5" strokeWidth="1.15" />
        </g>
        <g className="svg-onggi-lid">
          <path
            d="M15 17C15 14.5 19 13.5 24 13.5C29 13.5 33 14.5 33 17Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M22.2 13.5C22.2 12 25.8 12 25.8 13.5" />
        </g>
        <path d="M16.5 18.5C13 21.5 11.5 26.5 12.5 32.5C13.3 37.2 16 40.5 18.5 41.5H29.5C32 40.5 34.7 37.2 35.5 32.5C36.5 26.5 35 21.5 31.5 18.5Z" />
        <path d="M16 18.5H32" />
        <path
          d="M13 26.5C17.5 27.6 30.5 27.6 35 26.5"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <path
          d="M13.5 33.5C18 34.4 30 34.4 34.5 33.5"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (id === 'bbq') {
    return (
      <svg
        className="tab-svg"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g className="svg-bbq-steam">
          <path d="M16.5 22C15.5 19.8 17.5 18 16.5 15.8" strokeWidth="1.05" />
          <path d="M31.5 22C30.5 19.8 32.5 18 31.5 15.8" strokeWidth="1.05" />
        </g>
        <g className="svg-bbq-pickup">
          <g className="svg-bbq-chopsticks">
            <path d="M23.5 22.8L38.5 12" strokeWidth="1.25" />
            <path d="M24.8 24.6L40.5 14.5" strokeWidth="1.25" />
          </g>
          <path
            d="M19.5 23.2C19.5 21.8 21.5 21.2 24 21.5C26.5 21.2 28.5 21.8 28.5 23.2C28.5 24.6 26.8 25.3 24 25.1C21.2 25.3 19.5 24.6 19.5 23.2Z"
            fill="currentColor"
            fillOpacity="0.24"
            strokeWidth="1.25"
          />
          <path
            d="M21.8 22.3L22.6 24.2M24.8 22.2L25.6 24.1"
            strokeWidth="0.9"
            strokeOpacity="0.75"
          />
        </g>
        <rect x="7" y="26.5" width="34" height="3.2" rx="1" />
        <path d="M11 29.7V40.5M37 29.7V40.5M11 34H37" />
        <path d="M16.5 26.5C17 24.8 31 24.8 31.5 26.5" strokeWidth="1.1" />
        <path d="M19 26.5L20 32.5H28L29 26.5" />
        <g className="svg-bbq-ember">
          <circle cx="22" cy="30.2" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="24.3" cy="29.7" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="26.4" cy="30.4" r="0.8" fill="currentColor" stroke="none" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="tab-svg"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M5 19.5C11 18.5 16.5 15 24 10.5C31.5 15 37 18.5 43 19.5C39.5 20.5 37.5 21.2 35.5 21.5H12.5C10.5 21.2 8.5 20.5 5 19.5Z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path d="M18.5 10.5H29.5" strokeWidth="1.5" />
      <path d="M12.5 21.5V37M35.5 21.5V37" />
      <path d="M9.5 37H38.5M8 40H40" />
      <rect x="14.5" y="25" width="3.5" height="6" strokeWidth="0.95" />
      <rect x="30" y="25" width="3.5" height="6" strokeWidth="0.95" />
      <rect
        className="svg-hanok-glow"
        x="20"
        y="24"
        width="8"
        height="13"
        fill="currentColor"
        stroke="none"
      />
      <rect x="20" y="24" width="8" height="13" strokeWidth="1.15" />
      <g className="svg-hanok-door-l">
        <rect
          x="20"
          y="24"
          width="4"
          height="13"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path d="M22 24V37M20 28.5H24M20 32.5H24" strokeWidth="0.85" />
      </g>
      <g className="svg-hanok-door-r">
        <rect
          x="24"
          y="24"
          width="4"
          height="13"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path d="M26 24V37M24 28.5H28M24 32.5H28" strokeWidth="0.85" />
      </g>
    </svg>
  );
}

export default function SceneFirstImpression({
  isActive,
  sceneStateClass,
  lang,
  onGoToScene,
}: SceneFirstImpressionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'fading' | 'entering'>('idle');
  const [bgReady, setBgReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [cycleSeed, setCycleSeed] = useState(0);
  const storyStageRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeIndexRef = useRef(0);
  const transitionTokenRef = useRef(0);
  const readySlidesRef = useRef<Record<number, boolean>>({});
  const waitersRef = useRef<Record<number, Array<() => void>>>({});
  const t = TRANSLATIONS[lang];

  const handleSlideReady = useCallback((idx: number) => {
    readySlidesRef.current[idx] = true;
    const listeners = waitersRef.current[idx];
    if (listeners && listeners.length > 0) {
      waitersRef.current[idx] = [];
      listeners.forEach((cb) => cb());
    }
  }, []);

  const triggerSlideTransition = useCallback((nextIdx: number) => {
    const normalized = (nextIdx + STORY_SLIDES.length) % STORY_SLIDES.length;
    if (normalized === activeIndexRef.current) return;

    if (timerRef.current) clearTimeout(timerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);

    transitionTokenRef.current += 1;
    const token = transitionTokenRef.current;

    setPhase('fading');

    const commitSlide = () => {
      if (token !== transitionTokenRef.current) return;
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      activeIndexRef.current = normalized;
      setActiveSlideIndex(normalized);
      setCycleSeed((n) => n + 1);
      setPhase('entering');
      requestAnimationFrame(() => {
        if (token !== transitionTokenRef.current) return;
        requestAnimationFrame(() => {
          if (token !== transitionTokenRef.current) return;
          void storyStageRef.current?.offsetHeight;
          setPhase('idle');
        });
      });
    };

    timerRef.current = setTimeout(() => {
      if (token !== transitionTokenRef.current) return;
      if (readySlidesRef.current[normalized]) {
        commitSlide();
      } else {
        if (!waitersRef.current[normalized]) {
          waitersRef.current[normalized] = [];
        }
        waitersRef.current[normalized].push(commitSlide);
        safetyTimerRef.current = setTimeout(commitSlide, 1200);
      }
    }, 460);
  }, []);

  const startAutoRotate = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    autoRef.current = setInterval(() => {
      triggerSlideTransition(activeIndexRef.current + 1);
    }, 6800);
  }, [triggerSlideTransition]);

  useEffect(() => {
    if (isActive && !isPaused) {
      startAutoRotate();
    } else if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [isActive, isPaused, startAutoRotate]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, []);

  const handleSelectSlide = (idx: number) => {
    triggerSlideTransition(idx);
    if (isActive && !isPaused) startAutoRotate();
  };

  const currentSlide = STORY_SLIDES[activeSlideIndex];
  const stageClass =
    phase === 'fading' ? 'is-fading' : phase === 'entering' ? 'is-entering' : '';

  return (
    <section
      id="scene-0"
      className={`scene-panel ${sceneStateClass} bg-deep-charcoal overflow-y-auto md:overflow-hidden`}
      aria-label="The First Impression"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            bgReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <ResilientImage
            src={SCENE01_BG_IMG}
            fallbackKey="heroBbq"
            alt="Marinated Korean BBQ beef grilling over glowing charcoal embers"
            priority
            className="scene-bg-media w-full h-full object-cover object-center opacity-45"
            onReady={() => setBgReady(true)}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-deep-charcoal via-deep-charcoal/85 to-deep-charcoal/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-transparent to-deep-charcoal/70" />
      </div>

      {/* Subtle Korean Dancheong & Heritage Line-Art Accents */}
      <svg
        className="hidden md:block absolute bottom-8 left-8 w-24 h-24 text-champagne-gold opacity-20 pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 2V80H20V98H98" stroke="currentColor" strokeWidth="1" />
        <path d="M12 2V70H30V88H98" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="20" cy="80" r="3" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      <svg
        className="hidden md:block absolute top-28 right-24 w-36 h-24 text-champagne-gold opacity-15 pointer-events-none"
        viewBox="0 0 160 100"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="80" cy="50" r="28" stroke="currentColor" strokeWidth="0.75" />
        <circle
          cx="80"
          cy="50"
          r="20"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="3 3"
        />
        <path d="M80 26L92 50L80 74L68 50Z" stroke="currentColor" strokeWidth="0.7" />
        <path
          d="M16 50H44M116 50H144"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="2 3"
        />
      </svg>

      <svg
        className="hidden md:block absolute bottom-8 right-24 w-24 h-24 text-champagne-gold opacity-15 pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M98 2V80H80V98H2" stroke="currentColor" strokeWidth="1" />
        <path d="M88 2V70H70V88H2" stroke="currentColor" strokeWidth="0.6" />
        <path d="M80 74L86 80L80 86L74 80Z" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      <div className="relative z-10 h-full max-w-5xl mx-auto px-gutter-lg md:px-page-margin pt-20 pb-4 md:pt-28 md:pb-gutter-xl flex flex-col justify-center">
        <div className="flex flex-col items-start gap-gutter-sm md:gap-gutter-md">
          <span className="reveal-item reveal-from-right reveal-d1 font-label text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade">
            {t['s1.eyebrow']}
          </span>

          <h1 className="reveal-item reveal-from-right reveal-d2 font-display text-[1.6rem] leading-tight sm:text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance i18n-fade max-w-3xl">
            {t['s1.heading']}
          </h1>

          <p className="reveal-item reveal-from-right reveal-d2 font-body text-label-sm sm:text-body-md text-on-surface-muted max-w-xl text-pretty i18n-fade">
            {t['s1.subtitle']}
          </p>

          {/* Middle: Borderless Hand-Drawn 2D Slide + Overlapping Text Below + 3 Centered SVG Icon Tabs */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setCycleSeed((n) => n + 1);
            }}
            className={`reveal-item reveal-from-right reveal-d3 w-full pt-gutter-xs flex flex-col items-start gap-gutter-sm md:gap-gutter-md ${
              isPaused ? 'story-is-paused' : ''
            }`}
          >
            <div
              id="story-slide-stage"
              ref={storyStageRef}
              className={`story-slide-stage ${stageClass} w-full max-w-xl flex flex-col items-start`}
            >
              <div className="relative w-full flex items-center justify-start">
                <div className="relative w-52 sm:w-[400px] aspect-[4/3] rounded-sm">
                  <div
                    aria-hidden="true"
                    className="slide-art-aura pointer-events-none absolute -inset-4 sm:-inset-6 rounded-full"
                  />
                  {STORY_SLIDES.map((slide, idx) => {
                    const isCurrent = idx === activeSlideIndex;
                    return (
                      <div
                        key={slide.id}
                        aria-hidden={!isCurrent}
                        className={`slide-art-layer ${isCurrent ? 'is-current' : ''}`}
                      >
                        <div className="slide-art-float w-full h-full">
                          <ResilientImage
                            src={slide.img}
                            fallbackKey={slide.fallbackKey}
                            alt={slide.title[lang]}
                            smoothLoad
                            priority
                            onReady={() => handleSlideReady(idx)}
                            className="w-full h-full object-contain rounded-sm"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative z-10 -mt-6 sm:-mt-12 w-full flex flex-col items-start justify-start gap-gutter-xs min-h-[84px] sm:min-h-[114px]">
                <span
                  aria-hidden="true"
                  className="slide-el slide-el-line h-px w-12 sm:w-16 bg-gradient-to-r from-champagne-gold/90 via-champagne-gold/45 to-transparent mb-0.5"
                />
                <h2 className="slide-el slide-el-title font-headline text-body-lg sm:text-headline-md text-champagne-gold leading-snug">
                  {currentSlide.title[lang]}
                </h2>
                <p className="slide-el slide-el-desc font-body text-label-sm sm:text-body-md text-on-surface/90 text-pretty leading-relaxed max-w-lg line-clamp-2 sm:line-clamp-none">
                  {currentSlide.desc[lang]}
                </p>
              </div>
            </div>

            <div
              id="story-tabs"
              className="flex flex-nowrap justify-between sm:justify-start w-full sm:w-auto items-end gap-gutter-md sm:gap-gutter-xl pt-gutter-xs overflow-x-auto no-scrollbar"
              role="tablist"
              aria-label="Heritage Story Chapters"
            >
              {STORY_SLIDES.map((s, idx) => {
                const selected = idx === activeSlideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectSlide(idx)}
                    className={`tab-btn shrink-0 group flex flex-col items-center text-center gap-gutter-xs py-gutter-xs transition-colors duration-500 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne-gold rounded-sm ${
                      selected
                        ? 'text-champagne-gold'
                        : 'text-on-surface-muted hover:text-champagne-gold'
                    }`}
                  >
                    <span
                      className={`font-headline text-label-sm sm:text-body-md leading-snug whitespace-nowrap transition-colors duration-500 ${
                        selected ? 'font-medium' : ''
                      }`}
                    >
                      {s.tab[lang]}
                    </span>
                    <div className="tab-icon-wrap">
                      <StoryTabIcon id={s.id} />
                    </div>
                    <div
                      aria-hidden="true"
                      className={`tab-progress-track transition-opacity duration-500 ${
                        selected && isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {selected && isActive && (
                        <span
                          key={`${activeSlideIndex}-${cycleSeed}`}
                          className="tab-progress-fill"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="reveal-item reveal-from-right reveal-d4 pt-gutter-xs md:pt-gutter-sm">
            <button
              type="button"
              onClick={() => onGoToScene(1)}
              className="luxury-submit-btn inline-flex items-center justify-center px-gutter-lg sm:px-gutter-xl py-2.5 sm:py-gutter-md bg-transparent text-champagne-gold border border-champagne-gold/80 font-label text-label-sm sm:text-label-lg uppercase tracking-widest rounded-sm cursor-pointer whitespace-nowrap"
            >
              <span className="i18n-fade">{t['s1.cta']}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
