import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface MenuItem {
  link: string;
  text: string;
  image: string;
  id?: string;
}

interface FlowingMenuProps {
  items: MenuItem[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  onItemClick?: (id: string) => void;
}

export default function FlowingMenu({
  items,
  textColor = '#55aeff',
  bgColor = '#fafffd',
  marqueeBgColor = '#000000',
  marqueeTextColor = '#a4c7ff',
  onItemClick
}: FlowingMenuProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full h-full flex flex-col justify-center relative overflow-y-auto overflow-x-hidden rounded-xl scrollbar-none" style={{ backgroundColor: bgColor }}>
      
      {/* Background Image Container */}
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            key={hoveredIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.3, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-cover bg-center z-0 pointer-events-none"
            style={{ backgroundImage: `url(${items[hoveredIndex].image})` }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full px-8 py-4">
        {items.map((item, i) => (
          <div
            key={i}
            className="relative border-b border-slate-300 py-3 cursor-pointer group"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => {
              if (onItemClick && item.id) {
                onItemClick(item.id);
              }
            }}
          >
            {/* The Marquee (Simulated) */}
            <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ backgroundColor: marqueeBgColor }}>
               <motion.div 
                 className="flex items-center h-full whitespace-nowrap"
                 animate={{ x: hoveredIndex === i ? ['0%', '-50%'] : '0%' }}
                 transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
               >
                 <span className="text-xl sm:text-3xl font-black uppercase tracking-wider mx-4" style={{ color: marqueeTextColor }}>{item.text} - {item.text} - {item.text} - {item.text} - </span>
                 <span className="text-xl sm:text-3xl font-black uppercase tracking-wider mx-4" style={{ color: marqueeTextColor }}>{item.text} - {item.text} - {item.text} - {item.text} - </span>
               </motion.div>
            </div>

            {/* Standard Text */}
            <div className="relative z-20 text-lg sm:text-2xl font-bold uppercase transition-transform duration-300 group-hover:translate-x-4" style={{ color: textColor }}>
               <span className="opacity-100 group-hover:opacity-0 transition-opacity duration-300">{item.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
