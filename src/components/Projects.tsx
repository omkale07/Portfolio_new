import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

interface Project {
  title: string;
  description: string;
  role?: string;
  tech: string[];
  github: string;
  live: string;
  featured?: boolean;
  illustration: React.ReactNode;
}

// 3D Tilt Card wrapper using Framer Motion
const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize coordinates to [-0.5, 0.5]
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`glass-panel rounded-2xl overflow-hidden border border-white/[0.04] bg-[#0c0c12]/30 glow-card ${className}`}
    >
      <div style={{ transform: 'translateZ(20px)' }}>{children}</div>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'NextHire',
      description: 'Nexthire is a modern job search platform designed to bridge the gap between students and recruiters. The platform provides a seamless experience for users to explore, apply, and manage job opportunities.',
       tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
      github: 'https://github.com/omkale07/NextHire.git',
      live: 'https://next-hire-lyart.vercel.app/',
      illustration: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="200" fill="#0c0c17"/>
          <circle cx="200" cy="100" r="120" fill="url(#news-radial)" opacity="0.12" />
          {/* Headline Grid Layout */}
          <rect x="80" y="40" width="240" height="120" rx="8" fill="#121225" stroke="#06B6D4" strokeWidth="1" strokeOpacity="0.3" />
          {/* Mini News grid slots */}
          <rect x="95" y="55" width="80" height="50" rx="4" fill="#1d1d3d" />
          <line x1="95" y1="120" x2="175" y2="120" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
          <line x1="95" y1="135" x2="160" y2="135" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>

          <line x1="190" y1="58" x2="300" y2="58" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
          <line x1="190" y1="72" x2="280" y2="72" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
          <line x1="190" y1="86" x2="295" y2="86" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
          <line x1="190" y1="100" x2="250" y2="100" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
          <defs>
            <radialGradient id="news-radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" transform="translate(200 100) rotate(90) scale(120)">
              <stop stopColor="#06B6D4"/>
              <stop offset="1" stopColor="#3B82F6" stopOpacity="0"/>
            </radialGradient>
          </defs>
        </svg>
      )
    },
    {
      title: 'Shelf-Story',
      description: 'Shelf & Story is a modern book library platform designed for readers who want to discover, buy, and enjoy books seamlessly. With a clean interface and engaging features, it allows users to browse collections, read reviews, and stay inspired by stories that matter.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
      github: 'https://github.com/omkale07/Shelf-Story.git',
      live: 'https://omkale07.github.io/Shelf-Story/',
      featured: true,
      illustration: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="200" fill="#0c0c17"/>
          <circle cx="200" cy="100" r="120" fill="url(#minddrop-radial)" opacity="0.15" />
          <g filter="url(#glow-filter)">
            {/* Note mockup cards */}
            <rect x="70" y="45" width="130" height="110" rx="10" fill="#121225" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.4" />
            <rect x="200" y="65" width="130" height="110" rx="10" fill="#181835" stroke="#8B5CF6" strokeWidth="1" strokeOpacity="0.4" />
            {/* Mock markdown notes detail */}
            <line x1="90" y1="70" x2="150" y2="70" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
            <line x1="90" y1="90" x2="170" y2="90" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            <line x1="90" y1="110" x2="130" y2="110" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>

            <line x1="220" y1="90" x2="280" y2="90" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
            <line x1="220" y1="110" x2="300" y2="110" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            
            {/* Folder tab */}
            <path d="M70 45 L100 45 L110 55 L200 55" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.4" fill="none" />
          </g>
          <defs>
            <radialGradient id="minddrop-radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" transform="translate(200 100) rotate(90) scale(120)">
              <stop stopColor="#3B82F6"/>
              <stop offset="1" stopColor="#8B5CF6" stopOpacity="0"/>
            </radialGradient>
            <filter id="glow-filter" x="0" y="0" width="400" height="200" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#8B5CF6" floodOpacity="0.15"/>
            </filter>
          </defs>
        </svg>
      )
    },
    {
      title: 'Mini-Redis',
      description: 'Built a Redis-like in-memory key-value store in C++ supporting SET, GET, DEL, and EXPIRE commands using hashing for O(1) operations and efficient command parsing.',
      tech: ['C++'],
      github: 'https://github.com/omkale07/mini-redis.git',
      live: '#',
      illustration: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="200" fill="#0c0c17"/>
          <circle cx="200" cy="100" r="120" fill="url(#fit-radial)" opacity="0.15" />
          {/* Dashboard ring and charts */}
          <circle cx="160" cy="100" r="40" stroke="#1d1d3d" strokeWidth="6" fill="none" />
          <circle cx="160" cy="100" r="40" stroke="url(#fit-ring-gradient)" strokeWidth="6" strokeDasharray="180 250" strokeLinecap="round" fill="none" />
          {/* Progress grid right */}
          <rect x="230" y="60" width="80" height="32" rx="6" fill="#121225" stroke="#8B5CF6" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="242" y1="76" x2="298" y2="76" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
          <rect x="230" y="105" width="80" height="32" rx="6" fill="#121225" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="242" y1="121" x2="280" y2="121" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
          <defs>
            <radialGradient id="fit-radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" transform="translate(200 100) rotate(90) scale(120)">
              <stop stopColor="#8B5CF6"/>
              <stop offset="1" stopColor="#06B6D4" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="fit-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      title: 'Ratify',
      description: 'Ratify is a full-stack, multi-role store rating platform where users discover and rate stores from 1–5 stars.It features JWT authentication with bcrypt password hashing, role-based access for Admin, User, and Store Owner, plus dynamic search, filter, sort, and dashboard analytics for each role.',
      role: 'Frontend Developer',
      tech: ['React', 'Node.js', 'Express.js', 'Tailwind CSS', 'MySQL'],
      github: 'https://github.com/omkale07/Ratify.git',
      live: 'https://ratify-five.vercel.app/login',
      illustration: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="200" fill="#0c0c17"/>
          <circle cx="200" cy="100" r="120" fill="url(#tb-radial)" opacity="0.15" />
          {/* Abstract Scan/Grid */}
          <path d="M120 70 C140 30, 160 30, 180 70 C180 90, 180 110, 180 130 C160 170, 140 170, 120 130 Z" stroke="#3B82F6" strokeWidth="2" strokeOpacity="0.4" fill="none"/>
          <path d="M280 70 C260 30, 240 30, 220 70 C220 90, 220 110, 220 130 C240 170, 260 170, 280 130 Z" stroke="#3B82F6" strokeWidth="2" strokeOpacity="0.4" fill="none"/>
          {/* Scanning glow bar */}
          <line x1="80" y1="95" x2="320" y2="95" stroke="#06B6D4" strokeWidth="2" strokeOpacity="0.8" />
          <line x1="80" y1="95" x2="320" y2="95" stroke="#06B6D4" strokeWidth="6" strokeOpacity="0.2" />
          <defs>
            <radialGradient id="tb-radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" transform="translate(200 100) rotate(90) scale(120)">
              <stop stopColor="#3B82F6"/>
              <stop offset="1" stopColor="#06B6D4" stopOpacity="0"/>
            </radialGradient>
          </defs>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 18
      }
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden z-10">
      {/* Dynamic ambient blobs */}
      <div className="absolute top-[30%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-radial from-[#3B82F6]/5 to-transparent blur-[120px] pointer-events-none" />

      <Container>
        <SectionTitle 
          title="Selected Projects" 
          subtitle="Work" 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants} className="group">
              <TiltCard className="h-full flex flex-col justify-between">
                {/* Project Header image area */}
                <div className="relative h-48 overflow-hidden bg-[#0c0c17] border-b border-white/[0.04]">
                  {project.illustration}
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 text-[10px] font-bold uppercase tracking-wider font-space">
                      <Sparkles size={10} className="animate-spin" />
                      Featured
                    </div>
                  )}
                  {project.role && (
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full border border-[#06B6D4]/20 bg-[#06B6D4]/10 text-[#06B6D4] text-[10px] font-bold uppercase tracking-wider font-space">
                      {project.role}
                    </div>
                  )}
                </div>

                {/* Project Body */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl md:text-2xl font-space font-bold text-white mb-2.5 transition-colors group-hover:text-[#3B82F6]">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 font-inter text-sm sm:text-base leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t, idx) => (
                        <span 
                          key={idx} 
                          className="text-[11px] font-medium tracking-wide font-space text-slate-400 bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-md"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-4 border-t border-white/[0.04] pt-5">
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider font-space text-slate-400 hover:text-white transition-colors clickable py-1"
                      >
                        <FaGithub size={16} />
                        GitHub
                      </a>
                      <a 
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider font-space text-[#3B82F6] hover:text-[#5294f8] transition-colors clickable py-1"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
export default Projects;
