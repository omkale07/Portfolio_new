import React from 'react';
import { motion } from 'framer-motion';
import { Download, GraduationCap, Briefcase, FileText } from 'lucide-react';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';

export const Resume: React.FC = () => {
  const education = [
    {
      degree: 'Bachelor of Engineering in Information Technology',
      institution: 'Sant Gadge Baba University Amravati',
      duration: '2021 - 2025',
      summary: 'Specialized in Core Software Engineering, Database Systems, Object-Oriented Programming, and Web Architectures. Maintained excellent academic standing.'
    }
  ];

  const experience = [
    {
      role: 'Web Developer (Intern)',
      organization: 'HexSoftware',
      duration: '2025',
      summary: 'Completed a Web Development internship, where I designed and developed responsive web interfaces using HTML, CSS, JavaScript, and Bootstrap. Gained practical experience in building user-friendly websites, implementing modern UI components, and following industry-standard development practices.'
    },
   {
    role: 'Software Developer (Intern)',
    organization: 'Innoway Technologies',
    duration: '2026 - Present',
    summary: 'Developing and maintaining dynamic web applications using PHP, MySQL, JavaScript, Bootstrap, HTML, and CSS. Collaborating on client projects by implementing new features, fixing bugs, optimizing performance, and building responsive, database-driven web solutions.'
  }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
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
        stiffness: 90,
        damping: 16
      }
    }
  };

  return (
    <section id="resume" className="py-24 relative overflow-hidden z-10">
      {/* Background glow effects */}
      <div className="absolute top-[40%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-radial from-[#8B5CF6]/5 to-transparent blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[35vw] h-[35vw] rounded-full bg-radial from-[#3B82F6]/5 to-transparent blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle 
          title="Career & Education" 
          subtitle="Resume" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Education & Experience */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 flex flex-col gap-10 text-left"
          >
            {/* Brief Summary */}
            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <h3 className="font-space font-semibold text-lg text-white tracking-wide uppercase">
                Career Summary
              </h3>
              <p className="text-slate-400 font-inter leading-relaxed text-sm sm:text-base">
                Recent Information Technology graduate and Full Stack Developer with a strong passion for building modern, responsive, and scalable web applications. Skilled in React, JavaScript, Node.js, Express.js, PHP, MySQL, and MongoDB, with hands-on experience developing real-world web solutions. Eager to contribute technical expertise, problem-solving abilities, and a continuous learning mindset to innovative development teams.
              </p>
            </motion.div>

            {/* Education Block */}
            <motion.div variants={itemVariants} className="flex flex-col gap-6">
              <div className="flex items-center gap-3 border-b border-white/[0.05] pb-3">
                <div className="p-2 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6]">
                  <GraduationCap size={18} />
                </div>
                <h3 className="font-space font-semibold text-lg text-white tracking-wide uppercase">
                  Education
                </h3>
              </div>

              {education.map((edu, idx) => (
                <div key={idx} className="flex flex-col gap-2 relative pl-4 border-l border-white/[0.05]">
                  <div className="absolute top-1.5 -left-[5px] w-2.5 h-2.5 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6]" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-space font-semibold text-white text-base sm:text-lg">
                      {edu.degree}
                    </h4>
                    <span className="text-xs font-semibold tracking-wider font-space text-slate-500 whitespace-nowrap">
                      {edu.duration}
                    </span>
                  </div>
                  <h5 className="font-space text-xs sm:text-sm text-[#06B6D4] font-medium">
                    {edu.institution}
                  </h5>
                  <p className="text-slate-400 font-inter text-xs sm:text-sm leading-relaxed mt-1">
                    {edu.summary}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Experience Block */}
            <motion.div variants={itemVariants} className="flex flex-col gap-6">
              <div className="flex items-center gap-3 border-b border-white/[0.05] pb-3">
                <div className="p-2 rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6]">
                  <Briefcase size={18} />
                </div>
                <h3 className="font-space font-semibold text-lg text-white tracking-wide uppercase">
                  Experience
                </h3>
              </div>

              <div className="flex flex-col gap-8">
                {experience.map((exp, idx) => (
                  <div key={idx} className="flex flex-col gap-2 relative pl-4 border-l border-white/[0.05]">
                    <div className="absolute top-1.5 -left-[5px] w-2.5 h-2.5 rounded-full bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="font-space font-semibold text-white text-base sm:text-lg">
                        {exp.role}
                      </h4>
                      <span className="text-xs font-semibold tracking-wider font-space text-slate-500 whitespace-nowrap">
                        {exp.duration}
                      </span>
                    </div>
                    <h5 className="font-space text-xs sm:text-sm text-[#06B6D4] font-medium">
                      {exp.organization}
                    </h5>
                    <p className="text-slate-400 font-inter text-xs sm:text-sm leading-relaxed mt-1">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Visual Preview Card & Download Button */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 w-full flex flex-col items-center gap-8 z-10"
          >
            {/* Premium Document Mockup Card */}
            <div className="relative w-full max-w-sm aspect-[1/1.4] glass-panel rounded-2xl p-6 border border-white/[0.05] shadow-2xl bg-[#0c0c12]/30 flex flex-col justify-between text-left group overflow-hidden glow-card">
              
              {/* Document Header Mockup */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white font-space font-bold text-xs shadow-md">
                      OK
                    </div>
                    <div>
                      <h4 className="font-space font-bold text-white text-xs tracking-wider">OM KALE</h4>
                      <p className="text-[9px] font-space text-[#06B6D4] tracking-widest uppercase">Full Stack Developer</p>
                    </div>
                  </div>
                  <FileText size={16} className="text-slate-600" />
                </div>
                
                {/* Horizontal line divider */}
                <div className="h-[1px] w-full bg-white/[0.05]" />

                {/* Mock text lines representing sections */}
                <div className="flex flex-col gap-2.5 mt-2">
                  <div className="w-16 h-2 rounded bg-purple-500/20" />
                  <div className="flex flex-col gap-1.5">
                    <div className="w-full h-1.5 rounded bg-slate-700/40" />
                    <div className="w-5/6 h-1.5 rounded bg-slate-700/40" />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 mt-4">
                  <div className="w-20 h-2 rounded bg-blue-500/20" />
                  <div className="flex flex-col gap-1.5">
                    <div className="w-full h-1.5 rounded bg-slate-700/40" />
                    <div className="w-4/5 h-1.5 rounded bg-slate-700/40" />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 mt-4">
                  <div className="w-24 h-2 rounded bg-cyan-500/20" />
                  <div className="flex flex-col gap-1.5">
                    <div className="w-11/12 h-1.5 rounded bg-slate-700/40" />
                    <div className="w-full h-1.5 rounded bg-slate-700/40" />
                  </div>
                </div>
              </div>

              {/* Mock footer contacts */}
              <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 border-t border-white/[0.04] pt-4">
                <span>okale753@gmail.com</span>
                <span>Pune, IN</span>
              </div>

              {/* Hover Trigger Overlay */}
              <div className="absolute inset-0 bg-[#030303]/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-20">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a 
                    href="/om_kale_resume.pdf"
                    download="Om_Kale_Resume.pdf"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B82F6] hover:bg-blue-600 text-white font-space text-xs font-semibold tracking-wider transition-colors shadow-lg shadow-blue-500/20 pointer-events-auto clickable"
                  >
                    <Download size={14} />
                    Download PDF
                  </a>
                </motion.div>
                <span className="text-[10px] font-space text-slate-400 select-none">
                  File Size: 100 KB
                </span>
              </div>
            </div>

            {/* Direct button beneath preview */}
            <Button 
              variant="secondary" 
              href="/om_kale_resume.pdf"
              download="Om_Kale_Resume.pdf"
              className="gap-2 group shadow-xl shadow-purple-500/10"
            >
              <Download size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              Download Full Resume
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
export default Resume;
