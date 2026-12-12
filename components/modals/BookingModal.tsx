'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EditorialDatepicker,
  EditorialSelect,
  formatIsoDate,
} from '@/components/BookingFormControls';
import {
  S7_SELECT_OPTIONS,
  TRANSLATIONS,
  type Lang,
  type ReservationRecord,
} from '@/lib/seoulTableData';

interface BookingModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onReservationCreated: (record: ReservationRecord) => void;
}

export default function BookingModal({
  open,
  lang,
  onClose,
  onReservationCreated,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState('4');
  const [zone, setZone] = useState('hall');
  const [decor, setDecor] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSuccess(false);
        setErrorMsg('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleClose = () => {
    setSuccess(false);
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setErrorMsg(t['form.errorPhone']);
      setSuccess(false);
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
    setSuccess(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-charcoal/85 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="bg-deep-charcoal/95 text-on-surface border border-champagne-gold/40 p-gutter-lg sm:p-gutter-xl rounded-sm max-w-2xl w-full shadow-2xl relative"
          >
            <header className="flex items-start justify-between gap-gutter-md border-b border-champagne-gold/25 pb-gutter-md mb-gutter-lg">
              <div>
                <h2
                  id="booking-modal-title"
                  className="font-headline text-headline-md text-on-surface uppercase i18n-fade"
                >
                  {t['modal.title']}
                </h2>
                <p className="font-body text-body-md text-on-surface-muted mt-gutter-xs">
                  135 Nguyễn Cơ Thạch, KĐT Sala, TP. Thủ Đức
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close dialog"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-subtle text-on-surface hover:border-champagne-gold hover:text-champagne-gold transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="modal-res-name"
                    className="font-label text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade"
                  >
                    {t['form.nameLabel']}
                  </label>
                  <input
                    id="modal-res-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="editorial-input font-body text-body-md"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="modal-res-phone"
                    className="font-label text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade"
                  >
                    {t['form.phoneLabel']}
                  </label>
                  <input
                    id="modal-res-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="090 000 0000"
                    className="editorial-input font-body text-body-md tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
                <EditorialDatepicker
                  idPrefix="modal"
                  label={t['form.dateLabel']}
                  lang={lang}
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                />

                <EditorialSelect
                  idPrefix="modal-time"
                  label={t['form.timeLabel']}
                  lang={lang}
                  value={time}
                  options={S7_SELECT_OPTIONS.time}
                  onChange={setTime}
                />

                <EditorialSelect
                  idPrefix="modal-guests"
                  label={t['form.guestsLabel']}
                  lang={lang}
                  value={guests}
                  options={S7_SELECT_OPTIONS.guests}
                  onChange={setGuests}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <EditorialSelect
                  idPrefix="modal-zone"
                  label={t['form.zoneLabel']}
                  lang={lang}
                  value={zone}
                  options={S7_SELECT_OPTIONS.zone}
                  onChange={setZone}
                />

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="modal-res-decor"
                    className="font-label text-label-sm text-champagne-gold uppercase tracking-widest i18n-fade"
                  >
                    {t['form.decorLabel']}
                  </label>
                  <input
                    id="modal-res-decor"
                    name="decor"
                    type="text"
                    value={decor}
                    onChange={(e) => setDecor(e.target.value)}
                    placeholder={t['form.decorPlaceholder']}
                    className="editorial-input font-body text-body-md"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-gutter-md border border-amber-400/60 bg-warm-black/60 text-amber-300 font-body text-body-md"
                >
                  {errorMsg}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-gutter-md border border-champagne-gold/70 bg-warm-black/60 text-champagne-gold font-body text-body-md i18n-fade"
                >
                  {t['modal.success']}
                </div>
              )}

              <footer className="flex items-center justify-end gap-gutter-md pt-gutter-md border-t border-outline-subtle mt-gutter-xs">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-gutter-lg py-gutter-md text-on-surface-muted hover:text-on-surface font-label text-label-lg uppercase cursor-pointer"
                >
                  <span className="i18n-fade">{t['modal.cancel']}</span>
                </button>
                <button
                  type="submit"
                  className="luxury-submit-btn inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md border border-champagne-gold/80 text-champagne-gold font-label text-label-lg uppercase tracking-widest rounded-sm cursor-pointer whitespace-nowrap"
                >
                  <span className="i18n-fade">{t['modal.confirm']}</span>
                </button>
              </footer>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
