import React, { useState } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleContactClick = () => {
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setFormSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setFormSubmitted(false);
      setEmail('');
      setMessage('');
    }, 2200);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip select-none">
      
      {/* 1. Page Sections in sequence */}
      <HeroSection onContactClick={handleContactClick} />
      
      <MarqueeSection />
      
      <AboutSection onContactClick={handleContactClick} />
      
      <ServicesSection />
      
      <ProjectsSection />

      {/* 2. Unified Footer */}
      <footer className="w-full bg-[#0C0C0C] py-6 px-6 text-center text-xs uppercase tracking-widest text-[#D7E2EA]/30 border-t border-[#D7E2EA]/5">
        <p>© {new Date().getFullYear()} Nuel -- 3D Creator. All rights reserved.</p>
      </footer>

      {/* 3. Interactive Premium Glassmorphic Contact Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#0C0C0C]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-[#0C0C0C]/90 border-2 border-[#D7E2EA]/20 rounded-[30px] p-6 sm:p-8 md:p-10 shadow-[0_20px_60px_rgba(181,1,167,0.15)] overflow-hidden z-10"
            >
              {/* Outer decorative neon glows */}
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#B600A8]/20 blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-[#7621B0]/20 blur-[60px] pointer-events-none" />

              {/* Close button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-[#D7E2EA]/60 hover:text-[#D7E2EA] hover:bg-[#D7E2EA]/10 p-2 rounded-full transition-all duration-200 cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Form state handling */}
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="flex flex-col text-left">
                  <h3 className="hero-heading text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2">
                    Let&apos;s Connect
                  </h3>
                  <p className="text-sm text-[#D7E2EA]/60 mb-6 uppercase tracking-wider font-light">
                    Collaborate on bespoke 3D modeling and rendering projects
                  </p>

                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#0C0C0C]/50 border-2 border-[#D7E2EA]/20 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#B600A8] focus:outline-none transition-colors duration-200 mb-5"
                  />

                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium mb-2">
                    Project details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your 3D modeling, rendering, or web layout concept..."
                    className="w-full bg-[#0C0C0C]/50 border-2 border-[#D7E2EA]/20 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#B600A8] focus:outline-none transition-colors duration-200 mb-6 resize-none"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-full font-medium uppercase tracking-widest text-white transition-all duration-300 hover:opacity-90 active:scale-95 py-3.5 text-xs sm:text-sm cursor-pointer border border-white/20 shadow-[inset_4px_4px_12px_#7721B1]"
                    style={{
                      background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    }}
                  >
                    Send Inquiry
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#B600A8]/20 border-2 border-[#B600A8] flex items-center justify-center text-[#B600A8] mb-6">
                    <Check size={32} strokeWidth={2.5} />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black uppercase text-[#D7E2EA] tracking-tight mb-2">
                    Inquiry Sent!
                  </h4>
                  <p className="text-sm text-[#D7E2EA]/60 uppercase tracking-widest font-light">
                    Nuel will respond to your brief shortly.
                  </p>
                </motion.div>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
