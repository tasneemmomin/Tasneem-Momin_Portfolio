import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download, ChevronDown } from 'lucide-react';
import { profile } from '@/data/profile';
import { useScrollProgress } from '@/hooks/useScrollState';
import { useLenis, scrollToSection } from '@/components/useSmoothScroll';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const lenis = useLenis();

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(lenis, id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[#070B1A]/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4" aria-label="Primary">
        <button
          onClick={() => go('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-50"
          aria-label="Go to top"
        >
          <span className="gradient-text">TM</span>
          <span className="ml-2 hidden sm:inline text-sm font-medium text-slate-400">Tasneem Momin</span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`relative px-3 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                  active === l.id ? 'text-slate-50' : 'text-slate-400 hover:text-slate-200'
                }`}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            </li>
          ))}
          <li className="relative ml-3">
            <button
              type="button"
              onClick={() => setResumeOpen((value) => !value)}
              aria-expanded={resumeOpen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 px-3.5 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <Download size={15} aria-hidden="true" />
              Resume
              <ChevronDown size={14} aria-hidden="true" className={resumeOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            {resumeOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-white/10 bg-[#0E1530] p-2 shadow-2xl shadow-black/30">
                {profile.resumeOptions.map((resume) => (
                  <a
                    key={resume.path}
                    href={resume.path}
                    download
                    onClick={() => setResumeOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-cyan-300"
                  >
                    {resume.label}
                  </a>
                ))}
              </div>
            )}
          </li>
        </ul>

        <button
          className="rounded-lg p-2 text-slate-200 lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 flex w-64 flex-col gap-1 border-l border-white/10 bg-[#0E1530]/95 p-6 pt-20 backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm ${
                  active === l.id ? 'bg-white/10 text-cyan-300' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {l.label}
              </button>
            ))}
            <div className="mt-3 space-y-2">
              {profile.resumeOptions.map((resume) => (
                <a
                  key={resume.path}
                  href={resume.path}
                  download
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download size={16} aria-hidden="true" />
                  {resume.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
