'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import ResilientImage from '@/components/ResilientImage';
import {
  SCENE02_POSTER_IMG,
  SCENE02_VIDEO_SRC,
  TRANSLATIONS,
  type Lang,
} from '@/lib/seoulTableData';

interface SceneStoryProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
}

const isAnimatedImageSrc = (src: string) =>
  /\.(webp|gif|apng|avif)(\?.*)?$/i.test(src);

const subscribeReducedMotion = (callback: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
};

const getReducedMotionSnapshot = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const getReducedMotionServerSnapshot = () => false;

const TIMELINE_STEPS = [
  {
    stepClass: 'reveal-step-1 md:ml-1',
    dotClass: 'bg-dark-burgundy -left-10 sm:-left-16',
    metaKey: 's2.step1.meta',
    titleKey: 's2.step1.title',
    descKey: 's2.step1.desc',
  },
  {
    stepClass: 'reveal-step-2 md:ml-6',
    dotClass: 'bg-warm-black -left-10 sm:-left-16 md:-left-[88px]',
    metaKey: 's2.step2.meta',
    titleKey: 's2.step2.title',
    descKey: 's2.step2.desc',
  },
  {
    stepClass: 'reveal-step-3 md:ml-1',
    dotClass: 'bg-dark-burgundy -left-10 sm:-left-16',
    metaKey: 's2.step3.meta',
    titleKey: 's2.step3.title',
    descKey: 's2.step3.desc',
  },
  {
    stepClass: 'reveal-step-4 md:ml-6',
    dotClass: 'bg-warm-black -left-10 sm:-left-16 md:-left-[88px]',
    metaKey: 's2.step4.meta',
    titleKey: 's2.step4.title',
    descKey: 's2.step4.desc',
  },
] as const;

