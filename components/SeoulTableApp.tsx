'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import DemoNotice from '@/components/DemoNotice';
import SiteHeader from '@/components/SiteHeader';
import SceneProgress from '@/components/SceneProgress';
import SceneFirstImpression from '@/components/scenes/SceneFirstImpression';
import SceneStory from '@/components/scenes/SceneStory';
import SceneSignatures from '@/components/scenes/SceneSignatures';
import SceneMenu from '@/components/scenes/SceneMenu';
import SceneExperience from '@/components/scenes/SceneExperience';
import SceneLocation from '@/components/scenes/SceneLocation';
import SceneReservation from '@/components/scenes/SceneReservation';
import BookingModal from '@/components/modals/BookingModal';
import FullMenuModal from '@/components/modals/FullMenuModal';
import MobileDrawer from '@/components/modals/MobileDrawer';
import type { Lang, ReservationRecord } from '@/lib/seoulTableData';

const TOTAL_SCENES = 7;

export default function SeoulTableApp() {
  const [currentScene, setCurrentScene] = useState(0);
  const [lang, setLang] = useState<Lang>('vi');
  const [isSwitchingLang, setIsSwitchingLang] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [fullMenuInitialCat, setFullMenuInitialCat] = useState(0);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentSceneRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const touchStartYRef = useRef(0);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasOpenOverlay = bookingOpen || fullMenuOpen || mobileDrawerOpen;
  const hasOpenOverlayRef = useRef(hasOpenOverlay);
  useEffect(() => {
    hasOpenOverlayRef.current = hasOpenOverlay;
  }, [hasOpenOverlay]);

  const goToScene = useCallback((index: number) => {
    if (
      index < 0 ||
      index >= TOTAL_SCENES ||
      index === currentSceneRef.current ||
      isTransitioningRef.current
    ) {
      return;
    }

    isTransitioningRef.current = true;
    currentSceneRef.current = index;
    setCurrentScene(index);

    if (typeof window !== 'undefined' && window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }

    const panel = document.getElementById(`scene-${index}`);
    if (panel) panel.scrollTop = 0;

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      isTransitioningRef.current = false;
    }, 950);
  }, []);

  // Wheel, Keyboard, and Touch Navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (hasOpenOverlayRef.current) return;
      wheelAccumRef.current += e.deltaY;
      if (Math.abs(wheelAccumRef.current) > 40) {
        if (wheelAccumRef.current > 0) {
          goToScene(currentSceneRef.current + 1);
        } else {
          goToScene(currentSceneRef.current - 1);
        }
        wheelAccumRef.current = 0;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (hasOpenOverlayRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToScene(currentSceneRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToScene(currentSceneRef.current - 1);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (hasOpenOverlayRef.current) return;
      const diff = touchStartYRef.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToScene(currentSceneRef.current + 1);
        } else {
          goToScene(currentSceneRef.current - 1);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goToScene]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleSetLang = useCallback(
    (nextLang: Lang) => {
      if (nextLang === lang) return;
      setIsSwitchingLang(true);
      setTimeout(() => {
        setLang(nextLang);
        if (typeof document !== 'undefined') {
          document.documentElement.lang = nextLang;
        }
        setIsSwitchingLang(false);
      }, 160);
    },
    [lang]
  );

  const handleShowToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const handleReservationCreated = useCallback((record: ReservationRecord) => {
    try {
      const existingRaw = window.localStorage.getItem('seoul_table_reservations');
      const existing: ReservationRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = [record, ...existing].slice(0, 10);
      window.localStorage.setItem('seoul_table_reservations', JSON.stringify(updated));
    } catch {
      // ignore storage errors in private browsing
    }
  }, []);

  const getSceneStateClass = (idx: number) => {
    if (idx === currentScene) return 'is-active';
    if (idx < currentScene) return 'is-above';
    return 'is-below';
  };

  return (
    <div
      className={`h-dvh w-full flex flex-col overflow-hidden ${
        isSwitchingLang ? 'is-switching-lang' : ''
      }`}
    >
      <DemoNotice />

      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        <SiteHeader
          currentScene={currentScene}
          lang={lang}
          onGoToScene={goToScene}
          onSetLang={handleSetLang}
          onOpenBooking={() => setBookingOpen(true)}
          onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
        />

        <SceneProgress
          currentScene={currentScene}
          totalScenes={TOTAL_SCENES}
          onGoToScene={goToScene}
        />

        <main
          id="scrollytelling-stage"
          className="relative w-full h-full overflow-hidden bg-deep-charcoal"
        >
          <SceneFirstImpression
            isActive={currentScene === 0}
            sceneStateClass={getSceneStateClass(0)}
            lang={lang}
            onGoToScene={goToScene}
          />

          <SceneStory
            isActive={currentScene === 1}
            sceneStateClass={getSceneStateClass(1)}
            lang={lang}
          />

          <SceneSignatures
            isActive={currentScene === 2}
            sceneStateClass={getSceneStateClass(2)}
            lang={lang}
          />

          <SceneMenu
            isActive={currentScene === 3}
            sceneStateClass={getSceneStateClass(3)}
            lang={lang}
            onOpenFullMenu={(catIdx) => {
              setFullMenuInitialCat(catIdx);
              setFullMenuOpen(true);
            }}
          />

          <SceneExperience
            isActive={currentScene === 4}
            sceneStateClass={getSceneStateClass(4)}
            lang={lang}
          />

          <SceneLocation
            isActive={currentScene === 5}
            sceneStateClass={getSceneStateClass(5)}
            lang={lang}
            onGoToScene={goToScene}
            onShowToast={handleShowToast}
          />

          <SceneReservation
            isActive={currentScene === 6}
            sceneStateClass={getSceneStateClass(6)}
            lang={lang}
            onGoToScene={goToScene}
            onReservationCreated={handleReservationCreated}
          />
        </main>
      </div>

      <BookingModal
        open={bookingOpen}
        lang={lang}
        onClose={() => setBookingOpen(false)}
        onReservationCreated={handleReservationCreated}
      />

      <FullMenuModal
        open={fullMenuOpen}
        initialCatIndex={fullMenuInitialCat}
        lang={lang}
        onClose={() => setFullMenuOpen(false)}
      />

      <MobileDrawer
        open={mobileDrawerOpen}
        currentScene={currentScene}
        lang={lang}
        onClose={() => setMobileDrawerOpen(false)}
        onGoToScene={goToScene}
        onSetLang={handleSetLang}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-gutter-lg left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm bg-surface-container border border-champagne-gold text-champagne-gold font-body text-body-md rounded-sm pointer-events-none transition-opacity duration-state-change whitespace-nowrap ${
          toastMessage ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toastMessage || '135 Nguyễn Cơ Thạch, KĐT Sala, TP. Thủ Đức, TP. HCM'}
      </div>
    </div>
  );
}
