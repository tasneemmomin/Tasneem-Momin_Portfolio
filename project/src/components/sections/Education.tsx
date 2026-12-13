import { GraduationCap } from 'lucide-react';
import { SectionHeading, FadeUp } from '@/components/SectionReveal';
import { education } from '@/data/education';

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <FadeUp>
          <div className="glass-card glow-ring mx-auto flex max-w-2xl flex-col rounded-2xl p-8">
            <span className="mb-4 inline-flex w-fit rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-300">
              <GraduationCap size={22} aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-slate-50">{education.degree}</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                {education.period}
              </span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                CGPA {education.cgpa}
              </span>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
