import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PreviewProps {
  onEnter: () => void;
}

export const ProfilePreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative cursor-pointer group" onClick={onEnter}>
      {/* Pull-out image effect */}
      <div className="relative w-64 h-80">
        {/* Sleeve */}
        <div className="absolute inset-0 ink-panel z-10 flex flex-col items-center justify-center overflow-hidden">
          <div className="text-3xl font-bold ink-text tracking-widest uppercase">YULIN</div>
          <div className="text-sm text-slate-500 mt-2 tracking-widest">PROFILE</div>
          {/* A cutout window or just a transparent panel */}
        </div>

        {/* The pulling out image */}
        <motion.div
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -100, x: 60, rotate: 10, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.2 }}
          className="absolute inset-0 z-0 rounded-2xl overflow-hidden border-2 border-white/50 shadow-2xl"
        >
          <img src="/images/21.jpg" alt="Profile" className="w-full h-full object-cover" />
        </motion.div>

        {/* Second image pulling out */}
        <motion.div
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: 60, x: -60, rotate: -15, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.4 }}
          className="absolute inset-0 z-0 rounded-2xl overflow-hidden border-2 border-white/50 shadow-2xl"
        >
          <img src="/images/sport.jpg" alt="Profile 2" className="w-full h-full object-cover" />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-10 flex items-center gap-2 text-slate-700 font-bold uppercase tracking-widest"
      >
        <span>Click to Enter</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.div>
    </div>
  );
};
