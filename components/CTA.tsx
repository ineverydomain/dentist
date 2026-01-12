import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center bg-white relative overflow-hidden">
      {/* Subtle Glow Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(224,242,241,0.5)_0%,rgba(255,255,255,0)_70%)] pointer-events-none"></div>

      <motion.div
        className="relative z-10 interactive"
        whileHover="hover"
        initial="initial"
      >
        <motion.button
          variants={{
            initial: {
              scale: 1,
              boxShadow: '0 20px 60px rgba(0,137,123,0.1)',
            },
            hover: {
              scale: 1.05,
              boxShadow: '0 40px 100px rgba(0,137,123,0.3)',
            }
          }}
          transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center bg-gradient-to-br from-[#00897B] to-[#004D40] relative overflow-hidden group"
        >
          {/* Animated Gradient Overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-[#004D40] to-[#00897B] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
          />
          
          {/* Ripple Pulse */}
          <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-[#E0F2F1] group-hover:animate-none"></div>

          <span className="relative z-10 font-serif text-2xl md:text-3xl text-white tracking-tight group-hover:tracking-wide transition-all duration-500">
            Book Your Visit
          </span>
        </motion.button>
      </motion.div>

      <div className="mt-12 text-center opacity-60">
        <p className="font-sans text-xs uppercase tracking-[0.2em] mb-2 text-[#004D40]">Emergency care available 24/7</p>
        <p className="font-sans text-xs text-[#00897B]">Seattle, WA</p>
      </div>
    </section>
  );
};

export default CTA;