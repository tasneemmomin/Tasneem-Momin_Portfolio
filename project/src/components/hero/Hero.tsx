import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Download, Eye } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import useTypewriter from '@/hooks/useTypewriter';
import { usePrefersReducedMotion } from '@/hooks/useEnvironment';
import { useLenis, scrollToSection } from '@/components/useSmoothScroll';
import { profile } from '@/data/profile';

const HeroScene = lazy(() => import('@/components/hero/HeroScene'));

const words = profile.name.split(' ');

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const reduced = usePrefersReducedMotion();
  const lenis = useLenis();
  const [load3D, setLoad3D] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoad3D(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const show3D = load3D && !reduced;

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* animated gradient mesh background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[110px] animate-pulse-slower" />
        <div className="absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-violet-600/10 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)',
          }}
        />
      </div>

      {/* 3D constellation (lazy) or static fallback */}
      {show3D ? (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 70% 35%, rgba(59,130,246,0.18), transparent 45%), radial-gradient(circle at 25% 70%, rgba(139,92,246,0.15), transparent 40%)',
          }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-content px-6 pt-28 pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-300"
        >
          Hello, I&apos;m
        </motion.p>

        <h1 className="font-display text-[clamp(2.6rem,8vw,5.5rem)] font-extrabold leading-[1.05] tracking-tight text-slate-50">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24, display: 'inline-block' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
              className={`mr-[0.28em] inline-block ${w === 'Momin' ? 'gradient-text-animated' : ''}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-4 font-display text-xl font-semibold text-slate-200 sm:text-2xl"
          aria-live="polite"
        >
          {typed}
          <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-cyan-300 align-middle" aria-hidden="true" />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            variant="primary"
            onClick={() => scrollToSection(lenis, 'projects')}
          >
            <Eye size={17} aria-hidden="true" />
            View My Projects
          </MagneticButton>
          <MagneticButton variant="ghost" href={profile.resumePath} download>
            <Download size={17} aria-hidden="true" />
            Download Resume
          </MagneticButton>
          <div className="ml-1 flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        onClick={() => scrollToSection(lenis, 'about')}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition-colors hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        aria-label="Scroll to About section"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDown size={26} aria-hidden="true" />
        </motion.div>
      </motion.button>
    </section>
  );
}
