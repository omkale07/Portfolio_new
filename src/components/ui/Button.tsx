import React from 'react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../../hooks/useMagnetic';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  isMagnetic?: boolean;
  glow?: boolean;
  download?: string | boolean;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  isMagnetic = true,
  glow = true,
  download,
  target,
  rel
}) => {
  const { ref, x, y } = useMagnetic(0.22);

  const baseStyles = 'relative inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 select-none overflow-hidden group outline-none clickable cursor-pointer';
  
  const variants = {
    primary: 'bg-[#3B82F6] text-white hover:bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] border border-blue-400/20',
    secondary: 'bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] border border-purple-400/20',
    outline: 'border border-white/8 hover:border-purple-500/50 bg-white/[0.02] text-white hover:bg-white/[0.06]',
    ghost: 'text-white hover:bg-white/[0.05] border-none'
  };

  const elementRef = isMagnetic ? ref : null;

  const content = (
    <>
      {/* Background glow expansion (for primary/secondary) */}
      {glow && (variant === 'primary' || variant === 'secondary') && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md -z-10 scale-105" />
      )}
      
      {/* Premium ripple sweep effect */}
      <span className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out skew-x-12" />

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2 font-space tracking-wide">{children}</span>
    </>
  );

  const motionProps = isMagnetic ? {
    animate: { x, y },
    transition: { type: 'spring' as const, stiffness: 180, damping: 15, mass: 0.1 }
  } : undefined;

  return (
    <motion.div
      {...motionProps}
      className="inline-block"
    >
      {href ? (
        <a
          ref={elementRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          onClick={onClick}
          download={download}
          target={target}
          rel={rel}
          className={`${baseStyles} ${variants[variant]} ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          ref={elementRef as React.RefObject<HTMLButtonElement>}
          onClick={onClick}
          className={`${baseStyles} ${variants[variant]} ${className}`}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
};
export default Button;
