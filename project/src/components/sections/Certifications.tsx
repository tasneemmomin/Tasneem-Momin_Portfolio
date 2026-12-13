import { SectionHeading, FadeUp } from '@/components/SectionReveal';
import { certifications } from '@/data/certifications';

function MedalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="9" r="5" />
      <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading eyebrow="Certifications" title="Courses & certifications" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <FadeUp key={cert.title} delay={0.07 * i}>
              <div className="glass-card glow-ring group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="mb-4 inline-flex rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-300 transition-colors group-hover:border-cyan-300/60 group-hover:bg-cyan-400/20">
                  <MedalIcon />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {cert.issuer}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-slate-50">
                  {cert.title}
                </h3>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
