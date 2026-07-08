import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  align = 'left'
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15
      }
    }
  };

  const alignmentClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={`flex flex-col mb-10 md:mb-14 ${alignmentClass}`}
    >
      {subtitle && (
        <motion.span
          variants={itemVariants}
          className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#06B6D4] mb-2 text-glow-cyan font-space"
        >
          {subtitle}
        </motion.span>
      )}
      
      <motion.h2
        variants={itemVariants}
        className="text-3xl sm:text-4xl md:text-5xl font-bold font-space text-white tracking-tight"
      >
        {title}
      </motion.h2>
      
      <motion.div
        variants={itemVariants}
        className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] mt-3.5 rounded-full"
      />
    </motion.div>
  );
};
export default SectionTitle;
