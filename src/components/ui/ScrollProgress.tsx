import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Create a spring-dampened value from scroll position for premium feel
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] z-[9999] origin-left pointer-events-none"
      style={{ scaleX }}
    />
  );
};
export default ScrollProgress;
