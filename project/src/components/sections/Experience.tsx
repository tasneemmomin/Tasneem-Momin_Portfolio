import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useInView } from 'framer-motion';
import { SectionHeading } from '@/components/SectionReveal';
import { usePrefersReducedMotion } from '@/hooks/useEnvironment';
import { experience, type ExperienceItem } from '@/data/experience';

gsap.registerPlugin(ScrollTrigger);

function TimelineEntry({ item, index }: { item: ExperienceItem; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;

  return (
    <li ref={ref} className="relative md:grid md:grid-cols-2 md:gap-12">
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.15 }}
        className="absolute left-[-7px] top-2 z-10 flex h-3.5 w-3.5 items-center justify-center md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      >
        <span className="absolute h-full w-full rounded-full bg-cyan-400/40 blur-[3px]" />
        <span className="relative h-2 w-2 rounded-full bg-cyan-300" />
      </motion.span>

      <motion.div
        initial={{ opacity: 0, x: isLeft ? -32 : 32, y: 12 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className={`glass-card glow-ring rounded-2xl p-6 ${isLeft ? 'md:col-start-1' : 'md:col-start-2'}`}
      >
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">{item.period}</p>
        <h3 className="font-display text-lg font-bold text-slate-50">{item.role}</h3>
        <p className="mb-3 text-sm text-slate-400">{item.org}</p>
        <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-400">
          {item.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}

export default function Experience() {
  const drawRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const line = drawRef.current;
    const list = listRef.current;
    if (!line || !list) return;

    if (reduced) {
      gsap.set(line, { scaleY: 1 });
      return;
    }

    gsap.set(line, { scaleY: 0 });
    const tween = gsap.to(line, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: list,
        start: 'top 80%',
        end: 'bottom 55%',
        scrub: 0.6,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative">
          <div
            className="absolute left-0 top-0 h-full w-px bg-white/10 md:left-1/2"
            aria-hidden="true"
          />
          <div
            ref={drawRef}
            className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-blue-500 via-cyan-400 to-violet-500 md:left-1/2"
            aria-hidden="true"
          />

          <ol ref={listRef} className="space-y-12 md:space-y-20">
            {experience.map((item, i) => (
              <TimelineEntry key={item.org + item.role} item={item} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
