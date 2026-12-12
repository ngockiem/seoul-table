'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { FALLBACK_IMAGES, type FallbackImageKey } from '@/lib/fallbackImages';

interface ResilientImageProps {
  src: string;
  fallbackKey?: FallbackImageKey;
  alt: string;
  className?: string;
  decorativeFallback?: React.ReactNode;
  smoothLoad?: boolean;
  priority?: boolean;
  onReady?: () => void;
}

function ResilientImageInner({
  src,
  fallbackKey,
  alt,
  className = '',
  decorativeFallback,
  smoothLoad = false,
  priority = false,
  onReady,
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onReadyRef = useRef(onReady);
  const hasNotifiedRef = useRef(false);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  const resolvedSrc =
    stage === 'primary'
      ? src
      : stage === 'fallback' && fallbackKey
        ? FALLBACK_IMAGES[fallbackKey]
        : '';

  const finishLoad = useCallback((imgEl: HTMLImageElement | null) => {
    const commitReady = () => {
      setLoaded(true);
      if (!hasNotifiedRef.current) {
        hasNotifiedRef.current = true;
        onReadyRef.current?.();
      }
    };

    if (imgEl && typeof imgEl.decode === 'function') {
      imgEl
        .decode()
        .catch(() => undefined)
        .finally(() => {
          requestAnimationFrame(commitReady);
        });
    } else {
      requestAnimationFrame(commitReady);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (stage === 'empty' || !resolvedSrc) {
      const raf = requestAnimationFrame(() => {
        if (!cancelled) {
          setLoaded(true);
          if (!hasNotifiedRef.current) {
            hasNotifiedRef.current = true;
            onReadyRef.current?.();
          }
        }
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
      };
    }

    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      const commitIfActive = () => {
        if (cancelled) return;
        setLoaded(true);
        if (!hasNotifiedRef.current) {
          hasNotifiedRef.current = true;
          onReadyRef.current?.();
        }
      };

      if (typeof imgEl.decode === 'function') {
        imgEl
          .decode()
          .catch(() => undefined)
          .finally(() => {
            requestAnimationFrame(commitIfActive);
          });
      } else {
        const raf = requestAnimationFrame(commitIfActive);
        return () => {
          cancelled = true;
          cancelAnimationFrame(raf);
        };
      }
    }

    return () => {
      cancelled = true;
    };
  }, [stage, resolvedSrc]);

  if (stage === 'empty' || !resolvedSrc) {
    if (decorativeFallback) {
      return <>{decorativeFallback}</>;
    }
    return (
      <div
        role="img"
        aria-label={alt || 'Seoul Table visual'}
        className={`flex items-center justify-center bg-gradient-to-br from-warm-black via-deep-charcoal to-surface-container-high border border-champagne-gold/25 ${className}`}
      >
        <span className="font-title text-label-sm text-champagne-gold/70 tracking-widest select-none">
          서울
        </span>
      </div>
    );
  }

  const smoothClass = smoothLoad
    ? `resilient-img-smooth ${loaded ? 'is-loaded' : 'is-loading'}`
    : '';

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={`${className} ${smoothClass}`.trim()}
      onLoad={(e) => {
        finishLoad(e.currentTarget);
      }}
      onError={() => {
        if (stage === 'primary' && fallbackKey) {
          setLoaded(false);
          setStage('fallback');
        } else {
          setStage('empty');
        }
      }}
    />
  );
}

export default function ResilientImage(props: ResilientImageProps) {
  return <ResilientImageInner key={props.src} {...props} />;
}
