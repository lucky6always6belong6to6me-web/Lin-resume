import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Stack from '../anim/Stack';

interface PreviewProps {
  onEnter: (itemId?: string) => void;
}

const profileImages = [
  <img key="1" src="/images/个人介绍1.jpg" alt="Profile 1" className="w-full h-full object-cover" />,
  <img key="2" src="/images/个人介绍2.jpg" alt="Profile 2" className="w-full h-full object-cover" />,
  <img key="3" src="/images/个人介绍3.jpg" alt="Profile 3" className="w-full h-full object-cover" />
];

export const ProfilePreview: React.FC<PreviewProps> = ({ onEnter }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative cursor-pointer group">
      
      <div className="relative w-64 h-80 z-10" onClick={() => onEnter()}>
        <Stack cards={profileImages} autoplay autoplayDelay={3000} randomRotation />
      </div>

      <motion.button 
        onClick={onEnter}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-12 flex items-center gap-2 px-6 py-3 ink-panel hover:bg-white/90 transition-colors text-slate-700 font-bold uppercase tracking-widest z-20"
      >
        <span>Enter Profile</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.button>
    </div>
  );
};
