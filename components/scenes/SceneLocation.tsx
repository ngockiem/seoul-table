'use client';

import { useState, useRef } from 'react';
import ResilientImage from '@/components/ResilientImage';
import {
  GOOGLE_MAPS_URL,
  S6_SLIDES,
  SCENE06_ACTION_ICONS,
  SCENE06_FACADE_IMG,
  SCENE06_MAP_IMG,
  TRANSLATIONS,
  type Lang,
} from '@/lib/seoulTableData';

interface SceneLocationProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
  onGoToScene: (idx: number) => void;
  onShowToast: (msg: string) => void;
}

export default function SceneLocation({
  isActive,
  sceneStateClass,
  lang,
  onGoToScene,
  onShowToast,
}: SceneLocationProps) {
  const [activeAction, setActiveAction] = useState<'book' | 'contact' | 'directions'>('book');
  const [copiedNotice, setCopiedNotice] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = TRANSLATIONS[lang];

  const handleContactClick = () => {
    setActiveAction('contact');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('(028) 0000 0000').catch(() => {});
    }
    setCopiedNotice(true);
    onShowToast(t['s6.copied']);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedNotice(false), 3200);
  };

  const marqueeItems = [...S6_SLIDES, ...S6_SLIDES];

  return (
    <section
      id="scene-5"
      className={`scene-panel ${sceneStateClass} bg-deep-charcoal overflow-y-auto md:overflow-hidden flex flex-col justify-center md:justify-start pt-24 pb-8 md:pb-36 gap-5 md:gap-0`}
      aria-label="Find Us in Saigon"
    >
      {/* SUBTLE BACKGROUND ORBITAL ARCH MOTIF */}
      <svg
        className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[960px] h-[960px] text-champagne-gold opacity-[0.07] z-0"
        viewBox="0 0 960 960"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="480"
          cy="480"
          r="440"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle cx="480" cy="480" r="310" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin md:pr-20 lg:pr-24">
        {/* CENTERED PAGE TITLE */}
        <div className="reveal-item reveal-from-top reveal-d1 mt-0 md:mt-10 mb-4 md:mb-10 flex flex-col items-center text-center">
          <span className="font-label text-[11px] sm:text-label-sm text-champagne-gold uppercase tracking-widest block mb-0.5 md:mb-gutter-xs i18n-fade">
            {t['s6.eyebrow']}
          </span>
          <h2 className="font-headline text-[1.05rem] sm:text-headline-md text-on-surface uppercase tracking-wide i18n-fade">
            {t['s6.heading']}
          </h2>
        </div>

        {/* 2-COLUMN ZERO-GAP SHOWCASE WITH ORNAMENTAL VERTICAL DIVIDER */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-sm bg-warm-black/30">
          <div
            className="hidden md:flex flex-col items-center justify-between absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none py-3"
            aria-hidden="true"
          >
            <svg className="w-3 h-3 text-champagne-gold shrink-0" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1L11 6L6 11L1 6Z"
                fill="#171310"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <span className="w-px flex-1 bg-gradient-to-b from-champagne-gold/30 via-champagne-gold/80 to-champagne-gold/30" />
            <div className="w-7 h-7 flex items-center justify-center bg-deep-charcoal border border-champagne-gold/70 rotate-45 my-1 shadow-sm">
              <div className="w-2.5 h-2.5 border border-champagne-gold/80" />
            </div>
            <span className="w-px flex-1 bg-gradient-to-b from-champagne-gold/30 via-champagne-gold/80 to-champagne-gold/30" />
            <svg className="w-3 h-3 text-champagne-gold shrink-0" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1L11 6L6 11L1 6Z"
                fill="#171310"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* LEFT COLUMN: SAIGON FACADE */}
          <div className="relative h-[165px] md:h-[310px] overflow-hidden bg-warm-black">
            <ResilientImage
              src={SCENE06_FACADE_IMG}
              fallbackKey="saigonFacade"
              alt="Mặt tiền nhà hàng SEOUL TABLE tại Khu đô thị Sala, TP. Hồ Chí Minh"
              priority={isActive}
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT COLUMN: CONTINUOUS VERTICAL MARQUEE SLIDE */}
          <div className="hidden md:block vertical-marquee-wrap relative h-[260px] md:h-[310px] overflow-hidden bg-deep-charcoal">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-deep-charcoal/80 to-transparent z-20" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-deep-charcoal/80 to-transparent z-20" />
            <div id="s6-vertical-slide-track" className="vertical-marquee-track">
              {marqueeItems.map((slide, idx) => (
                <figure
                  key={`${slide.caption.en}-${idx}`}
                  className="relative w-full h-[185px] shrink-0 overflow-hidden border-b border-outline-subtle/20"
                >
                  <ResilientImage
                    src={slide.src}
                    fallbackKey={slide.fallbackKey}
                    alt={slide.caption[lang]}
                    priority={isActive}
                    className="w-full h-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* ADDRESS INFO + SEAMLESS 2D MINHWA ROUTE MAP */}
        <div className="mt-5 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-1.5 md:gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
              <span
                className="inline-flex items-center justify-center px-1.5 py-0.5 border border-champagne-gold/60 text-champagne-gold font-title text-[11px] sm:text-label-sm tracking-widest"
                aria-hidden="true"
              >
                위치
              </span>
              <span className="font-headline text-body-lg md:text-headline-md text-champagne-gold tracking-widest">
                살라 · 호치민
              </span>
            </div>

            <div
              className="hidden md:flex items-center gap-gutter-sm w-full max-w-xs text-champagne-gold/50 my-0.5"
              aria-hidden="true"
            >
              <span className="h-px flex-1 bg-current" />
              <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="none">
                <path d="M6 1L11 6L6 11L1 6Z" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span className="h-px w-10 bg-current" />
            </div>

            <span className="font-label text-[11px] sm:text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade">
              {t['s6.infoLabel']}
            </span>
            <p className="font-body text-label-sm md:text-body-md text-on-surface leading-snug md:leading-relaxed text-balance">
              135 Nguyễn Cơ Thạch, KĐT Sala, An Lợi Đông, TP. Thủ Đức, TP. Hồ Chí Minh
            </p>
            <div className="flex flex-col gap-0.5 md:gap-1">
              <p className="font-body text-[11px] sm:text-label-sm text-on-surface-muted tabular-nums i18n-fade">
                {t['s6.hours']}
              </p>
              <p className="font-body text-[11px] sm:text-label-sm text-champagne-gold tabular-nums i18n-fade">
                {t['s6.phone']}
              </p>
              <p className="hidden md:block font-body text-label-sm text-on-surface-muted text-balance i18n-fade">
                {t['s6.parking']}
              </p>
            </div>
            {copiedNotice && (
              <div
                role="status"
                aria-live="polite"
                className="font-label text-label-sm text-champagne-gold tracking-wider uppercase"
              >
                {t['s6.copied']}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mở bản đồ chỉ đường trên Google Maps"
              className="group relative block w-full h-[125px] md:h-[195px] overflow-hidden rounded-sm bg-deep-charcoal"
            >
              <ResilientImage
                src={SCENE06_MAP_IMG}
                fallbackKey="saigonFacade"
                alt="Bản đồ minh họa 2D chỉ đường đến SEOUL TABLE tại 135 Nguyễn Cơ Thạch, KĐT Sala, TP. HCM"
                priority={isActive}
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(23,19,16,0.85)]" />
            </a>
          </div>
        </div>
      </div>

      {/* 3 BOTTOM ACTION BUTTONS */}
      <div className="relative md:absolute md:bottom-[60px] md:left-0 md:right-0 z-30 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-1 md:pt-0 flex justify-center pointer-events-none">
        <div className="pointer-events-auto flex flex-nowrap items-center justify-between md:justify-center w-full md:w-auto gap-2 md:gap-12 overflow-visible py-3">
          <button
            type="button"
            onClick={() => {
              setActiveAction('book');
              onGoToScene(6);
            }}
            className={`action-card-btn ${
              activeAction === 'book' ? 'is-active' : ''
            } group flex items-center gap-1.5 md:gap-gutter-sm py-1 text-left shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne-gold cursor-pointer`}
          >
            <div className="relative w-10 h-10 md:w-14 md:h-14 shrink-0 flex items-center justify-center overflow-visible">
              <span
                aria-hidden="true"
                className="action-icon-aura absolute -inset-3 rounded-full opacity-0 pointer-events-none"
              />
              <ResilientImage
                src={SCENE06_ACTION_ICONS.book}
                fallbackKey="hanwooGalbi"
                alt={t['s6.btnBook']}
                priority={isActive}
                className="action-icon-img relative w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="min-w-0 flex flex-col">
              <span
                className={`font-headline text-label-sm md:text-body-md ${
                  activeAction === 'book'
                    ? 'text-champagne-gold'
                    : 'text-on-surface group-hover:text-champagne-gold'
                } transition-colors leading-tight whitespace-nowrap flex items-center i18n-fade`}
              >
                {t['s6.btnBook']}
              </span>
              <span className="hidden md:block font-body text-label-sm text-on-surface-muted leading-tight whitespace-nowrap i18n-fade">
                {t['s6.btnBookSub']}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={handleContactClick}
            className={`action-card-btn ${
              activeAction === 'contact' ? 'is-active' : ''
            } group flex items-center gap-1.5 md:gap-gutter-sm py-1 text-left shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne-gold cursor-pointer`}
          >
            <div className="relative w-10 h-10 md:w-14 md:h-14 shrink-0 flex items-center justify-center overflow-visible">
              <span
                aria-hidden="true"
                className="action-icon-aura absolute -inset-3 rounded-full opacity-0 pointer-events-none"
              />
              <ResilientImage
                src={SCENE06_ACTION_ICONS.contact}
                fallbackKey="storyHeritage"
                alt={t['s6.btnContact']}
                priority={isActive}
                className="action-icon-img relative w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="min-w-0 flex flex-col">
              <span
                className={`font-headline text-label-sm md:text-body-md ${
                  activeAction === 'contact'
                    ? 'text-champagne-gold'
                    : 'text-on-surface group-hover:text-champagne-gold'
                } transition-colors leading-tight whitespace-nowrap flex items-center i18n-fade`}
              >
                {t['s6.btnContact']}
              </span>
              <span className="hidden md:block font-body text-label-sm text-on-surface-muted leading-tight whitespace-nowrap i18n-fade">
                {t['s6.btnContactSub']}
              </span>
            </div>
          </button>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setActiveAction('directions')}
            className={`action-card-btn ${
              activeAction === 'directions' ? 'is-active' : ''
            } group flex items-center gap-1.5 md:gap-gutter-sm py-1 text-left shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne-gold`}
          >
            <div className="relative w-10 h-10 md:w-14 md:h-14 shrink-0 flex items-center justify-center overflow-visible">
              <span
                aria-hidden="true"
                className="action-icon-aura absolute -inset-3 rounded-full opacity-0 pointer-events-none"
              />
              <ResilientImage
                src={SCENE06_ACTION_ICONS.directions}
                fallbackKey="saigonFacade"
                alt={t['s6.btnDir']}
                priority={isActive}
                className="action-icon-img relative w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="min-w-0 flex flex-col">
              <span
                className={`font-headline text-label-sm md:text-body-md ${
                  activeAction === 'directions'
                    ? 'text-champagne-gold'
                    : 'text-on-surface group-hover:text-champagne-gold'
                } transition-colors leading-tight whitespace-nowrap flex items-center i18n-fade`}
              >
                {t['s6.btnDir']}
              </span>
              <span className="hidden md:block font-body text-label-sm text-on-surface-muted leading-tight whitespace-nowrap i18n-fade">
                {t['s6.btnDirSub']}
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
