import { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FolderGit2, Briefcase, Code2 } from 'lucide-react';
import { FadeUp } from '@/components/SectionReveal';
import { usePrefersReducedMotion } from '@/hooks/useEnvironment';

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduced = usePrefersReducedMotion();
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18 });
  const display = useTransform(spring, (v) => Math.round(v).toString());

  if (inView && !reduced && mv.get() === 0) mv.set(value);

  return (
    <span ref={ref} className="font-display text-4xl font-extrabold text-slate-50">
      {reduced ? value : <motion.span>{display}</motion.span>}
      <span className="gradient-text">+</span>
    </span>
  );
}

export default function Stats() {
  const items = [
    { icon: FolderGit2, value: 8, label: 'Projects built' },
    { icon: Briefcase, value: 4, label: 'Internships & training programs' },
    { icon: Code2, value: 8, label: 'Technologies in daily use' },
  ];

  return (
    <section aria-label="Career stats" className="py-8">
      <div className="mx-auto grid max-w-content gap-6 px-6 sm:grid-cols-3">
        {items.map((item, i) => (
          <FadeUp key={item.label} delay={i * 0.08}>
            <div className="glass-card flex items-center gap-4 rounded-2xl p-6">
              <span className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-300">
                <item.icon size={20} aria-hidden="true" />
              </span>
              <div>
                <Counter value={item.value} />
                <p className="mt-1 text-xs text-slate-500">{item.label}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
