'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRANSLATIONS, type Lang } from '@/lib/seoulTableData';

interface MobileDrawerProps {
  open: boolean;
  currentScene: number;
  lang: Lang;
  onClose: () => void;
  onGoToScene: (idx: number) => void;
  onSetLang: (lang: Lang) => void;
  onOpenBooking: () => void;
}

const DRAWER_LINKS = [
  { num: '02', scene: 1, key: 'nav.story', kr: '브랜드 스토리' },
  { num: '04', scene: 3, key: 'nav.menu', kr: '시그니처 메뉴' },
  { num: '05', scene: 4, key: 'nav.experience', kr: '다이닝 공간' },
  { num: '06', scene: 5, key: 'nav.location', kr: '오시는 길' },
] as const;

export default function MobileDrawer({
  open,
  currentScene,
  lang,
  onClose,
  onGoToScene,
  onSetLang,
  onOpenBooking,
}: MobileDrawerProps) {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0F0C0A]/78 backdrop-blur-md"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-deep-charcoal text-on-surface border-l border-champagne-gold/30 p-gutter-lg sm:p-gutter-xl h-full max-w-[330px] w-[86vw] flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            {/* Subtle Dancheong Corner Motif */}
            <svg
              className="pointer-events-none absolute top-3 right-3 w-20 h-20 text-champagne-gold/15"
              viewBox="0 0 80 80"
              fill="none"
              aria-hidden="true"
            >
              <path d="M78 2V58H58V78H2" stroke="currentColor" strokeWidth="0.9" />
              <path d="M70 2V50H50V70H2" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="58" cy="58" r="2.5" stroke="currentColor" strokeWidth="0.8" />
            </svg>

            <div>
              <header className="relative flex items-center justify-between border-b border-champagne-gold/25 pb-gutter-md mb-gutter-lg">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="inline-flex items-center justify-center px-1.5 py-0.5 border border-champagne-gold/60 text-champagne-gold font-title text-[10px] tracking-widest"
                    aria-hidden="true"
                  >
                    서울
                  </span>
                  <div>
                    <h2
                      id="mobile-drawer-title"
                      className="font-headline text-body-lg text-champagne-gold uppercase tracking-widest leading-none"
                    >
                      SEOUL TABLE
                    </h2>
                    <span className="font-label text-[10px] text-on-surface-muted uppercase tracking-widest block mt-0.5">
                      Korean Dining · Sala
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-champagne-gold/40 text-champagne-gold hover:bg-champagne-gold hover:text-on-primary transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </header>

              <nav
                className="flex flex-col divide-y divide-outline-subtle/50 mb-gutter-lg"
                aria-label="Mobile Navigation"
              >
                {DRAWER_LINKS.map((item, idx) => {
                  const isActive = item.scene === currentScene;
                  return (
                    <motion.button
                      key={item.key}
                      type="button"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.05,
                        duration: 0.34,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => {
                        onGoToScene(item.scene);
                        onClose();
                      }}
                      className="group py-3.5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-label text-[11px] text-champagne-gold/75 tabular-nums tracking-widest">
                          {item.num}
                        </span>
                        <div>
                          <span className="font-headline text-headline-md text-on-surface group-hover:text-champagne-gold transition-colors block leading-tight i18n-fade">
                            {t[item.key]}
                          </span>
                          <span className="font-title text-[11px] text-champagne-gold/65 tracking-widest">
                            {item.kr}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`w-1.5 h-1.5 rotate-45 bg-champagne-gold transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      />
                    </motion.button>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-champagne-gold/20">
              {/* Segmented Language Bar */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] text-on-surface-muted uppercase tracking-widest">
                  Language
                </span>
                <div className="inline-flex items-center border border-outline-subtle rounded-sm overflow-hidden">
                  {(['vi', 'ko', 'en'] as const).map((code, i) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onSetLang(code)}
                      className={`px-3 py-1.5 font-label text-label-sm uppercase transition-colors cursor-pointer ${
                        i < 2 ? 'border-r border-outline-subtle' : ''
                      } ${
                        lang === code
                          ? 'text-champagne-gold'
                          : 'text-on-surface-muted hover:text-on-surface'
                      }`}
                    >
                      {code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  setTimeout(() => onOpenBooking(), 260);
                }}
                className="luxury-submit-btn w-full py-3 bg-transparent border border-champagne-gold text-champagne-gold font-label text-label-lg uppercase tracking-widest rounded-sm cursor-pointer"
              >
                <span className="i18n-fade">{t['nav.book']}</span>
              </button>

              <p className="font-body text-[11px] text-on-surface-muted text-center tabular-nums">
                135 Nguyễn Cơ Thạch, Sala · (028) 0000 0000
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
