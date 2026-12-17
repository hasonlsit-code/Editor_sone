import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const reticleRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'play'>('default');

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;

    setEnabled(true);
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      const playTrigger = target?.closest('[data-cursor="play"]');
      setMode(playTrigger ? 'play' : 'default');
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 transition-[opacity] duration-200"
    >
      {mode === 'play' ? (
        <div className="flex items-center gap-1.5 rounded-full bg-[#F5A623] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#070709] shadow-lg shadow-[#F5A623]/30">
          <span>PLAY</span>
          <span>▶</span>
        </div>
      ) : (
        <div className="h-5 w-5 rounded-full border border-[#F5A623]/45 bg-[#F5A623]/5 backdrop-blur-[1px]" />
      )}
    </div>
  );
};
