import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma } from 'react-icons/fa';
import { 
  SiHtml5, SiCss, SiJavascript, SiTailwindcss, SiBootstrap, 
  SiExpress, SiMongodb, SiMysql, SiPostman, SiC, SiCplusplus 
} from 'react-icons/si';
import { TbCode, TbBinary } from 'react-icons/tb';
import { GrDatabase } from 'react-icons/gr';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

interface SkillItem {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: SkillItem[];
}

export const Skills: React.FC = () => {
  const skillData: SkillCategory[] = [
    {
      title: 'Frontend Development',
      icon: TbCode,
      skills: [
        { name: 'React', Icon: FaReact },
        { name: 'Tailwind CSS', Icon: SiTailwindcss },
        { name: 'HTML5', Icon: SiHtml5 },
        { name: 'CSS3', Icon: SiCss },
        { name: 'Bootstrap', Icon: SiBootstrap },
      ],
    },
    {
      title: 'Backend & Databases',
      icon: GrDatabase,
      skills: [
        { name: 'Node.js', Icon: FaNodeJs },
        { name: 'Express.js', Icon: SiExpress },
        { name: 'MongoDB', Icon: SiMongodb },
        { name: 'MySQL', Icon: SiMysql },
      ],
    },
    {
      title: 'Languages',
      icon: TbBinary,
      skills: [
        { name: 'JavaScript', Icon: SiJavascript },
        { name: 'C Language', Icon: SiC },
        { name: 'C++', Icon: SiCplusplus },
      ],
    },
    {
      title: 'Tools & Workflows',
      icon: TbCode,
      skills: [
        { name: 'Git', Icon: FaGitAlt },
        { name: 'GitHub', Icon: FaGithub },
        { name: 'VS Code', Icon: TbCode },
        { name: 'Postman', Icon: SiPostman },
      ],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 18,
      },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden z-10">
      {/* Subtle ambient light on the right */}
      <div className="absolute bottom-[20%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-radial from-[#06B6D4]/4 to-transparent blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle 
          title="Skills & Expertise" 
          subtitle="Stack" 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
        >
          {skillData.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={categoryVariants}
              className="glass-panel rounded-2xl p-6 flex flex-col h-full border border-white/[0.04] bg-[#0c0c12]/20"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/[0.04]">
                <div className="p-2 rounded-xl bg-purple-500/5 text-purple-400">
                  <category.icon className="text-lg" />
                </div>
                <h3 className="font-space font-semibold text-white text-base tracking-wider uppercase">
                  {category.title}
                </h3>
              </div>

              {/* Skills Tags wrap list */}
              <div className="flex flex-wrap gap-2.5 flex-grow content-start">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    whileHover={{ 
                      y: -2, 
                      borderColor: 'rgba(139, 92, 246, 0.3)', 
                      backgroundColor: 'rgba(139, 92, 246, 0.05)' 
                    }}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/5 bg-white/[0.015] text-slate-300 hover:text-white transition-all duration-300 cursor-default"
                  >
                    <skill.Icon className="text-sm text-slate-400 group-hover:text-white" />
                    <span className="font-space text-xs font-medium tracking-wide">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
export default Skills;
