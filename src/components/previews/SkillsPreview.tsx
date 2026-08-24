import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PreviewProps {
  onEnter: (itemId?: string) => void;
}

const navItems = [
  { id: 'interview-obs', label: "用户访谈", en: "User Research" },
  { id: 'data-cleaning', label: "数据分析", en: "Data Processing" },
  { id: 'product-prototype', label: "交互原型", en: "UI/UX Prototype" },
  { id: 'communication-ops', label: "活动统筹", en: "Event Management" },
];

export const SkillsPreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative group">
      
      <div className="relative z-10 w-full max-w-2xl h-[400px] flex items-center justify-center ink-panel px-8">
        <div className="flex flex-wrap justify-center gap-12 sm:gap-16">
          {navItems.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              onClick={() => onEnter(item.id)}
              className="group/item flex flex-col items-center justify-center cursor-pointer"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-wider mb-2 group-hover/item:text-slate-600 transition-colors">
                {item.label}
              </h3>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 group-hover/item:text-slate-500 transition-colors">
                {item.en}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.button 
        onClick={() => onEnter()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex items-center gap-2 px-6 py-3 ink-panel hover:bg-white/90 transition-colors text-slate-700 font-bold uppercase tracking-widest z-20"
      >
        <span>Enter Skills</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.button>

    </div>
  );
};
