'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import ResilientImage from '@/components/ResilientImage';
import { MENU_CATEGORIES, TRANSLATIONS, type Lang } from '@/lib/seoulTableData';

interface SceneMenuProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
  onOpenFullMenu: (categoryIdx: number) => void;
}

type OrbitPhase = 'idle' | 'collapsing' | 'collapsed' | 'blooming';

// Persistent in-memory image cache so switching menu categories renders pre-decoded dishes with zero blank flashes
const MENU_IMG_PROMISE_CACHE = new Map<string, Promise<void>>();
const MENU_IMG_PINNED_REFS = new Set<HTMLImageElement>();

function preloadDishImage(src: string): Promise<void> {
  if (typeof window === 'undefined' || !src) return Promise.resolve();
  const existing = MENU_IMG_PROMISE_CACHE.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    const img = new window.Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    MENU_IMG_PINNED_REFS.add(img);

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(finish);
      } else {
        finish();
      }
    }
  });

  MENU_IMG_PROMISE_CACHE.set(src, promise);
  return promise;
}

function preloadCategoryImages(catIdx: number): Promise<void> {
  const category = MENU_CATEGORIES[catIdx];
  if (!category) return Promise.resolve();
  return Promise.all(category.dishes.map((dish) => preloadDishImage(dish.img))).then(() => undefined);
}

function preloadAllMenuImages(): void {
  MENU_CATEGORIES.forEach((_, idx) => {
    void preloadCategoryImages(idx);
  });
}

function getPolarOrbitStyle(p: number) {
  const absP = Math.abs(p);
  const signP = p < 0 ? -1 : 1;
  const deg = p * 28 + signP * Math.max(0, absP - 2) * 104;
  const rad = (deg * Math.PI) / 180;
  const radius = 450;
  const x = radius * Math.cos(rad);
  const y = radius * Math.sin(rad);

  let scale = 0.54;
  if (absP <= 1) {
    scale = 1.06 - 0.32 * absP;
  } else if (absP <= 2) {
    scale = 0.74 - 0.2 * (absP - 1);
  } else {
    scale = Math.max(0.4, 0.54 - 0.24 * (absP - 2));
  }

  let opacity = 0;
  if (absP <= 1) {
    opacity = 1 - 0.22 * absP;
  } else if (absP <= 2) {
    opacity = 0.78 - 0.36 * (absP - 1);
  } else if (absP < 2.38) {
    opacity = 0.42 * (1 - (absP - 2) / 0.38);
  }

  const z = absP < 0.5 ? 30 : absP < 1.5 ? 20 : 10;
  return { x, y, scale, opacity, z };
}

const CAT_SLOTS: Record<string, { x: number; y: number; scale: number; cls: string }> = {
  '0': { x: 36, y: 0, scale: 1, cls: 'border-l-2 border-champagne-gold pl-gutter-md py-1' },
  '-1': { x: 26, y: -92, scale: 0.92, cls: 'text-on-surface/75 hover:text-champagne-gold' },
  '1': { x: 26, y: 92, scale: 0.92, cls: 'text-on-surface/75 hover:text-champagne-gold' },
  '2': { x: 14, y: 158, scale: 0.78, cls: 'text-on-surface/55 hover:text-champagne-gold' },
};

