import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  
  // Field values and focus states
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  // Status feedback states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFocus = (field: string) => setFocusedField(field);
  const handleBlur = (field: string) => {
    if (!formState[field as keyof typeof formState]) {
      setFocusedField(null);
    } else {
      setFocusedField(null); // Keep floating state but remove active focus coloring
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setError('Please fill in all fields before sending.');
      return;
    }

    setError(null);
    setLoading(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_placeholder';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_placeholder';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder';

    // If environment variables are placeholder defaults, run simulated fallback
    if (serviceId === 'service_placeholder' || templateId === 'template_placeholder' || publicKey === 'public_key_placeholder') {
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
        setFormState({ name: '', email: '', message: '' });
        
        // Hide success message after 4s
        setTimeout(() => setSuccess(false), 4000);
      }, 1800);
      return;
    }

    try {
      if (formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        setSuccess(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err: any) {
      console.error(err);
      setError('Something went wrong. Please check your credentials or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const labelStyles = (field: string) => {
    const hasValue = formState[field as keyof typeof formState].length > 0;
    const isFocused = focusedField === field;
    
    if (isFocused || hasValue) {
      return 'translate-y-[-24px] scale-[0.8] text-[#3B82F6] text-glow-blue';
    }
    return 'translate-y-0 scale-100 text-slate-500';
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden z-10">
      {/* Background glow in center */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[45vw] h-[45vw] rounded-full bg-radial from-[#06B6D4]/5 to-transparent blur-[120px] pointer-events-none" />

      <Container>
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Contact" 
          align="center"
        />

        <div className="max-w-xl mx-auto w-full relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="glass-panel rounded-3xl p-8 border border-white/[0.05] bg-[#0c0c12]/30 shadow-2xl relative glow-card"
          >
            {/* Form Interface */}
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8 text-left">
              {/* Name Field */}
              <div className="relative flex flex-col pt-3">
                <label 
                  htmlFor="name" 
                  className={`absolute left-0 top-6 transition-all duration-300 pointer-events-none font-space font-medium text-sm tracking-wider select-none origin-left ${labelStyles('name')}`}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={() => handleBlur('name')}
                  className="bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#3B82F6] focus:shadow-[0_1px_0_0_#3B82F6] py-2 w-full font-inter text-sm text-white outline-none transition-all duration-300"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="relative flex flex-col pt-3">
                <label 
                  htmlFor="email" 
                  className={`absolute left-0 top-6 transition-all duration-300 pointer-events-none font-space font-medium text-sm tracking-wider select-none origin-left ${labelStyles('email')}`}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={() => handleBlur('email')}
                  className="bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#3B82F6] focus:shadow-[0_1px_0_0_#3B82F6] py-2 w-full font-inter text-sm text-white outline-none transition-all duration-300"
                  required
                />
              </div>

              {/* Message Field */}
              <div className="relative flex flex-col pt-3">
                <label 
                  htmlFor="message" 
                  className={`absolute left-0 top-6 transition-all duration-300 pointer-events-none font-space font-medium text-sm tracking-wider select-none origin-left ${labelStyles('message')}`}
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  className="bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#3B82F6] focus:shadow-[0_1px_0_0_#3B82F6] py-2 w-full font-inter text-sm text-white outline-none transition-all duration-300 resize-none"
                  required
                />
              </div>

              {/* Submit Error Display */}
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 text-rose-500 text-xs font-medium font-space bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl"
                  >
                    <AlertCircle size={14} />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="relative mt-4 flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-semibold tracking-wider font-space text-sm text-white bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 overflow-hidden group clickable cursor-pointer"
              >
                {/* Glowing hover accent */}
                <span className="absolute inset-0 bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md scale-105" />
                <span className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out skew-x-12" />

                <span className="relative z-10 flex items-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Success Overlay Checkmark Animation */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#0c0c12]/95 backdrop-blur-md rounded-3xl z-30 flex flex-col items-center justify-center p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle2 size={56} className="text-[#06B6D4] mb-4 text-glow-cyan" />
                  </motion.div>
                  <motion.h4
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-space font-bold text-xl text-white mb-2"
                  >
                    Message Sent Successfully!
                  </motion.h4>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-400 font-inter text-sm max-w-xs"
                  >
                    Thank you for reaching out. I've received your email and will get back to you as soon as possible.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
export default Contact;
