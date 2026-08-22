import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PreviewProps {
  onEnter: () => void;
}

const words = [
  "Python", "Data Analysis", "Research", "Psychology",
  "FACS", "UI/UX", "Prototyping", "Interviews",
  "Agile", "Startups", "Experiment", "Statistics"
];

export const ExperiencePreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative cursor-pointer group overflow-hidden" onClick={onEnter}>
      {/* 3D Earth Text Sphere Simulation */}
      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Center element */}
        <div className="absolute z-10 w-24 h-24 rounded-full ink-panel flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.8)]">
          <span className="font-bold text-xl ink-text">NEXT</span>
        </div>

        {/* Orbiting text */}
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '30s' }}>
          {words.map((word, i) => {
            const angle = (i / words.length) * Math.PI * 2;
            const radius = 120;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <div 
                key={i} 
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-bold text-slate-500/80 tracking-widest whitespace-nowrap"
                style={{
                  transform: `translate(${x}px, ${y}px) rotate(${angle + Math.PI/2}rad)`,
                }}
              >
                {word}
              </div>
            );
          })}
        </div>

        {/* Second Orbit */}
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '45s', animationDirection: 'reverse' }}>
          {words.map((word, i) => {
            const angle = (i / words.length) * Math.PI * 2 + Math.PI / 4;
            const radius = 180;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius * 0.5; // Elliptical
            return (
              <div 
                key={i} 
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400/60 whitespace-nowrap"
                style={{
                  transform: `translate(${x}px, ${y}px) rotate(${angle}rad) scale(${Math.sin(angle) > 0 ? 1.2 : 0.8})`,
                  opacity: Math.sin(angle) > 0 ? 1 : 0.3
                }}
              >
                {word}
              </div>
            );
          })}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-10 flex items-center gap-2 text-slate-700 font-bold uppercase tracking-widest z-20"
      >
        <span>Click to Enter</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.div>
    </div>
  );
};
