import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, LayoutTemplate, LineChart, Sparkles, UserCheck, BookOpen, Fingerprint } from 'lucide-react';

interface PreviewProps {
  onEnter: () => void;
}

const icons = [
  { icon: Code2, delay: 0.1, pos: { x: -80, y: -80 } },
  { icon: LayoutTemplate, delay: 0.2, pos: { x: 80, y: -60 } },
  { icon: LineChart, delay: 0.3, pos: { x: 100, y: 60 } },
  { icon: UserCheck, delay: 0.4, pos: { x: -60, y: 80 } },
  { icon: BookOpen, delay: 0.5, pos: { x: 0, y: -110 } },
  { icon: Fingerprint, delay: 0.6, pos: { x: 0, y: 110 } },
  { icon: Sparkles, delay: 0.7, pos: { x: -120, y: 0 } },
];

export const SkillsPreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative cursor-pointer group" onClick={onEnter}>
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Core */}
        <div className="absolute z-20 w-32 h-32 rounded-full ink-panel flex flex-col items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.9)] animate-gentle-pulse">
          <div className="text-2xl font-bold ink-text tracking-widest uppercase">GROWTH</div>
          <div className="text-xs text-slate-500 mt-1 tracking-widest">SKILLS</div>
        </div>

        {/* Floating Icons */}
        {icons.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{ x: item.pos.x, y: item.pos.y, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 12, delay: item.delay }}
              className="absolute z-10 w-12 h-12 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-center text-slate-600"
            >
              <Icon className="w-5 h-5" />
            </motion.div>
          );
        })}
        
        {/* Connecting Lines (Simulated with simple SVG) */}
        <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-30" viewBox="0 0 256 256">
          <circle cx="128" cy="128" r="80" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" className="animate-spin-slow" />
          <circle cx="128" cy="128" r="110" fill="none" stroke="#94a3b8" strokeWidth="0.5" className="animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '40s' }} />
        </svg>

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
