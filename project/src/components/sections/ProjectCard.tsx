import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ExternalLink, Github, FileText, Info } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/useEnvironment';
import type { Project } from '@/data/projects';

type TabId = 'overview' | 'case-study';

function Tabs({ project, index }: { project: Project; index: number }) {
  const [tab, setTab] = useState<TabId>('overview');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduced = usePrefersReducedMotion();

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="glow-ring group flex h-full flex-col rounded-2xl border border-white/8 bg-[#0E1530]/70 transition-colors hover:border-cyan-300/40"
    >
      {/* Project banner image */}
      <div className="relative m-3 overflow-hidden rounded-xl border border-white/10">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0E1530] via-[#0E1530]/25 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-3 top-3 rounded-lg border border-cyan-400/40 bg-[#0B1126]/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-cyan-200 backdrop-blur-sm">
          {project.imageLabel}
        </span>
        <button
          type="button"
          onClick={() => setTab('case-study')}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-black/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-cyan-300/60 hover:bg-cyan-500/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          <FileText size={12} aria-hidden="true" />
          View Case Study
        </button>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-2 w-fit rounded-full border border-blue-400/30 bg-blue-400/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-blue-300">
          {project.category === 'ai-ml' ? 'AI / ML' : 'Data Analytics'}
        </span>
        <h3 className="font-display text-lg font-bold leading-snug text-slate-50">{project.title}</h3>
        <p className="mt-0.5 text-sm font-medium text-blue-300">{project.tagline}</p>

        {/* Tab bar */}
        <div
          className="mt-4 inline-flex w-fit rounded-lg border border-white/10 bg-white/5 p-0.5"
          role="tablist"
          aria-label={`${project.title} details`}
        >
          {(
            [
              { id: 'overview' as const, label: 'Overview', icon: Info },
              { id: 'case-study' as const, label: 'Case Study', icon: FileText },
            ]
          ).map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                tab === t.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId={`tab-${project.title}`}
                  className="absolute inset-0 rounded-md bg-gradient-to-r from-blue-600/80 to-cyan-500/80"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <t.icon size={12} aria-hidden="true" />
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-4 min-h-[10rem] flex-1">
          <AnimatePresence mode="wait">
            {tab === 'overview' ? (
              <motion.div
                key="overview"
                role="tabpanel"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-sm leading-relaxed text-slate-400">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <motion.div
                key="case-study"
                role="tabpanel"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-3.5"
              >
                {project.caseStudy.map((section, i) => (
                  <motion.div
                    key={section.label}
                    initial={reduced ? {} : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.08, duration: 0.3 }}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                      {section.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{section.content}</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-3 border-t border-white/5 px-6 py-4">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_self"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            <ExternalLink size={12} aria-hidden="true" />
            Live Demo
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_self"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            <Github size={12} aria-hidden="true" />
            GitHub
          </a>
        )}
        {!project.demoUrl && !project.githubUrl && (
          <span className="text-xs text-slate-600">Links available on request</span>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <Tabs project={project} index={index} />;
}
