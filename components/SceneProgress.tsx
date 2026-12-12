'use client';

interface SceneProgressProps {
  currentScene: number;
  totalScenes: number;
  onGoToScene: (idx: number) => void;
}

export default function SceneProgress({
  currentScene,
  totalScenes,
  onGoToScene,
}: SceneProgressProps) {
  return (
    <aside
      aria-label="Scene Progress"
      className="absolute right-gutter-md md:right-gutter-xl top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-gutter-md"
    >
      <span
        id="scene-counter"
        className="font-label text-label-sm text-champagne-gold tabular-nums tracking-widest"
      >
        0{currentScene + 1} / 0{totalScenes}
      </span>
      <div className="flex flex-col gap-gutter-sm">
        {Array.from({ length: totalScenes }).map((_, idx) => {
          const active = idx === currentScene;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onGoToScene(idx)}
              aria-label={`Scene ${idx + 1}`}
              aria-current={active ? 'step' : undefined}
              className={`scene-dot w-2 h-2 rounded-full transition-transform duration-state-change cursor-pointer ${
                active
                  ? 'bg-champagne-gold scale-125'
                  : 'bg-outline-subtle hover:bg-champagne-gold'
              }`}
            />
          );
        })}
      </div>
    </aside>
  );
}
