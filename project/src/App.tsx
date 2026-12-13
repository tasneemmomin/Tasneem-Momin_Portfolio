import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import CursorFollower from '@/components/CursorFollower';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import Loader from '@/components/Loader';
import Hero from '@/components/hero/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Stats from '@/components/sections/Stats';
import Experience from '@/components/sections/Experience';
import AllProjects from '@/components/sections/AllProjects';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { useActiveSection } from '@/hooks/useScrollState';

const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'];

export default function App() {
  const [loading, setLoading] = useState(true);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    // Lenis-style smooth scrolling via native CSS; lock scroll while loading
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  return (
    <SmoothScrollProvider>
      <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
      <CursorFollower />
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Stats />
        <Experience />
        <AllProjects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
