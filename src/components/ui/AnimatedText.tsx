import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  el?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  once?: boolean;
  type?: 'reveal' | 'typewriter';
  speed?: number; // character typing speed in ms
  delay?: number; // delay before starting in seconds
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  el: Wrapper = 'p',
  className = '',
  once = true,
  type = 'reveal',
  speed = 60,
  delay = 0
}) => {
  const [displayedText, setDisplayedText] = useState('');
  
  // Handlers for typewriter effect
  useEffect(() => {
    if (type !== 'typewriter') return;
    
    let timer: number;
    const startTimeout = window.setTimeout(() => {
      let index = 0;
      const typeNextChar = () => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index));
          index++;
          timer = window.setTimeout(typeNextChar, speed);
        }
      };
      typeNextChar();
    }, delay * 1000);

    return () => {
      window.clearTimeout(startTimeout);
      window.clearTimeout(timer);
    };
  }, [text, type, speed, delay]);

  if (type === 'typewriter') {
    return (
      <Wrapper className={className}>
        {displayedText}
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
          className="inline-block w-[2px] h-[1.1em] ml-1 bg-[#3B82F6] align-middle"
        />
      </Wrapper>
    );
  }

  // Word-by-word reveal effect
  const words = text.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay
      }
    }
  };

  const childVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      transition: {
        type: 'spring' as const,
        damping: 14,
        stiffness: 100
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 14,
        stiffness: 100
      }
    }
  };

  return (
    <Wrapper className={className}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once }}
        className="inline-block"
      >
        {words.map((word, idx) => (
          <span key={idx} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              variants={childVariants}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Wrapper>
  );
};
export default AnimatedText;
