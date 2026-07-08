import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const SocialLinks: React.FC = () => {
  const socials = [
    {
      Icon: FaGithub,
      url: 'https://github.com',
      label: 'GitHub',
      color: 'hover:text-[#3B82F6] hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]'
    },
    {
      Icon: FaLinkedin,
      url: 'https://linkedin.com',
      label: 'LinkedIn',
      color: 'hover:text-[#8B5CF6] hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]'
    },
    {
      Icon: FaEnvelope,
      url: 'mailto:om.kale@email.com',
      label: 'Email',
      color: 'hover:text-[#06B6D4] hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]'
    }
  ];

  return (
    <div className="fixed bottom-0 left-8 z-40 hidden lg:flex flex-col items-center gap-6">
      {/* Icon List */}
      <div className="flex flex-col gap-5">
        {socials.map((social, index) => (
          <motion.a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            title={social.label}
            whileHover={{ y: -4, scale: 1.15 }}
            className={`p-2.5 rounded-xl border border-white/5 bg-white/[0.02] text-slate-400 transition-all duration-300 flex items-center justify-center clickable ${social.color}`}
          >
            <social.Icon size={18} />
          </motion.a>
        ))}
      </div>

      {/* Decorative vertical grounding line */}
      <div className="w-[1px] h-24 bg-gradient-to-b from-white/10 to-transparent" />
    </div>
  );
};
export default SocialLinks;
