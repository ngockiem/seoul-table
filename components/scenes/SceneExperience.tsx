'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import ResilientImage from '@/components/ResilientImage';
import { S5_ZONES, TRANSLATIONS, type Lang } from '@/lib/seoulTableData';

interface SceneExperienceProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
}

function getS5PolarOrbitStyle(p: number) {
  const absP = Math.abs(p);
  const deg = 180 - p * 35;
  const rad = (deg * Math.PI) / 180;
  const radius = 398;
  const x = radius * Math.cos(rad);
  const y = radius * Math.sin(rad);
  const scale =
    absP < 0.5 ? 1.12 - 0.3 * absP : Math.max(0.76, 0.84 - 0.08 * (absP - 1));
  const opacity = absP < 0.5 ? 1 : 0.72;
  const z = absP < 0.5 ? 30 : 20;
  return { x, y, scale, opacity, z };
}

export default function SceneExperience({
  isActive,
  sceneStateClass,
  lang,
}: SceneExperienceProps) {
  const [activeZoneIndex, setActiveZoneIndex] = useState(1);
  const [orbitPos, setOrbitPos] = useState(1);
  const [zoneAnimPhase, setZoneAnimPhase] = useState<'idle' | 'exiting' | 'hidden'>('idle');

  const orbitPosRef = useRef(1);
  const targetOrbitRef = useRef(1);
  const animIdRef = useRef<number | null>(null);
  const zoneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const t = TRANSLATIONS[lang];
  const activeZone = S5_ZONES[activeZoneIndex];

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

    const startPos = orbitPosRef.current;
    const distance = nextTargetPos - startPos;
    const duration = 700;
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

  useEffect(() => {
    if (isActive) {
      setOrbitPos(orbitPosRef.current);
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
      if (zoneTimerRef.current) clearTimeout(zoneTimerRef.current);
    };
  }, []);

  const handleSelectZone = (idx: number) => {
    const total = S5_ZONES.length;
    const curIdx = ((Math.round(targetOrbitRef.current) % total) + total) % total;
    if (idx !== curIdx) {
      let delta = idx - curIdx;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      animateOrbitTo(targetOrbitRef.current + delta);
    }

    if (idx === activeZoneIndex) return;
    if (zoneTimerRef.current) clearTimeout(zoneTimerRef.current);
    setZoneAnimPhase('exiting');
    zoneTimerRef.current = setTimeout(() => {
      setActiveZoneIndex(idx);
      setZoneAnimPhase('hidden');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setZoneAnimPhase('idle');
        });
      });
    }, 240);
  };

  const zonePhaseClass =
    zoneAnimPhase === 'exiting'
      ? 'zone-is-exiting'
      : zoneAnimPhase === 'hidden'
        ? 'zone-is-hidden'
        : '';

  return (
    <section
      id="scene-4"
      className={`scene-panel ${sceneStateClass} bg-deep-charcoal overflow-y-auto md:overflow-hidden flex flex-col justify-center gap-4 md:gap-0 pt-24 pb-4 md:pb-28`}
      aria-label="The Experience"
    >
      {/* DESKTOP RIGHT SEMICIRCLE ORBITAL RING & 3 LARGE 2D ZONE ORBS */}
      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[720px] h-[940px] pointer-events-none z-30">
        <svg
          id="s5-orbit-tracks"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[940px] text-champagne-gold opacity-30"
          viewBox="0 0 520 940"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="520"
            cy="470"
            r="398"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 7"
          />
          <circle cx="520" cy="470" r="145" stroke="currentColor" strokeWidth="0.7" />
        </svg>

        <div id="s5-orbit-stage" className="pointer-events-auto relative w-full h-full">
          {S5_ZONES.map((z, idx) => {
            const total = S5_ZONES.length;
            let p = (((idx - orbitPos) % total) + total) % total;
            if (p >= total / 2) p -= total;
            const { x, y, scale, opacity, z: zIdx } = getS5PolarOrbitStyle(p);
            const isSelected = Math.abs(p) < 0.5;

            return (
              <button
                key={z.id}
                type="button"
                onClick={() => handleSelectZone(idx)}
                aria-label={z.name[lang]}
                style={{
                  transform: `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(
                    2
                  )}px)) scale(${scale.toFixed(3)})`,
                  opacity,
                  zIndex: zIdx,
                }}
                className={`orbit-card ${isSelected ? 'is-selected' : ''} group focus:outline-none cursor-pointer`}
              >
                <div className="orbit-ring relative w-52 h-52 lg:w-56 lg:h-56 rounded-full p-2 bg-deep-charcoal overflow-hidden">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <ResilientImage
                      src={z.orb}
                      fallbackKey={z.fallbackKey}
                      alt={z.name[lang]}
                      priority={isActive}
                      className="w-full h-full object-cover scale-[1.15]"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PAGE TITLE */}
      <div className="reveal-item reveal-from-left reveal-d1 relative z-20 pointer-events-none w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin mt-0 md:mt-10 flex flex-col items-center text-center md:items-start md:text-left mb-0 md:mb-gutter-md">
        <span className="font-label text-[11px] sm:text-label-sm text-champagne-gold uppercase tracking-widest block mb-0.5 md:mb-gutter-xs i18n-fade">
          {t['s5.eyebrow']}
        </span>
        <h2 className="font-headline text-[1.05rem] sm:text-headline-md text-on-surface uppercase tracking-wide i18n-fade">
          {t['s5.heading']}
        </h2>
      </div>

      {/* MAIN SECTION: LEFT ROOM SHOWCASE */}
      <div className="relative w-full md:flex-1 flex items-center pointer-events-none">
        <div className="relative z-20 pointer-events-none w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 md:grid-cols-12 items-center">
          <div
            id="s5-zone-detail-section"
            className={`pointer-events-auto md:col-span-6 flex flex-col items-start gap-2.5 md:gap-gutter-md ${zonePhaseClass}`}
          >
            <div
              style={{ '--stagger': 0 } as React.CSSProperties}
              className="zone-stagger relative w-full h-[148px] sm:h-[210px] md:h-[220px] overflow-hidden rounded-sm"
            >
              <ResilientImage
                src={activeZone.photo}
                fallbackKey={activeZone.fallbackKey}
                alt={activeZone.name[lang]}
                priority={isActive}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/35 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="flex flex-col items-start gap-0.5 md:gap-gutter-xs w-full">
              <div
                style={{ '--stagger': 1 } as React.CSSProperties}
                className="zone-stagger flex items-center gap-gutter-sm md:gap-gutter-md"
              >
                <span
                  className="inline-flex items-center justify-center px-1.5 py-0.5 border border-champagne-gold/60 text-champagne-gold font-title text-[11px] sm:text-label-sm tracking-widest"
                  aria-hidden="true"
                >
                  공간
                </span>
                <span className="font-headline text-body-lg md:text-headline-md text-champagne-gold tracking-widest">
                  {activeZone.kr}
                </span>
              </div>
              <h3
                style={{ '--stagger': 2 } as React.CSSProperties}
                className="zone-stagger font-display text-[1.5rem] sm:text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-wide leading-tight"
              >
                {activeZone.name[lang]}
              </h3>
            </div>

            <p
              style={{ '--stagger': 3 } as React.CSSProperties}
              className="zone-stagger font-body text-label-sm md:text-body-md text-on-surface-muted leading-snug md:leading-relaxed text-pretty max-w-prose line-clamp-3 md:line-clamp-none"
            >
              {activeZone.desc[lang]}
            </p>

            <dl className="w-full grid grid-cols-3 gap-gutter-sm md:gap-gutter-lg pt-1 md:pt-gutter-xs">
              <div style={{ '--stagger': 4 } as React.CSSProperties} className="zone-stagger">
                <dt className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest">
                  {t['spec.seats']}
                </dt>
                <dd className="font-headline text-body-md md:text-headline-md text-on-surface mt-0.5 tabular-nums">
                  {activeZone.seats[lang]}
                </dd>
              </div>
              <div style={{ '--stagger': 5 } as React.CSSProperties} className="zone-stagger">
                <dt className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest">
                  {t['spec.tables']}
                </dt>
                <dd className="font-headline text-body-md md:text-headline-md text-on-surface mt-0.5 tabular-nums">
                  {activeZone.tables[lang]}
                </dd>
              </div>
              <div style={{ '--stagger': 6 } as React.CSSProperties} className="zone-stagger">
                <dt className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest">
                  {t['spec.highlight']}
                </dt>
                <dd className="font-headline text-body-md md:text-headline-md text-on-surface mt-0.5">
                  {activeZone.highlight[lang]}
                </dd>
              </div>
            </dl>
          </div>
          <div className="hidden md:block md:col-span-6" />
        </div>
      </div>

      {/* BOTTOM CENTERED DECORATIVE 2D MINHWA ZONE SELECTORS */}
      <div className="relative md:absolute md:bottom-[60px] md:left-0 md:right-0 z-30 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-3 md:pt-0 flex justify-center pointer-events-none">
        <div
          id="s5-zone-buttons-grid"
          className="pointer-events-auto flex flex-nowrap items-center justify-between md:justify-center w-full md:w-auto gap-2 md:gap-gutter-lg overflow-visible py-3"
        >
          {S5_ZONES.map((z, idx) => {
            const selected = idx === activeZoneIndex;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => handleSelectZone(idx)}
                aria-pressed={selected}
                className={`zone-card-btn group ${
                  selected ? 'is-active' : ''
                } flex items-center gap-1.5 md:gap-gutter-sm py-1 text-left shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne-gold cursor-pointer`}
              >
                <div className="relative w-9 h-9 md:w-14 md:h-14 shrink-0 flex items-center justify-center overflow-visible">
                  <span
                    aria-hidden="true"
                    className="zone-icon-aura absolute -inset-3 rounded-full opacity-0 pointer-events-none"
                  />
                  <ResilientImage
                    src={z.icon}
                    fallbackKey={z.fallbackKey}
                    alt={z.name[lang]}
                    priority={isActive}
                    className="zone-icon-img relative w-full h-full object-contain rounded-full"
                  />
                </div>
                <div className="min-w-0 flex flex-col">
                  <span
                    className={`font-headline text-[11px] sm:text-label-sm md:text-body-md ${
                      selected
                        ? 'text-champagne-gold'
                        : 'text-on-surface group-hover:text-champagne-gold'
                    } transition-colors leading-tight whitespace-nowrap flex items-center`}
                  >
                    {z.name[lang]}
                    {selected && (
                      <span
                        className="hidden sm:inline-block ml-1.5 md:ml-2 w-1.5 h-1.5 rotate-45 bg-champagne-gold"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="hidden md:block font-body text-label-sm text-on-surface-muted leading-tight whitespace-nowrap">
                    {z.summary[lang].split('·')[0].trim()}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
