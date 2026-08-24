import React from 'react';
import { motion } from 'motion/react';

interface VerticalWordProps {
  letter: string;
}

export const VerticalWord: React.FC<VerticalWordProps> = ({ letter }) => {
  let word = '';
  let meaning = '';
  let splitIndex = 0;

  switch (letter) {
    case 'Y':
      word = 'STORY';
      meaning = '个人简介';
      splitIndex = 4;
      break;
    case 'A':
      word = 'REWARDS';
      meaning = '获奖荣誉';
      splitIndex = 3;
      break;
    case 'N':
      word = 'EXPERIENCE';
      meaning = '实践经历';
      splitIndex = 7;
      break;
    case 'G':
      word = 'STRENGTHS';
      meaning = '核心技能';
      splitIndex = 5;
      break;
    default:
      return null;
  }

  const chars = word.split('');

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-1 sm:gap-2 z-0 hidden sm:flex pointer-events-none select-none"
    >
      {chars.map((char, idx) => {
        const isHighlight = idx === splitIndex;
        return (
          <span
            key={idx}
            className={`text-3xl md:text-5xl lg:text-6xl font-['Cinzel_Decorative',_Georgia,_serif] transition-all duration-500 ${
              isHighlight 
                ? 'font-black text-slate-800 scale-125 translate-x-2' 
                : 'font-bold text-slate-300 opacity-60'
            }`}
          >
            {char}
          </span>
        );
      })}
      
      {/* 中文注释 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-6 writing-vertical-rl text-slate-400 font-bold tracking-widest text-sm md:text-base opacity-70"
        style={{ writingMode: 'vertical-rl' }}
      >
        {meaning}
      </motion.div>
    </motion.div>
  );
};
