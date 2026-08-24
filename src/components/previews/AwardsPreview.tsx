import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PreviewProps {
  onEnter: (itemId?: string) => void;
}

const awards = [
  { id: 'cert-cet6', img: "/images/english.jpg", title: "英语六级", pos: { x: -140, y: -80 }, rotate: -15 },
  { id: 'comp-computer-design', img: "/images/计算机设计大赛-1.jpg", title: "计算机设计大赛", pos: { x: 140, y: -60 }, rotate: 10 },
  { id: 'cert-sports', img: "/images/sport.jpg", title: "体育教练", pos: { x: -100, y: 80 }, rotate: -5 },
  { id: 'comp-paper', img: "/images/思想理论.jpg", title: "社实论文", pos: { x: 120, y: 70 }, rotate: 15 },
  { id: 'cert-facs', img: "/images/facs.jpg", title: "FACS微表情", pos: { x: 0, y: -10 }, rotate: 2 },
  { id: 'comp-video', img: "/images/英语短视频大赛-1.jpg", title: "短视频大赛", pos: { x: -40, y: -140 }, rotate: -8 },
  { id: 'comp-speech', img: "/images/21.jpg", title: "英语演讲", pos: { x: 40, y: 130 }, rotate: 6 },
  { id: 'comp-security', img: "/images/安全教育.jpg", title: "国家安全文创大赛", pos: { x: 0, y: -180 }, rotate: 0 }
];

export const AwardsPreview: React.FC<PreviewProps> = ({ onEnter }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative group">
      
      <div className="relative w-full max-w-3xl h-[500px] flex items-center justify-center z-10" style={{ perspective: 1200 }}>
        {awards.map((item, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <motion.div
              key={item.id}
              onClick={() => onEnter(item.id)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
              animate={{ 
                x: isHovered ? 0 : item.pos.x, 
                y: isHovered ? 0 : item.pos.y, 
                rotate: isHovered ? 0 : item.rotate,
                scale: isHovered ? 1.5 : 1,
                opacity: 1,
                zIndex: isHovered ? 50 : 10
              }}
              transition={{ type: 'spring', damping: 20, delay: isHovered ? 0 : index * 0.1 }}
              className="absolute w-40 h-28 sm:w-48 sm:h-32 rounded-xl overflow-hidden border-4 border-white shadow-xl cursor-pointer"
            >
              <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
              {isHovered && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="absolute inset-0 bg-slate-900/60 flex items-center justify-center p-2 text-center"
                >
                  <span className="text-white font-bold text-sm tracking-wide">{item.title}</span>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      <motion.button 
        onClick={() => onEnter()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 flex items-center gap-2 px-6 py-3 ink-panel hover:bg-white/90 transition-colors text-slate-700 font-bold uppercase tracking-widest z-20"
      >
        <span>Enter Awards</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
      </motion.button>
    </div>
  );
};
