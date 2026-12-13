import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '@/components/SectionReveal';
import ProjectCard from '@/components/sections/ProjectCard';
import { projects } from '@/data/projects';

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'ai-ml', label: 'AI-ML' },
  { id: 'data-analytics', label: 'Data Analytics' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function AllProjects() {
  const [tab, setTab] = useState<TabId>('all');
  const filtered = tab === 'all' ? projects : projects.filter((p) => p.category === tab);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading eyebrow="All Work" title="Projects" />

        <div
          className="mb-10 inline-flex rounded-xl border border-white/10 bg-white/5 p-1"
          role="tablist"
          aria-label="Filter projects"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                tab === t.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="project-tab"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600/80 to-cyan-500/80"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
              >
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
