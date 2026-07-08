import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

// UI Primitives
import CanvasBackground from './components/ui/CanvasBackground';
import ScrollProgress from './components/ui/ScrollProgress';
import SocialLinks from './components/ui/SocialLinks';

// Loader Component
const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 9) + 4;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400); // brief hold at 100%
          return 100;
        }
        return next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 bg-[#030303] z-[99999] flex flex-col items-center justify-center"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Glowing loader wheel */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
          className="w-14 h-14 rounded-full border border-purple-500/20 border-t-[#3B82F6] border-r-[#06B6D4] shadow-[0_0_25px_rgba(139,92,246,0.2)]"
        />
        
        <div className="flex flex-col items-center gap-1.5 font-space select-none">
          <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase">
            Om Kale &bull; Portfolio
          </span>
          <span className="text-2xl font-bold bg-gradient-to-r from-white via-slate-300 to-[#8B5CF6] bg-clip-text text-transparent">
            {progress}%
          </span>
        </div>

        {/* Loading track */}
        <div className="w-44 h-[2px] bg-white/5 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] rounded-full transition-all duration-100" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  const sections = ['home', 'about', 'skills', 'projects', 'resume', 'contact'];

  // Scroll active state listener
  useEffect(() => {
    if (loading) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 280; // offset top boundary

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // navbar offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    setActiveSection('home');
  };

  return (
    <ReactLenis root>


      {/* Scroll indicator line */}
      <ScrollProgress />

      {/* Loading sequence overlay */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen bg-[#030303] text-white overflow-hidden flex flex-col justify-between">
          
          {/* Studio Aura & Particle background */}
          <CanvasBackground />

          {/* Sticky Header */}
          <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

          {/* Vertical side floating socials */}
          <SocialLinks />

          {/* Content sections */}
          <main className="flex-grow">
            <Hero onNavClick={handleNavClick} />
            <About />
            <Skills />
            <Projects />
            <Resume />
            <Contact />
          </main>

          {/* Site Footer */}
          <Footer onScrollToTop={handleScrollToTop} />
        </div>
      )}
    </ReactLenis>
  );
};

export default App;
