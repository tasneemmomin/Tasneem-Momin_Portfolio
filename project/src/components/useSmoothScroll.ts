import { useContext } from 'react';
import { LenisContext } from '@/components/SmoothScrollProvider';

export function useLenis() {
  return useContext(LenisContext);
}

export function scrollToSection(lenis: InstanceType<typeof import('lenis').default> | null, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: 'smooth' });
}
