import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PreviewProps {
  onEnter: () => void;
}

export const AwardsPreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative cursor-pointer group" onClick={onEnter}>
      <div className="relative w-72 h-48">
        
        {/* Center */}
        <div className="absolute inset-0 z-30 ink-panel flex flex-col items-center justify-center">
          <div className="text-3xl font-bold ink-text tracking-widest uppercase">AWARDS</div>
          <div className="text-sm text-slate-500 mt-2 tracking-widest">HONORS</div>
        </div>

        {/* Fan out images */}
        <motion.div
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: -60, x: -100, rotate: -15, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.1 }}
          className="absolute inset-0 z-20 rounded-xl overflow-hidden border-2 border-white/60 shadow-xl"
        >
          <img src="/images/english.jpg" alt="Award 1" className="w-full h-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: -80, x: 80, rotate: 20, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.2 }}
          className="absolute inset-0 z-10 rounded-xl overflow-hidden border-2 border-white/60 shadow-xl"
        >
          <img src="/images/计算机设计大赛-1.jpg" alt="Award 2" className="w-full h-full object-cover" />
        </motion.div>
        
        <motion.div
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: 80, x: -80, rotate: -25, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.3 }}
          className="absolute inset-0 z-10 rounded-xl overflow-hidden border-2 border-white/60 shadow-xl"
        >
          <img src="/images/sport.jpg" alt="Award 3" className="w-full h-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: 60, x: 100, rotate: 10, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.4 }}
          className="absolute inset-0 z-0 rounded-xl overflow-hidden border-2 border-white/60 shadow-xl"
        >
          <img src="/images/思想理论.jpg" alt="Award 4" className="w-full h-full object-cover" />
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