export default function SceneMenu({
  isActive,
  sceneStateClass,
  lang,
  onOpenFullMenu,
}: SceneMenuProps) {
  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [activeDishIndex, setActiveDishIndex] = useState(0);
  const [orbitPos, setOrbitPos] = useState(0);
  const [orbitPhase, setOrbitPhase] = useState<OrbitPhase>('collapsed');
  const [dishAnimPhase, setDishAnimPhase] = useState<'idle' | 'exiting' | 'hidden' | 'no-trans'>('hidden');

  const orbitStageRef = useRef<HTMLDivElement | null>(null);
  const orbitPosRef = useRef(0);
  const targetOrbitRef = useRef(0);
  const orbitPhaseRef = useRef<OrbitPhase>('collapsed');
  const animIdRef = useRef<number | null>(null);
  const catTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bloomTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raf1Ref = useRef<number | null>(null);
  const raf2Ref = useRef<number | null>(null);
  const catSwitchSeqRef = useRef(0);

  useEffect(() => {
    orbitPhaseRef.current = orbitPhase;
  }, [orbitPhase]);

  const t = TRANSLATIONS[lang];
  const activeCategory = MENU_CATEGORIES[activeCatIndex];
  const dishes = activeCategory.dishes;
  const activeDish = dishes[activeDishIndex];

  const clearScheduledTransitions = useCallback(() => {
    if (catTimerRef.current) {
      clearTimeout(catTimerRef.current);
      catTimerRef.current = null;
    }
    if (bloomTimerRef.current) {
      clearTimeout(bloomTimerRef.current);
      bloomTimerRef.current = null;
    }
    if (exitResetTimerRef.current) {
      clearTimeout(exitResetTimerRef.current);
      exitResetTimerRef.current = null;
    }
    if (raf1Ref.current) {
      cancelAnimationFrame(raf1Ref.current);
      raf1Ref.current = null;
    }
    if (raf2Ref.current) {
      cancelAnimationFrame(raf2Ref.current);
      raf2Ref.current = null;
    }
  }, []);

  // Background idle pre-warming of all 20 menu dish images across categories
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const idleTimer = setTimeout(() => {
      preloadAllMenuImages();
    }, 900);
    return () => clearTimeout(idleTimer);
  }, []);

  // Immediate preloading whenever Scene 04 becomes active
  useEffect(() => {
    if (isActive) {
      preloadAllMenuImages();
    }
  }, [isActive]);

  const animateOrbitTo = useCallback((nextTargetPos: number) => {
    targetOrbitRef.current = nextTargetPos;
    if (animIdRef.current) cancelAnimationFrame(animIdRef.current);

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      orbitPosRef.current = nextTargetPos;
      setOrbitPos(nextTargetPos);
      return;
    }

    setOrbitPhase('idle');
    const startPos = orbitPosRef.current;
    const distance = nextTargetPos - startPos;
    const duration = 720;
    let startTime: number | null = null;

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startPos + distance * eased;
      orbitPosRef.current = current;
      setOrbitPos(current);

      if (progress < 1) {
        animIdRef.current = requestAnimationFrame(step);
      } else {
        orbitPosRef.current = nextTargetPos;
        setOrbitPos(nextTargetPos);
        animIdRef.current = null;
      }
    };

    animIdRef.current = requestAnimationFrame(step);
  }, []);

  // Re-bloom out from the semicircle center when entering Scene 04, and tuck cleanly when leaving
  useEffect(() => {
    if (!isActive) {
      if (exitResetTimerRef.current) clearTimeout(exitResetTimerRef.current);
      exitResetTimerRef.current = setTimeout(() => {
        setOrbitPhase('collapsed');
        setDishAnimPhase('hidden');
      }, 650);
      return () => {
        if (exitResetTimerRef.current) {
          clearTimeout(exitResetTimerRef.current);
          exitResetTimerRef.current = null;
        }
      };
    }

    if (exitResetTimerRef.current) {
      clearTimeout(exitResetTimerRef.current);
      exitResetTimerRef.current = null;
    }
    if (animIdRef.current) {
      cancelAnimationFrame(animIdRef.current);
      animIdRef.current = null;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    raf1Ref.current = requestAnimationFrame(() => {
      orbitPosRef.current = activeDishIndex;
      targetOrbitRef.current = activeDishIndex;
      setOrbitPos(activeDishIndex);

      if (prefersReduced) {
        setOrbitPhase('idle');
        setDishAnimPhase('idle');
        return;
      }

      if (orbitPhaseRef.current !== 'collapsed') {
        setOrbitPhase('collapsed');
        setDishAnimPhase('hidden');
      }

      raf2Ref.current = requestAnimationFrame(() => {
        void orbitStageRef.current?.offsetHeight;
        setOrbitPhase('blooming');
        setDishAnimPhase('idle');
        bloomTimerRef.current = setTimeout(() => {
          setOrbitPhase('idle');
        }, 820);
      });
    });

    return () => {
      if (raf1Ref.current) cancelAnimationFrame(raf1Ref.current);
      if (raf2Ref.current) cancelAnimationFrame(raf2Ref.current);
      if (bloomTimerRef.current) clearTimeout(bloomTimerRef.current);
    };
  }, [isActive]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
      if (dishTimerRef.current) clearTimeout(dishTimerRef.current);
      clearScheduledTransitions();
    };
  }, [clearScheduledTransitions]);

  const triggerDishSwap = (nextDishIdx: number) => {
    if (dishTimerRef.current) clearTimeout(dishTimerRef.current);
    setDishAnimPhase('exiting');
    dishTimerRef.current = setTimeout(() => {
      setActiveDishIndex(nextDishIdx);
      setDishAnimPhase('hidden');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDishAnimPhase('idle');
        });
      });
    }, 260);
  };

  const handleSelectCategory = (catIdx: number) => {
    if (catIdx === activeCatIndex) return;
    const switchSeq = ++catSwitchSeqRef.current;

    clearScheduledTransitions();
    if (dishTimerRef.current) {
      clearTimeout(dishTimerRef.current);
      dishTimerRef.current = null;
    }
    if (animIdRef.current) {
      cancelAnimationFrame(animIdRef.current);
      animIdRef.current = null;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      void preloadCategoryImages(catIdx).then(() => {
        if (switchSeq !== catSwitchSeqRef.current) return;
        setActiveCatIndex(catIdx);
        setActiveDishIndex(0);
        orbitPosRef.current = 0;
        targetOrbitRef.current = 0;
        setOrbitPos(0);
        setOrbitPhase('idle');
        setDishAnimPhase('idle');
      });
      return;
    }

    // 1. Collapse current orbit dishes & concentric SVG tracks toward semicircle center
    setDishAnimPhase('exiting');
    setOrbitPhase('collapsing');

    // Wait both for the 390ms inward collapse AND for target category dish images to be decoded (capped at 450ms)
    const collapseDone = new Promise<void>((resolve) => {
      catTimerRef.current = setTimeout(resolve, 390);
    });
    const imagesReady = Promise.race([
      preloadCategoryImages(catIdx),
      new Promise<void>((resolve) => setTimeout(resolve, 450)),
    ]);

    void Promise.all([collapseDone, imagesReady]).then(() => {
      if (switchSeq !== catSwitchSeqRef.current) return;

      // 2. Mount new category dishes already collapsed at the center (zero transition)
      setActiveCatIndex(catIdx);
      setActiveDishIndex(0);
      orbitPosRef.current = 0;
      targetOrbitRef.current = 0;
      setOrbitPos(0);
      setOrbitPhase('collapsed');
      setDishAnimPhase('hidden');

      // 3. After browser commits collapsed DOM frame, flush layout and bloom outward smoothly
      raf1Ref.current = requestAnimationFrame(() => {
        if (switchSeq !== catSwitchSeqRef.current) return;
        raf2Ref.current = requestAnimationFrame(() => {
          if (switchSeq !== catSwitchSeqRef.current) return;
          void orbitStageRef.current?.offsetHeight;
          setOrbitPhase('blooming');
          setDishAnimPhase('idle');

          bloomTimerRef.current = setTimeout(() => {
            if (switchSeq !== catSwitchSeqRef.current) return;
            setOrbitPhase('idle');
          }, 820);
        });
      });
    });
  };

  const handleOrbitCardClick = (idx: number) => {
    const total = dishes.length;
    const curIdx = ((Math.round(targetOrbitRef.current) % total) + total) % total;
    if (idx === curIdx) return;
    let delta = idx - curIdx;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    animateOrbitTo(targetOrbitRef.current + delta);
    triggerDishSwap(idx);
  };

  const handleRotateMenu = (dir: number) => {
    const total = dishes.length;
    const nextTarget = targetOrbitRef.current + dir;
    const nextDishIdx = ((nextTarget % total) + total) % total;
    animateOrbitTo(nextTarget);
    triggerDishSwap(nextDishIdx);
  };

  const dishPhaseClass =
    dishAnimPhase === 'exiting'
      ? 'dish-is-exiting'
      : dishAnimPhase === 'hidden'
        ? 'dish-is-hidden'
        : dishAnimPhase === 'no-trans'
          ? 'dish-no-transition'
          : '';

  const isCollapsedToCenter = orbitPhase === 'collapsing' || orbitPhase === 'collapsed';
  const sectionOrbitClass =
    orbitPhase === 'collapsing'
      ? 'is-collapsing'
      : orbitPhase === 'collapsed'
        ? 'is-orbit-collapsed'
        : '';

  return (
    <section
      id="scene-3"
      className={`scene-panel ${sceneStateClass} ${sectionOrbitClass} bg-deep-charcoal flex flex-col justify-center gap-4 md:gap-0 pt-24 pb-4 md:pb-gutter-xl overflow-hidden`}
      aria-label="Our Signature Menu"
    >
      {/* DESKTOP LEFT SEMICIRCLE ORBITAL RING & CATEGORY HUB */}
      <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[720px] h-[940px] pointer-events-none z-30">
        <svg
          id="s4-orbit-tracks"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[520px] h-[940px] text-champagne-gold opacity-30"
          viewBox="0 0 520 940"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="0"
            cy="470"
            r="450"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 7"
          />
          <circle cx="0" cy="470" r="270" stroke="currentColor" strokeWidth="0.7" />
        </svg>

        {/* Inside the Inner Circle: 4-Category Circular Arc Dial */}
        <div
          id="category-hub"
          className="pointer-events-auto absolute left-0 top-1/2 -translate-y-1/2 z-30 w-[260px] h-[380px]"
        >
          {MENU_CATEGORIES.map((cat, idx) => {
            const total = MENU_CATEGORIES.length;
            let rel = (idx - activeCatIndex) % total;
            if (rel > 2) rel -= total;
            if (rel < -1) rel += total;
            const slot = CAT_SLOTS[String(rel)] || CAT_SLOTS['0'];
            const isCurrent = rel === 0;

            if (isCurrent) {
              return (
                <div
                  key={cat.id}
                  style={{
                    left: `${slot.x}px`,
                    top: `calc(50% + ${slot.y}px)`,
                    transform: 'translateY(-50%)',
                  }}
                  className={`absolute transition-all duration-500 ${slot.cls}`}
                >
                  <h3 className="font-headline text-headline-md text-champagne-gold uppercase leading-none whitespace-nowrap">
                    {cat.label[lang]}
                  </h3>
                  <span className="font-label text-label-sm text-on-surface/80 tracking-widest block mt-1">
                    {cat.kr}
                  </span>
                </div>
              );
            }

            return (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={() => void preloadCategoryImages(idx)}
                onFocus={() => void preloadCategoryImages(idx)}
                onClick={() => handleSelectCategory(idx)}
                style={{
                  left: `${slot.x}px`,
                  top: `calc(50% + ${slot.y}px)`,
                  transform: `translateY(-50%) scale(${slot.scale})`,
                  transformOrigin: 'left center',
                }}
                className={`absolute text-left font-label text-label-sm uppercase tracking-widest whitespace-nowrap px-4 py-3 -ml-4 rounded-sm transition-all duration-500 cursor-pointer ${slot.cls}`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* 5 Dishes Rotating Along the Outer Semicircle Arc */}
        <div
          id="orbit-stage"
          ref={orbitStageRef}
          className={`pointer-events-auto relative w-full h-full ${
            orbitPhase === 'blooming' ? 'is-orbit-blooming' : ''
          }`}
        >
          {dishes.map((dish, idx) => {
            const total = dishes.length;
            let p = (((idx - orbitPos) % total) + total) % total;
            if (p >= total / 2) p -= total;
            const { x, y, scale, opacity, z } = getPolarOrbitStyle(p);
            const selected = Math.abs(p) < 0.5;
            const orbitOrder = Math.min(2, Math.round(Math.abs(p)));

            return (
              <button
                key={`${activeCategory.id}-${dish.num}`}
                type="button"
                onClick={() => handleOrbitCardClick(idx)}
                aria-label={`${dish.title} - ${dish.kr}`}
                style={
                  {
                    '--orbit-order': orbitOrder,
                    transform: isCollapsedToCenter
                      ? 'translate(-50%, -50%) scale(0.14)'
                      : `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(
                          2
                        )}px)) scale(${scale.toFixed(3)})`,
                    opacity: isCollapsedToCenter ? 0 : opacity,
                    zIndex: z,
                    pointerEvents:
                      opacity > 0.08 && !isCollapsedToCenter ? 'auto' : 'none',
                  } as React.CSSProperties
                }
                className={`orbit-card ${selected ? 'is-selected' : ''} group focus:outline-none cursor-pointer`}
              >
                <div className="orbit-ring relative w-44 h-44 rounded-full p-1.5 bg-warm-black overflow-hidden">
                  <ResilientImage
                    src={dish.img}
                    fallbackKey={dish.fallbackKey}
                    alt={dish.title}
                    priority={true}
                    className="w-full h-full object-cover rounded-full bg-surface-container"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PAGE TITLE ABOVE MAIN SECTION */}
      <div className="relative z-20 pointer-events-none w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin md:pr-20 lg:pr-24 mt-0 md:mt-10 flex flex-col items-center text-center md:items-end md:text-right mb-0 md:mb-gutter-lg">
        <span className="reveal-item reveal-from-right reveal-d1 font-label text-[11px] sm:text-label-sm text-champagne-gold uppercase tracking-widest block mb-0.5 md:mb-gutter-xs i18n-fade">
          {t['s4.eyebrow']}
        </span>
        <h2 className="reveal-item reveal-from-right reveal-d2 font-headline text-[1.05rem] sm:text-headline-md text-on-surface uppercase tracking-wide i18n-fade">
          {t['s4.heading']}
        </h2>
      </div>

      {/* MAIN SECTION: RIGHT KOREAN EDITORIAL DISH SHOWCASE */}
      <div className="relative w-full md:flex-1 flex items-center pointer-events-none">
        <div className="relative z-20 pointer-events-none w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="hidden md:block md:col-span-6 pointer-events-none" />

          <div className="pointer-events-auto md:col-span-6 md:pr-20 lg:pr-24 flex flex-col items-start gap-3 md:gap-gutter-lg">
            {/* Mobile Category Tabs + Focus Dish */}
            <div className="md:hidden w-full flex flex-col items-center gap-3">
              <div className="w-full flex flex-nowrap justify-between sm:justify-center gap-1.5 overflow-x-auto no-scrollbar">
                {MENU_CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => void preloadCategoryImages(idx)}
                    onFocus={() => void preloadCategoryImages(idx)}
                    onClick={() => handleSelectCategory(idx)}
                    className={`px-2 py-1 rounded-sm border font-label text-[10px] sm:text-label-sm uppercase tracking-normal sm:tracking-widest whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      idx === activeCatIndex
                        ? 'border-champagne-gold text-champagne-gold bg-surface-container'
                        : 'border-outline-subtle text-on-surface-muted'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                ))}
              </div>
              <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full border border-champagne-gold/70 bg-warm-black p-1.5 sm:p-2 overflow-hidden">
                <ResilientImage
                  src={activeDish.img}
                  fallbackKey={activeDish.fallbackKey}
                  alt={activeDish.title}
                  priority={true}
                  className="w-full h-full object-cover rounded-full bg-surface-container"
                />
              </div>
            </div>

            {/* Borderless Korean Luxury Editorial Dish Showcase */}
            <div
              id="active-dish-info"
              className={`w-full min-h-0 md:h-[268px] flex flex-col items-start gap-2 md:gap-gutter-md ${dishPhaseClass}`}
            >
              {/* Top Hairline Meta + Price */}
              <div
                style={{ '--stagger': 0 } as React.CSSProperties}
                className="dish-stagger flex items-baseline justify-between w-full gap-gutter-md border-b border-outline-subtle pb-1.5 md:pb-gutter-sm"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm text-champagne-gold tabular-nums tracking-widest">
                    {activeDish.num} / 0{dishes.length}
                  </span>
                  <span className="text-champagne-gold/50" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-widest">
                    {activeCategory.label[lang]}
                  </span>
                </div>
                <span className="font-headline text-body-lg md:text-headline-md text-champagne-gold tabular-nums">
                  {activeDish.price}
                </span>
              </div>

              {/* Korean Seal Stamp + Hangul Title + Compact Display Name */}
              <div className="flex flex-col items-start gap-0.5 md:gap-gutter-xs pt-0.5 md:pt-gutter-xs w-full">
                <div
                  style={{ '--stagger': 1 } as React.CSSProperties}
                  className="dish-stagger flex items-center gap-gutter-sm md:gap-gutter-md"
                >
                  <span
                    className="inline-flex items-center justify-center px-1.5 py-0.5 border border-champagne-gold/60 text-champagne-gold font-title text-[11px] sm:text-label-sm tracking-widest"
                    aria-hidden="true"
                  >
                    진미
                  </span>
                  <span className="font-headline text-body-lg md:text-headline-md text-champagne-gold tracking-widest">
                    {activeDish.kr}
                  </span>
                </div>
                <h3
                  style={{ '--stagger': 2 } as React.CSSProperties}
                  className="dish-stagger font-display text-[1.5rem] sm:text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-wide leading-tight"
                >
                  {activeDish.title}
                </h3>
              </div>

              {/* Hanok Lattice Hairline Ornament */}
              <div
                style={{ '--stagger': 3 } as React.CSSProperties}
                className="dish-stagger flex items-center gap-gutter-sm w-full max-w-xs text-champagne-gold/50"
                aria-hidden="true"
              >
                <span className="h-px flex-1 bg-current" />
                <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1L11 6L6 11L1 6Z" stroke="currentColor" strokeWidth="1" />
                </svg>
                <span className="h-px w-12 bg-current" />
              </div>

              <p
                style={{ '--stagger': 4 } as React.CSSProperties}
                className="dish-stagger font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose leading-snug md:leading-relaxed text-balance line-clamp-2 md:line-clamp-none"
              >
                {activeDish.desc[lang]}
              </p>
            </div>

            {/* Controls: Prev / Next + View Full Menu */}
            <div className="w-full pt-2.5 md:pt-gutter-md border-t border-outline-subtle flex flex-nowrap items-center justify-between gap-gutter-sm md:gap-gutter-md">
              <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
                <button
                  type="button"
                  onClick={() => handleRotateMenu(-1)}
                  aria-label="Previous dish"
                  className="luxury-submit-btn inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-outline text-champagne-gold bg-surface-container cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRotateMenu(1)}
                  aria-label="Next dish"
                  className="luxury-submit-btn inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-outline text-champagne-gold bg-surface-container cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenFullMenu(activeCatIndex)}
                className="luxury-submit-btn px-gutter-md md:px-gutter-lg py-2.5 md:py-gutter-md border border-champagne-gold/70 text-champagne-gold font-label text-[11px] sm:text-label-sm uppercase tracking-widest rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span className="i18n-fade">{t['s4.viewAll']}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
