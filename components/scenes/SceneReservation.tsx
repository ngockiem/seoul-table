'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import ResilientImage from '@/components/ResilientImage';
import {
  EditorialDatepicker,
  EditorialSelect,
  formatIsoDate,
} from '@/components/BookingFormControls';
import {
  S7_SELECT_OPTIONS,
  SCENE07_BG_IMG,
  TRANSLATIONS,
  type Lang,
  type ReservationRecord,
} from '@/lib/seoulTableData';

interface SceneReservationProps {
  isActive: boolean;
  sceneStateClass: string;
  lang: Lang;
  onGoToScene: (idx: number) => void;
  onReservationCreated: (record: ReservationRecord) => void;
}

export default function SceneReservation({
  isActive,
  sceneStateClass,
  lang,
  onGoToScene,
  onReservationCreated,
}: SceneReservationProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState('4');
  const [zone, setZone] = useState('hall');
  const [decor, setDecor] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setErrorMsg(t['form.errorPhone']);
      setConfirmed(false);
      return;
    }

    setErrorMsg('');
    const record: ReservationRecord = {
      id: `ST-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      phone: phone.trim(),
      date: formatIsoDate(selectedDate),
      time,
      guests,
      zone,
      decor: decor.trim(),
      createdAt: new Date().toISOString(),
    };
    onReservationCreated(record);
    setConfirmed(true);
  };

  return (
    <section
      id="scene-6"
      className={`scene-panel ${sceneStateClass} bg-deep-charcoal overflow-y-auto md:overflow-hidden flex flex-col justify-between pt-24 pb-4 md:pb-gutter-lg`}
      aria-label="The Final Invitation"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <ResilientImage
          src={SCENE07_BG_IMG}
          fallbackKey="diningHall"
          alt="Seoul Table communal Korean feast setting"
          priority={isActive}
          className="w-full h-full object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal via-deep-charcoal/85 to-deep-charcoal" />
      </div>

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

      <div className="relative z-10 w-full flex-1 max-w-7xl mx-auto px-gutter-lg md:px-page-margin md:pr-20 lg:pr-24 flex flex-col justify-center md:justify-between gap-4 md:gap-0">
        {/* CENTERED PAGE TITLE */}
        <div className="flex flex-col items-center">
          <div className="reveal-item reveal-from-top reveal-d1 mt-0 md:mt-10 flex flex-col items-center text-center">
            <span className="font-label text-[11px] sm:text-label-sm text-champagne-gold uppercase tracking-widest block mb-0.5 md:mb-gutter-xs i18n-fade">
              {t['s7.eyebrow']}
            </span>
            <h2 className="font-headline text-[1.05rem] sm:text-headline-md text-on-surface uppercase tracking-wide i18n-fade">
              {t['s7.heading']}
            </h2>
          </div>
        </div>

        {/* VERTICALLY BALANCED SUBTITLE WITH LUXURY WAVE LINE-ART + CARDLESS FORM */}
        <div className="md:flex-1 flex flex-col items-center justify-center py-0 md:py-gutter-lg gap-3 md:gap-9">
          <div className="flex flex-col items-center text-center gap-1 md:gap-gutter-sm">
            <svg
              className="w-40 md:w-72 h-4 md:h-5 text-champagne-gold/65"
              viewBox="0 0 280 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 10C35 2 55 18 90 10C125 2 155 18 190 10C225 2 245 18 280 10"
                stroke="currentColor"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
              <path
                d="M40 12C70 6 95 16 140 10C185 4 210 16 240 8"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>

            <p className="font-headline text-body-lg md:text-headline-md text-champagne-gold italic text-center px-gutter-md i18n-fade">
              {t['s7.subtitle']}
            </p>

            <svg
              className="hidden md:block w-40 md:w-52 h-4 text-champagne-gold/55"
              viewBox="0 0 200 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 8C28 14 48 2 76 8C104 14 124 2 152 8C172 12 186 6 200 8"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeLinecap="round"
              />
              <circle cx="100" cy="8" r="1.5" fill="currentColor" />
            </svg>
          </div>

          <form
            id="s7-reservation-form"
            onSubmit={handleSubmit}
            className="w-full max-w-3xl mx-auto flex flex-col gap-3 md:gap-8"
          >
            <div className="grid grid-cols-2 gap-3 md:gap-gutter-xl">
              <div className="flex flex-col gap-0.5 md:gap-1">
                <label
                  htmlFor="s7-res-name"
                  className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade"
                >
                  {t['form.nameLabel']}
                </label>
                <input
                  id="s7-res-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="editorial-input font-body text-label-sm md:text-body-md"
                />
              </div>

              <div className="flex flex-col gap-0.5 md:gap-1">
                <label
                  htmlFor="s7-res-phone"
                  className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade"
                >
                  {t['form.phoneLabel']}
                </label>
                <input
                  id="s7-res-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="090 000 0000"
                  className="editorial-input font-body text-label-sm md:text-body-md tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-gutter-xl">
              <EditorialDatepicker
                idPrefix="s7"
                label={t['form.dateLabel']}
                lang={lang}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                compact
              />

              <EditorialSelect
                idPrefix="s7-time"
                label={t['form.timeLabel']}
                lang={lang}
                value={time}
                options={S7_SELECT_OPTIONS.time}
                onChange={setTime}
                compact
              />

              <EditorialSelect
                idPrefix="s7-guests"
                label={t['form.guestsLabel']}
                lang={lang}
                value={guests}
                options={S7_SELECT_OPTIONS.guests}
                onChange={setGuests}
                compact
                className="col-span-2 md:col-span-1"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-gutter-xl">
              <EditorialSelect
                idPrefix="s7-zone"
                label={t['form.zoneLabel']}
                lang={lang}
                value={zone}
                options={S7_SELECT_OPTIONS.zone}
                onChange={setZone}
                compact
              />

              <div className="flex flex-col gap-0.5 md:gap-1">
                <label
                  htmlFor="s7-res-decor"
                  className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade"
                >
                  {t['form.decorLabel']}
                </label>
                <input
                  id="s7-res-decor"
                  name="decor"
                  type="text"
                  value={decor}
                  onChange={(e) => setDecor(e.target.value)}
                  placeholder={t['form.decorPlaceholder']}
                  className="editorial-input font-body text-label-sm md:text-body-md"
                />
              </div>
            </div>

            {/* LUXURY SUBMIT BUTTON WITH SHIMMER HOVER */}
            <div className="pt-1 md:pt-gutter-md flex flex-col items-center gap-gutter-sm">
              <button
                type="submit"
                className="luxury-submit-btn inline-flex items-center justify-center gap-gutter-sm px-8 md:px-12 py-2.5 md:py-gutter-md border border-champagne-gold/80 text-champagne-gold font-label text-label-sm md:text-label-lg uppercase tracking-widest rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold cursor-pointer whitespace-nowrap"
              >
                <span className="i18n-fade">{t['form.submit']}</span>
                <ArrowRight className="w-4 h-4 md:w-[18px] md:h-[18px]" aria-hidden="true" />
              </button>
              {errorMsg && (
                <p
                  role="alert"
                  className="font-body text-label-sm md:text-body-md text-amber-300 text-center pt-gutter-xs"
                >
                  {errorMsg}
                </p>
              )}
              {confirmed && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-body text-label-sm md:text-body-md text-champagne-gold text-center pt-gutter-xs"
                >
                  {t['form.confirmed']}
                </p>
              )}
            </div>
          </form>
        </div>

        <footer className="border-t border-outline-subtle/60 pt-2.5 md:pt-gutter-lg flex flex-row items-center justify-between gap-gutter-md text-on-surface-muted">
          <span className="font-label text-[10px] sm:text-label-sm text-champagne-gold uppercase tracking-widest">
            SEOUL TABLE KOREAN DINING
          </span>
          <div className="hidden md:flex flex-wrap items-center justify-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onGoToScene(1)}
              className="font-label text-label-sm uppercase tracking-widest hover:text-champagne-gold transition-colors i18n-fade cursor-pointer"
            >
              {t['nav.story']}
            </button>
            <button
              type="button"
              onClick={() => onGoToScene(3)}
              className="font-label text-label-sm uppercase tracking-widest hover:text-champagne-gold transition-colors i18n-fade cursor-pointer"
            >
              {t['nav.menu']}
            </button>
            <button
              type="button"
              onClick={() => onGoToScene(4)}
              className="font-label text-label-sm uppercase tracking-widest hover:text-champagne-gold transition-colors i18n-fade cursor-pointer"
            >
              {t['nav.experience']}
            </button>
            <button
              type="button"
              onClick={() => onGoToScene(5)}
              className="font-label text-label-sm uppercase tracking-widest hover:text-champagne-gold transition-colors i18n-fade cursor-pointer"
            >
              {t['nav.location']}
            </button>
          </div>
          <span className="font-body text-label-sm md:text-body-md tabular-nums">
            (028) 0000 0000
          </span>
        </footer>
      </div>
    </section>
  );
}
