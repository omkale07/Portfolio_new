import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Container from './ui/Container';

interface FooterProps {
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  return (
    <footer className="relative py-10 border-t border-white/[0.04] bg-[#030303] overflow-hidden z-10">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <div className="text-left">
          
        </div>

        {/* Signature */}
        <div>
          {/* <p className="font-space text-xs text-slate-600 tracking-widest uppercase">
          
          </p> */}
        </div>

        {/* Back To Top Button */}
        <motion.button
          onClick={onScrollToTop}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] text-slate-400 hover:text-white transition-all duration-300 clickable cursor-pointer flex items-center justify-center"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </motion.button>
      </Container>
    </footer>
  );
};
export default Footer;
