import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Rocket } from 'lucide-react';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import Card from './ui/Card';

export const About: React.FC = () => {
  const timelineItems = [
    {
      year: '2025',
      title: 'Recent Graduate',
      description: "Successfully completed a Bachelor's degree in Information Technology, building a strong foundation in computer science fundamentals, database management systems, and software engineering principles.",
      icon: GraduationCap,
      color: 'from-[#3B82F6] to-[#1D4ED8]'
    },
    {
      year: '2024',
      title: 'Academic Project',
      description: 'Worked as a Frontend Developer on advanced engineering projects, including a TB Detection model using X-Rays. Discovered a passion for solving real-world challenges.',
      icon: Rocket,
      color: 'from-[#06B6D4] to-[#0891B2]'
    },
    {
      year: '2026',
title: 'Software Developer(Intern)',
company: 'Innoway Technologies',
description: 'Developing and maintaining responsive web applications using PHP, MySQL, JavaScript, Bootstrap, and SQL. Collaborating with the team to build, customize, and optimize client websites while implementing new features, fixing bugs, and improving application performance.',
icon: Code,
color: 'from-[#8B5CF6] to-[#6D28D9]'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden z-10">
      {/* Subtle ambient light behind content */}
      <div className="absolute top-[20%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-radial from-[#8B5CF6]/5 to-transparent blur-[90px] pointer-events-none" />

      <Container>
        <SectionTitle 
          title="About Me" 
          subtitle="About" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col gap-6 text-left"
          >
            <h3 className="text-xl md:text-2xl font-space font-semibold text-white tracking-wide">
              I am a passionate <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">Full Stack Developer</span> dedicated to building clean, scalable, and responsive web applications.
            </h3>
            
            <p className="text-slate-400 font-inter leading-relaxed text-base md:text-lg">
              As a recent graduate, I have spent significant time refining my development skills, focusing heavily on modern JavaScript/TypeScript libraries, back-end API construction, and responsive design systems. I love the challenge of bridging beautiful interfaces with reliable backend logic.
            </p>
            
            <p className="text-slate-400 font-inter leading-relaxed text-base md:text-lg">
              I am a natural problem solver who approaches coding with architectural precision and a constant desire to learn. For me, web development isn't just about rendering pixels—it is about designing fluid, accessible, and high-performance digital products that solve actual issues and leave a lasting impression.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                <h4 className="text-2xl font-space font-bold text-[#3B82F6]">100%</h4>
                <p className="text-xs text-slate-500 font-space uppercase tracking-wider mt-1">Responsive Design</p>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                <h4 className="text-xl font-space font-bold text-[#8B5CF6] mt-0.5">Clean Code</h4>
                <p className="text-xs text-slate-500 font-space uppercase tracking-wider mt-1.5">Architecture & Standards</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Timeline */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative pl-6 sm:pl-8 border-l border-white/[0.05] ml-4 text-left"
          >
            {/* Timeline connection line highlight */}
            <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] opacity-40" />

            <div className="flex flex-col gap-8">
              {timelineItems.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="relative"
                >
                  {/* Glowing Node Indicator */}
                  <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-black border-[3px] border-slate-700 flex items-center justify-center`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>

                  <Card className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} text-white`}>
                          {React.createElement(item.icon, { size: 16 })}
                        </div>
                       <div>
            <h4 className="font-space font-semibold text-white text-base sm:text-lg">
              {item.title}
            </h4>

            {item.company && (
              <p className="text-sm text-[#06B6D4] font-medium">
                {item.company}
              </p>
            )}
          </div>
                      </div>
                      <span className="text-xs font-semibold tracking-wider font-space text-[#06B6D4] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/5">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-slate-400 font-inter text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
export default About;
