import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Download } from 'lucide-react';
import Container from './ui/Container';
import Button from './ui/Button';
import AnimatedText from './ui/AnimatedText';

interface HeroProps {
  onNavClick: (section: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavClick }) => {
  const codeSnippet = `const developer = {
  name: "Om Kale",
  role: "Full Stack Developer",
  location: "Pune, India",
  skills: {
    frontend: ["React", "TypeScript", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "MongoDB"],
    languages: ["C", "C++", "JavaScript"],
    tools: ["Git", "Postman", "Figma"]
  },
};`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 18
      }
    }
  };



  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
    >


      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left: Intro Text */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left z-10"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 text-xs font-semibold uppercase tracking-[0.15em] mb-6 font-space shadow-[0_0_15px_rgba(139,92,246,0.05)]"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              Available for Opportunities
            </motion.div>

            <motion.h3 
              variants={itemVariants}
              className="text-slate-400 text-base sm:text-lg font-space font-medium uppercase tracking-[0.25em] mb-2"
            >
              Hi, I'm
            </motion.h3>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl font-bold font-space text-white tracking-tight mb-4"
            >
              <span className="bg-gradient-to-r from-white via-slate-200 to-purple-400 bg-clip-text text-transparent">Om Kale</span>
            </motion.h1>

            <AnimatedText
              text="Full Stack Web Developer"
              type="typewriter"
              el="h2"
              speed={70}
              delay={1.2}
              className="text-2xl sm:text-3xl md:text-4xl font-space font-semibold bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent tracking-wide min-h-[48px] mb-6"
            />

            <motion.p 
              variants={itemVariants}
              className="text-slate-400 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-xl mb-8 font-inter"
            >
              I build modern, scalable and responsive web applications with exceptional user experiences.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Button 
                variant="primary" 
                onClick={() => onNavClick('projects')}
                className="gap-2.5 group"
              >
                View Projects
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button 
                variant="outline" 
                href="/om_kale_resume.pdf"
                onClick={(e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
                  e.preventDefault();
                  onNavClick('resume');
                }}
                className="gap-2.5"
              >
                Download Resume
                <Download size={16} className="text-purple-400" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Hero Right: Tech Code Terminal */}
          <motion.div 
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, type: 'spring', stiffness: 60 }}
            className="lg:col-span-5 w-full flex justify-center z-10"
          >
            <div className="relative w-full max-w-lg glass-panel rounded-2xl overflow-hidden border border-white/[0.05] shadow-2xl shadow-purple-500/5 glow-card">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.05] bg-[#0c0c12]/60">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#10B981]/80" />
                </div>
                <span className="font-space text-xs text-slate-500 tracking-wider">Profile.ts</span>
                <span className="w-8" />
              </div>
              {/* Terminal content */}
              <div className="p-6 font-mono text-[11px] sm:text-xs leading-relaxed text-slate-300 overflow-x-auto text-left bg-black/10">
                <pre className="whitespace-pre">
                  {codeSnippet.split('\n').map((line, index) => {
                    // Primitive highlighting logic for UI presentation
                    let highlighted = line;
                    if (line.includes('const')) {
                      highlighted = line.replace('const', '<span class="text-blue-400">const</span>');
                    }
                    if (line.includes('name:') || line.includes('role:') || line.includes('location:') || line.includes('passion:') || line.includes('skills:') || line.includes('languages:') || line.includes('frontend:') || line.includes('backend:') || line.includes('tools:')) {
                      const parts = line.split(':');
                      highlighted = `<span class="text-purple-400">${parts[0]}</span>:${parts.slice(1).join(':')}`;
                    }
                    return (
                      <div key={index} className="table-row">
                        <span className="table-cell text-slate-600 select-none pr-4 text-right w-6">{index + 1}</span>
                        <span className="table-cell" dangerouslySetInnerHTML={{ __html: highlighted }} />
                      </div>
                    );
                  })}
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-white transition-colors cursor-pointer"
        onClick={() => onNavClick('about')}
      >
        <span className="font-space text-xs tracking-[0.2em] uppercase select-none">Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-[#3B82F6]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
export default Hero;
