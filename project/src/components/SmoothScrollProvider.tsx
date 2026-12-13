import { createContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const LenisContext = createContext<Lenis | null>(null);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const l = new Lenis({ duration: 1.05, smoothWheel: true });
    const onScroll = () => ScrollTrigger.update();
    l.on('scroll', onScroll);

    let raf = requestAnimationFrame(function loop(t: number) {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    });

    setLenis(l);
    return () => {
      cancelAnimationFrame(raf);
      l.off('scroll', onScroll);
      l.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
