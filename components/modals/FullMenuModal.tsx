'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ResilientImage from '@/components/ResilientImage';
import { MENU_CATEGORIES, type Lang } from '@/lib/seoulTableData';

interface FullMenuModalProps {
  open: boolean;
  initialCatIndex: number;
  lang: Lang;
  onClose: () => void;
}

export default function FullMenuModal({
  open,
  initialCatIndex,
  lang,
  onClose,
}: FullMenuModalProps) {
  const [modalCatIndex, setModalCatIndex] = useState(initialCatIndex);
  const [deckHeight, setDeckHeight] = useState<number>(560);
  const [isMobile, setIsMobile] = useState(false);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => {
      setModalCatIndex(initialCatIndex);
    });
    return () => cancelAnimationFrame(raf);
  }, [open, initialCatIndex]);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 640);
      const maxH = cardRefs.current.reduce(
        (acc, el) => (el ? Math.max(acc, el.offsetHeight) : acc),
        0
      );
      if (maxH > 0) setDeckHeight(maxH + 28);
    };

    if (open) {
      checkViewport();
      const raf = requestAnimationFrame(checkViewport);
      window.addEventListener('resize', checkViewport);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', checkViewport);
      };
    }
  }, [open, lang, modalCatIndex]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const total = MENU_CATEGORIES.length;
  const activeCat = MENU_CATEGORIES[modalCatIndex];
  const titleLabel =
    lang === 'ko'
      ? '전체 차림표'
      : lang === 'en'
        ? 'FULL MENU FOLIO'
        : 'THỰC ĐƠN TOÀN PHẦN';
  const countUnit =
    lang === 'ko'
      ? '가지 요리'
      : lang === 'en'
        ? 'SIGNATURE DISHES'
        : 'MÓN ĐẶC TRƯNG';
  const offsetX = isMobile ? 14 : 48;

  const stepCategory = (dir: number) => {
    setModalCatIndex((prev) => (prev + dir + total) % total);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-menu-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-deep-charcoal/85 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl flex flex-col items-center gap-gutter-md px-2 sm:px-6 py-4"
          >
            <header className="w-full max-w-2xl flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="inline-flex items-center justify-center px-2 py-0.5 border border-champagne-gold/60 text-champagne-gold font-title text-label-sm tracking-widest"
                  aria-hidden="true"
                >
                  차림표
                </span>
                <span
                  id="full-menu-modal-title"
                  className="font-label text-label-sm text-champagne-gold uppercase tracking-widest"
                >
                  {titleLabel} · {activeCat.label[lang]}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-champagne-gold/45 bg-surface-container/90 text-champagne-gold hover:bg-champagne-gold hover:text-on-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <div
              id="menu-deck-stage"
              style={{ height: `${deckHeight}px` }}
              className="relative w-full max-w-2xl"
            >
              {MENU_CATEGORIES.map((cat, idx) => {
                const rel = (idx - modalCatIndex + total) % total;
                const isFront = rel === 0;
                let transform = 'translate3d(0px, 26px, 0) scale(0.85)';
                let opacity = 0.28;
                let zIndex = 10;

                if (rel === 0) {
                  transform = 'translate3d(0px, 0px, 0) scale(1)';
                  opacity = 1;
                  zIndex = 30;
                } else if (rel === 1) {
                  transform = `translate3d(${offsetX}px, 14px, 0) scale(0.92)`;
                  opacity = 0.52;
                  zIndex = 20;
                } else if (rel === total - 1) {
                  transform = `translate3d(-${offsetX}px, 14px, 0) scale(0.92)`;
                  opacity = 0.52;
                  zIndex = 20;
                }

                return (
                  <article
                    key={cat.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    aria-hidden={!isFront}
                    onClick={() => {
                      if (!isFront) setModalCatIndex(idx);
                    }}
                    style={{ transform, opacity, zIndex }}
                    className={`menu-deck-card ${
                      isFront ? 'is-front' : ''
                    } absolute top-0 left-0 w-full bg-surface-container border border-champagne-gold/35 rounded-sm p-gutter-lg sm:p-gutter-xl`}
                  >
                    <div className="flex items-end justify-between gap-gutter-md border-b border-champagne-gold/25 pb-gutter-md mb-gutter-md">
                      <div>
                        <span className="font-label text-label-sm text-champagne-gold uppercase tracking-widest block">
                          {cat.kr}
                        </span>
                        <h3 className="font-headline text-headline-md text-on-surface uppercase tracking-wide mt-0.5">
                          {cat.label[lang]}
                        </h3>
                      </div>
                      <span className="font-label text-label-sm text-on-surface-muted uppercase tracking-widest tabular-nums">
                        0{cat.dishes.length} {countUnit}
                      </span>
                    </div>

                    <div className="flex flex-col divide-y divide-outline-subtle/70">
                      {cat.dishes.map((d) => (
                        <div
                          key={d.num}
                          className="py-3 flex items-center justify-between gap-gutter-md"
                        >
                          <div className="flex items-center gap-gutter-md min-w-0">
                            <ResilientImage
                              src={d.img}
                              fallbackKey={d.fallbackKey}
                              alt={d.title}
                              priority={open && isFront}
                              className="w-14 h-14 sm:w-16 sm:h-16 rounded-sm object-cover border border-champagne-gold/35 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-gutter-sm gap-y-0.5">
                                <span className="font-headline text-body-lg sm:text-headline-md text-on-surface tracking-wide">
                                  {d.num} · {d.title}
                                </span>
                                <span className="font-title text-label-sm text-champagne-gold">
                                  {d.kr}
                                </span>
                              </div>
                              <p className="font-body text-label-sm sm:text-body-md text-on-surface-muted mt-0.5 line-clamp-2">
                                {d.desc[lang]}
                              </p>
                            </div>
                          </div>
                          <span className="font-headline text-body-lg sm:text-headline-md text-champagne-gold tabular-nums shrink-0">
                            {d.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <nav
              aria-label="Menu Category Deck Controls"
              className="w-full max-w-2xl flex flex-nowrap items-center justify-between sm:justify-center gap-2 sm:gap-gutter-md pt-2"
            >
              <button
                type="button"
                onClick={() => stepCategory(-1)}
                aria-label="Previous menu category"
                className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline bg-surface-container/90 text-champagne-gold hover:border-champagne-gold hover:bg-champagne-gold hover:text-on-primary transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="flex-1 sm:flex-initial min-w-0 flex flex-nowrap items-center justify-start sm:justify-center gap-1.5 sm:gap-gutter-sm overflow-x-auto no-scrollbar">
                {MENU_CATEGORIES.map((cat, idx) => {
                  const active = idx === modalCatIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setModalCatIndex(idx)}
                      className={`px-2.5 sm:px-gutter-md py-1.5 rounded-sm border font-label text-[11px] sm:text-label-sm uppercase tracking-wider sm:tracking-widest whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'border-champagne-gold bg-champagne-gold text-on-primary'
                          : 'border-outline bg-surface-container/90 text-on-surface-muted hover:border-champagne-gold hover:text-champagne-gold'
                      }`}
                    >
                      {cat.label[lang]}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => stepCategory(1)}
                aria-label="Next menu category"
                className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline bg-surface-container/90 text-champagne-gold hover:border-champagne-gold hover:bg-champagne-gold hover:text-on-primary transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
