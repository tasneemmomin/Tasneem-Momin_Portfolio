import { useRef } from 'react';
import { motion } from 'framer-motion';

type MagneticButtonProps = {
  children: React.ReactNode;
  href?: string;
  download?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  className?: string;
  ariaLabel?: string;
};

export default function MagneticButton({
  children,
  href,
  download,
  onClick,
  variant = 'primary',
  className = '',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)';
  };

  const shared =
    'shimmer-btn inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ' +
    (variant === 'primary'
      ? 'text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 shadow-lg shadow-blue-600/25 hover:shadow-cyan-500/30 hover:brightness-110'
      : 'text-slate-100 border border-white/15 bg-white/5 hover:border-cyan-300/60 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/10');

  const inner = (
    <>
      {children}
      <span className="absolute inset-0 -z-10 rounded-xl" />
    </>
  );

  return href ? (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      download={download}
      aria-label={ariaLabel}
      className={`${shared} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {inner}
    </a>
  ) : (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      aria-label={ariaLabel}
      className={`${shared} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
    >
      {inner}
    </motion.button>
  );
}
