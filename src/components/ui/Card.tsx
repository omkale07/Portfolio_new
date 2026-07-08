import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  liftOnHover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glowOnHover = true,
  liftOnHover = true,
  onClick
}) => {
  return (
    <motion.div
      onClick={onClick}
      className={`glass-panel rounded-2xl p-6 ${glowOnHover ? 'glow-card' : ''} ${onClick ? 'clickable cursor-pointer' : ''} ${className}`}
      whileHover={liftOnHover ? {
        y: -6,
        backgroundColor: 'rgba(18, 18, 28, 0.55)',
        borderColor: 'rgba(139, 92, 246, 0.25)',
      } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {children}
    </motion.div>
  );
};
export default Card;
