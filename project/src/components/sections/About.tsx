import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, GraduationCap, Languages, Briefcase, Sparkles } from 'lucide-react';
import { FadeUp } from '@/components/SectionReveal';
import { profile } from '@/data/profile';
import { education } from '@/data/education';

const headlineLines = [
  { words: ['The', 'intersection', 'of', 'AI,'], accent: false },
  { words: ['data,', 'and', 'execution.'], accent: true },
];

function Headline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  let wordIndex = 0;

  return (
    <div ref={ref} className="mb-8">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300"
      >
        About Me
      </motion.p>
      <h2 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl xl:text-[3.3rem]">
        {headlineLines.map((line, li) => (
          <span key={li} className="block overflow-hidden py-1">
            {line.words.map((word) => {
              const i = wordIndex++;
              return (
                <motion.span
                  key={`${word}-${i}`}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className={`mr-3 inline-block ${
                    line.accent ? 'gradient-text-animated' : 'text-slate-50'
                  }`}
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        ))}
      </h2>
    </div>
  );
}

function Identity() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
      className="mb-7 flex items-center gap-4"
    >
      <span className="float-soft relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 font-display text-xl font-extrabold text-white shadow-[0_0_28px_rgba(34,211,238,0.35)]">
        TM
        <span
          className="absolute -inset-1.5 -z-10 rounded-full border border-cyan-400/40"
          aria-hidden="true"
        />
      </span>
      <span>
        <span className="block font-display text-xl font-bold text-slate-50">{profile.name}</span>
        <span className="mt-0.5 block font-mono text-sm tracking-wide text-cyan-300">
          AI Engineer &nbsp;·&nbsp; Data Analyst
        </span>
      </span>
    </motion.div>
  );
}

const facts = [
  { icon: GraduationCap, label: 'Degree', value: 'B.Tech — AI & Data Science' },
  { icon: Briefcase, label: 'Batch', value: '2023 – 2027' },
  { icon: Sparkles, label: 'CGPA', value: education.cgpa },
  { icon: Languages, label: 'Languages', value: profile.languages.join(', ') },
];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div>
            <Headline />
            <Identity />

            <div className="space-y-5">
              <FadeUp delay={0.55}>
                <p className="text-[15px] leading-relaxed text-slate-400">
                  I&apos;m <span className="font-medium text-slate-200">{profile.name}</span> — a B.Tech
                  AI &amp; Data Science student and Data Analytics &amp; Data Science Intern at{' '}
                  <span className="font-mono text-cyan-300">Technosignia</span>, building AI systems
                  that actually ship.
                </p>
              </FadeUp>

              <FadeUp delay={0.68}>
                <p className="text-[15px] leading-relaxed text-slate-400">
                  My work spans explainable credit scoring, XAI misinformation detection, real-time
                  dairy operations and Power BI dashboards — the full path from raw data to a product
                  people use. But I think like an engineer first:{' '}
                  <span className="font-mono text-cyan-300">every system starts with a user problem, not a technology.</span>
                </p>
              </FadeUp>

              <FadeUp delay={0.81}>
                <p className="text-[15px] leading-relaxed text-slate-400">
                  I care deeply about explainability — how people understand, trust and act on model
                  decisions. Four internships, a CGPA of {education.cgpa} and projects running in
                  production bring both rigor and product intuition to everything I touch.
                </p>
              </FadeUp>

              <FadeUp delay={0.94}>
                <p className="flex items-center gap-2.5 pt-1 font-mono text-sm text-slate-500">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  Open to on-site, hybrid &amp; remote roles
                </p>
              </FadeUp>
            </div>
          </div>

          <FadeUp delay={0.3}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="mb-5 font-display text-lg font-bold text-slate-50">Quick Facts</h3>
              <ul className="space-y-4">
                {facts.map((f) => (
                  <li key={f.label} className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 p-2 text-cyan-300">
                      <f.icon size={16} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-slate-500">
                        {f.label}
                      </span>
                      <span className="text-sm font-medium text-slate-200">{f.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
