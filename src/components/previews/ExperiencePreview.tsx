import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import FlowingMenu from '../anim/FlowingMenu';

interface PreviewProps {
  onEnter: (itemId?: string) => void;
}

const experienceItems = [
  { id: 'cas-psychology', link: '#', text: '中科院心理所', image: 'https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'emotion-web-startup', link: '#', text: '情绪干预产品', image: 'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'museum-ar-observer', link: '#', text: 'AR导览观察员', image: 'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'great-wall-info', link: '#', text: '信息架构优化', image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'xinjiang-volunteer', link: '#', text: '新疆支教项目', image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'class-secretary', link: '#', text: '班级团支书', image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' }
];

export const ExperiencePreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative group px-4 sm:px-12">
      
      <div className="w-full max-w-2xl h-[450px] z-10 ink-panel overflow-hidden">
        <FlowingMenu 
          items={experienceItems} 
          textColor="#1e293b"
          bgColor="rgba(255,255,255,0.2)"
          marqueeBgColor="rgba(255,255,255,0.7)"
          marqueeTextColor="#64748b"
          onItemClick={(id) => onEnter(id)}
        />
      </div>

      <motion.button 
        onClick={() => onEnter()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 flex items-center gap-2 px-6 py-3 ink-panel hover:bg-white/90 transition-colors text-slate-700 font-bold uppercase tracking-widest z-20"
      >
        <span>Enter Experience</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.button>
    </div>
  );
};
