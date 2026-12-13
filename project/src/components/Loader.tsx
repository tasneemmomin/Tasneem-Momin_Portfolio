import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';

export default function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    const finish = () => {
      if (done.current) return;
      done.current = true;
      setCount(100);
      setTimeout(onDone, 450);
    };
    raf = requestAnimationFrame(tick);
    const timer = setTimeout(finish, 2500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#070B1A]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      aria-label="Loading"
      role="status"
    >
      <svg width="150" height="90" viewBox="0 0 150 90" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3B82F6" />
            <stop offset="0.5" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <motion.path
          d="M15 75 V15 H55 M110 15 V60 A15 15 0 0 1 80 60 V15"
          stroke="url(#loaderGrad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
      </svg>
      <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-[width] duration-100"
          style={{ width: `${count}%` }}
        />
      </div>
      <button
        onClick={() => {
          done.current = true;
          onDone();
        }}
        className="mt-6 text-xs uppercase tracking-[0.25em] text-slate-500 hover:text-cyan-300 transition-colors"
      >
        Skip
      </button>
      <span className="sr-only">{profile.name} — loading</span>
    </motion.div>
  );
}
