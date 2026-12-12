'use client';

import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CALENDAR_MONTHS,
  CALENDAR_WEEKDAYS,
  type Lang,
  type SelectOption,
} from '@/lib/seoulTableData';

export function formatIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function formatDisplayDate(d: Date): string {
  return `${String(d.getDate()).padStart(2, '0')} / ${String(
    d.getMonth() + 1
  ).padStart(2, '0')} / ${d.getFullYear()}`;
}

interface EditorialDatepickerProps {
  idPrefix: string;
  label: string;
  lang: Lang;
  selectedDate: Date;
  onSelectDate: (d: Date) => void;
  compact?: boolean;
}

export function EditorialDatepicker({
  idPrefix,
  label,
  lang,
  selectedDate,
  onSelectDate,
  compact = false,
}: EditorialDatepickerProps) {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const shiftMonth = (delta: number) => {
    let nextM = viewMonth + delta;
    let nextY = viewYear;
    if (nextM < 0) {
      nextM = 11;
      nextY -= 1;
    } else if (nextM > 11) {
      nextM = 0;
      nextY += 1;
    }
    setViewMonth(nextM);
    setViewYear(nextY);
  };

  const firstDay = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div ref={wrapRef} className="relative flex flex-col gap-0.5 md:gap-1">
      <span
        id={`${idPrefix}-label-date`}
        className={`font-label uppercase tracking-widest text-champagne-gold i18n-fade ${
          compact ? 'text-[10px] sm:text-label-sm' : 'text-label-sm'
        }`}
      >
        {label}
      </span>
      <button
        type="button"
        id={`${idPrefix}-trigger-date`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${idPrefix}-label-date ${idPrefix}-trigger-date`}
        onClick={() => {
          if (!open) {
            setViewYear(selectedDate.getFullYear());
            setViewMonth(selectedDate.getMonth());
          }
          setOpen((v) => !v);
        }}
        className={`editorial-input flex items-center justify-between gap-1 font-body tabular-nums text-left cursor-pointer ${
          compact ? 'text-label-sm md:text-body-md' : 'text-body-md'
        }`}
      >
        <span>{formatDisplayDate(selectedDate)}</span>
        <Calendar
          className={`text-champagne-gold shrink-0 ${
            compact ? 'w-4 h-4 md:w-[18px] md:h-[18px]' : 'w-[18px] h-[18px]'
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={label}
          className="absolute left-0 top-full mt-2 z-50 w-72 bg-deep-charcoal border border-champagne-gold/40 rounded-sm shadow-2xl p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="w-7 h-7 flex items-center justify-center rounded-sm text-champagne-gold hover:bg-champagne-gold/15 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-label text-label-sm text-on-surface uppercase tracking-widest">
              {CALENDAR_MONTHS[lang][viewMonth]} · {viewYear}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="w-7 h-7 flex items-center justify-center rounded-sm text-champagne-gold hover:bg-champagne-gold/15 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center mb-1.5 font-label text-label-sm text-champagne-gold/80">
            {CALENDAR_WEEKDAYS[lang].map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center font-body text-label-sm tabular-nums">
            {Array.from({ length: startOffset }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const d = idx + 1;
              const cellDate = new Date(viewYear, viewMonth, d);
              const isPast = cellDate < today;
              const isSelected =
                cellDate.getFullYear() === selectedDate.getFullYear() &&
                cellDate.getMonth() === selectedDate.getMonth() &&
                cellDate.getDate() === selectedDate.getDate();

              if (isPast) {
                return (
                  <span
                    key={d}
                    className="py-1.5 text-on-surface-muted/35 cursor-not-allowed"
                  >
                    {d}
                  </span>
                );
              }
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    onSelectDate(new Date(viewYear, viewMonth, d));
                    setOpen(false);
                  }}
                  className={`py-1.5 rounded-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-champagne-gold text-deep-charcoal font-medium'
                      : 'text-on-surface hover:bg-champagne-gold/15 hover:text-champagne-gold'
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface EditorialSelectProps {
  idPrefix: string;
  label: string;
  lang: Lang;
  value: string;
  options: SelectOption[];
  onChange: (val: string) => void;
  compact?: boolean;
  className?: string;
}

export function EditorialSelect({
  idPrefix,
  label,
  lang,
  value,
  options,
  onChange,
  compact = false,
  className = '',
}: EditorialSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const activeOpt = options.find((o) => o.value === value) || options[0];

  return (
    <div ref={wrapRef} className={`relative flex flex-col gap-0.5 md:gap-1 ${className}`}>
      <span
        id={`${idPrefix}-label`}
        className={`font-label uppercase tracking-widest text-champagne-gold i18n-fade ${
          compact ? 'text-[10px] sm:text-label-sm' : 'text-label-sm'
        }`}
      >
        {label}
      </span>
      <button
        type="button"
        id={`${idPrefix}-trigger`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${idPrefix}-label ${idPrefix}-trigger`}
        onClick={() => setOpen((v) => !v)}
        className={`editorial-input flex items-center justify-between gap-1 font-body tabular-nums text-left cursor-pointer ${
          compact ? 'text-label-sm md:text-body-md' : 'text-body-md'
        }`}
      >
        <span className="truncate">{activeOpt.label[lang]}</span>
        <ChevronDown
          className={`text-champagne-gold transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          } ${compact ? 'w-4 h-4 md:w-[18px] md:h-[18px]' : 'w-[18px] h-[18px]'}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 bg-deep-charcoal border border-champagne-gold/40 rounded-sm shadow-2xl py-1.5 max-h-56 overflow-y-auto"
        >
          {options.map((opt) => {
            const isSel = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSel}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`px-4 py-2.5 text-body-md font-body cursor-pointer flex items-center justify-between transition-colors ${
                  isSel
                    ? 'bg-champagne-gold/15 text-champagne-gold'
                    : 'text-on-surface hover:bg-champagne-gold/10 hover:text-champagne-gold'
                }`}
              >
                <span>{opt.label[lang]}</span>
                {isSel && (
                  <span
                    className="w-1.5 h-1.5 rotate-45 bg-champagne-gold shrink-0"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
