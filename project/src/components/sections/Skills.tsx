import { useRef } from 'react';
import { BrainCircuit, BarChart3, Code2, Sparkles, Database, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { SectionHeading } from '@/components/SectionReveal';
import { usePrefersReducedMotion } from '@/hooks/useEnvironment';
import { skillGroups } from '@/data/skills';

const iconMap = {
  brain: BrainCircuit,
  chart: BarChart3,
  code: Code2,
  sparkles: Sparkles,
  database: Database,
  layout: LayoutTemplate,
  server: Server,
  tool: Wrench,
} as const;

function SkillCard({
  title,
  icon,
  skills,
  index,
}: {
  title: string;
  icon: keyof typeof iconMap;
  skills: string[];
  index: number;
}) {
  const Icon = iconMap[icon];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduced = usePrefersReducedMotion();

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || reduced) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={handleMove}
      onMouseLeave={() => ref.current?.style.removeProperty('transform')}
      className="glow-ring group relative overflow-hidden rounded-2xl border border-white/8 bg-[#0E1530]/70 p-6 transition-transform duration-200 hover:-translate-y-1"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.12), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="mb-5 flex items-center gap-3">
        <span className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-2.5 text-cyan-300">
          <Icon size={20} aria-hidden="true" />
        </span>
        <h3 className="font-display text-lg font-bold text-slate-50">{title}</h3>
      </div>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <motion.li
            key={skill}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 + index * 0.1 + i * 0.04, duration: 0.35 }}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-200"
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading eyebrow="Skills" title="My toolkit" />
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.title} title={group.title} icon={group.icon} skills={group.skills} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
