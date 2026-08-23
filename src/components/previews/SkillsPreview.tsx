import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import GooeyNav from '../anim/GooeyNav';

interface PreviewProps {
  onEnter: (itemId?: string) => void;
}

const navItems = [
  { id: 'interview-obs', label: "用户访谈", href: "#" },
  { id: 'data-cleaning', label: "数据清洗", href: "#" },
  { id: 'product-prototype', label: "交互原型", href: "#" },
  { id: 'communication-ops', label: "活动统筹", href: "#" },
];

export const SkillsPreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative group">
      
      <div className="relative z-10 w-full max-w-2xl h-[400px] flex items-center justify-center ink-panel text-[#1e3a8a]">
        <div style={{ height: '200px', position: 'relative', display: 'flex', alignItems: 'center' }}>
          <GooeyNav
            items={navItems}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={0}
            animationTime={600}
            timeVariance={600}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            onNavigate={(index) => onEnter(navItems[index].id)}
          />
        </div>
      </div>

      <motion.button 
        onClick={() => onEnter()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 flex items-center gap-2 px-6 py-3 ink-panel hover:bg-white/90 transition-colors text-slate-700 font-bold uppercase tracking-widest z-20"
      >
        <span>Enter Skills</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.button>
    </div>
  );
};