export default function SceneStory({ isActive, sceneStateClass, lang }: SceneStoryProps) {
  const t = TRANSLATIONS[lang];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const animatedImgRef = useRef<HTMLImageElement | null>(null);
  const storyPreloadRef = useRef<HTMLImageElement | null>(null);
  const [mediaReady, setMediaReady] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const isAnimatedWebp = isAnimatedImageSrc(SCENE02_VIDEO_SRC);

  useEffect(() => {
    if (isAnimatedWebp) return;
    const video = videoRef.current;
    if (!video || mediaFailed) return;

    if (isActive && !prefersReducedMotion) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isActive, isAnimatedWebp, mediaFailed, prefersReducedMotion]);

  useEffect(() => {
    if (!isAnimatedWebp || prefersReducedMotion || typeof window === 'undefined') return;
    const timer = setTimeout(() => {
      const preload = new window.Image();
      preload.decoding = 'async';
      preload.referrerPolicy = 'no-referrer';
      preload.src = SCENE02_VIDEO_SRC;
      storyPreloadRef.current = preload;
    }, 1100);
    return () => clearTimeout(timer);
  }, [isAnimatedWebp, prefersReducedMotion]);

  useEffect(() => {
    if (!isAnimatedWebp || !isActive || prefersReducedMotion || mediaFailed) return;
    const imgEl = animatedImgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      const raf = requestAnimationFrame(() => setMediaReady(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [isAnimatedWebp, isActive, prefersReducedMotion, mediaFailed]);

  return (
    <section
      id="scene-1"
      className={`scene-panel ${sceneStateClass} bg-surface-ivory text-on-surface-ivory overflow-y-auto md:overflow-hidden`}
      aria-label="The Art of Korean Cuisine"
    >
      {/* Right-Anchored Feathered Visual / Looping Background Motion & Soft Ivory Poster Fallback */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-y-0 right-0 w-full md:w-[62%] video-feather-mask">
          <ResilientImage
            src={SCENE02_POSTER_IMG}
            fallbackKey="storyHeritage"
            alt="Chef Park heritage Korean kitchen and Onggi fermentation craft"
            priority={isActive}
            className="w-full h-full object-cover object-right"
          />
          {!mediaFailed && !prefersReducedMotion && isAnimatedWebp && isActive && (
            // Animated WebP loops natively via <img> (HTML <video> cannot decode image/webp)
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={animatedImgRef}
              src={SCENE02_VIDEO_SRC}
              alt=""
              aria-hidden="true"
              decoding="async"
              loading="eager"
              fetchPriority="high"
              onLoad={() => setMediaReady(true)}
              onError={() => setMediaFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-700 ease-out ${
                mediaReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          {!mediaFailed && !isAnimatedWebp && (
            <video
              ref={videoRef}
              src={SCENE02_VIDEO_SRC}
              poster={SCENE02_POSTER_IMG}
              autoPlay
              loop
              muted
              playsInline
              preload={isActive ? 'auto' : 'none'}
              onLoadedData={() => setMediaReady(true)}
              onError={() => setMediaFailed(true)}
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-700 ease-out ${
                mediaReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>
        <div className="absolute inset-0 bg-surface-ivory/85 md:bg-transparent" />
        <div className="hidden md:block absolute inset-y-0 left-0 w-[60%] bg-gradient-to-r from-surface-ivory via-surface-ivory/95 to-transparent" />
      </div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-20 pb-4 md:pt-28 md:pb-gutter-xl flex flex-col justify-center">
        <div className="max-w-3xl flex flex-col items-start">
          <span className="reveal-item reveal-from-right reveal-d1 font-label text-label-sm text-dark-burgundy uppercase tracking-widest i18n-fade">
            {t['s2.eyebrow']}
          </span>
          <h2 className="reveal-item reveal-from-right reveal-d2 font-display text-[1.55rem] leading-tight sm:text-headline-lg-mobile md:text-headline-lg text-on-surface-ivory uppercase text-balance mt-gutter-xs i18n-fade">
            {t['s2.heading']}
          </h2>

          {/* Single Continuous Sumi-e Ink-Brush Stroke + 4 Sequential Steps */}
          <div className="relative w-full max-w-xl mt-5 md:mt-gutter-lg pl-10 sm:pl-16">
            <svg
              aria-hidden="true"
              viewBox="0 0 110 640"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 h-full overflow-visible"
            >
              <defs>
                <linearGradient id="sumiInkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1714" stopOpacity="0.92" />
                  <stop offset="50%" stopColor="#2D221D" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#1E1714" stopOpacity="0.65" />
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
                  fill="url(#sumiInkGrad)"
                />
                <path
                  d="M 32 10 C 56 52, 66 98, 42 146 C 20 192, 14 238, 34 284 C 58 336, 66 388, 38 446 C 16 492, 14 542, 36 590"
                  fill="none"
                  stroke="#F1E8D8"
                  strokeOpacity="0.32"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <path
                  d="M 32 0 C 58 46, 70 96, 44 147 C 20 194, 14 238, 36 284 C 62 336, 70 389, 41 448 C 18 494, 15 544, 38 592 C 44 610, 44 625, 38 640"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.45"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="silk-stream-infinity"
                />
              </g>
            </svg>

            <ol className="flex flex-col gap-5 sm:gap-6 md:gap-gutter-lg pb-gutter-xs md:pb-gutter-sm">
              {TIMELINE_STEPS.map((step) => (
                <li
                  key={step.metaKey}
                  className={`reveal-item reveal-from-line ${step.stepClass} relative`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute ${step.dotClass} top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-surface-ivory`}
                  />
                  <div className="flex flex-col gap-0.5 md:gap-gutter-xs max-w-sm">
                    <span className="font-label text-[11px] sm:text-label-sm text-dark-burgundy uppercase tracking-widest i18n-fade">
                      {t[step.metaKey]}
                    </span>
                    <h3 className="font-headline text-body-lg md:text-headline-md text-on-surface-ivory leading-snug i18n-fade">
                      {t[step.titleKey]}
                    </h3>
                    <p className="font-body text-label-sm md:text-body-md text-warm-black/85 text-pretty leading-snug md:leading-relaxed i18n-fade">
                      {t[step.descKey]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
