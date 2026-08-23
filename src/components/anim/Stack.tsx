import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface StackProps {
  cards: React.ReactNode[];
  randomRotation?: boolean;
  sensitivity?: number;
  sendToBackOnClick?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
}

export default function Stack({
  cards,
  randomRotation = false,
  sendToBackOnClick = true,
  autoplay = false,
  autoplayDelay = 4000,
  pauseOnHover = true,
}: StackProps) {
  const [order, setOrder] = useState(cards.map((_, i) => i));
  const [isHovered, setIsHovered] = useState(false);

  const moveToEnd = () => {
    setOrder(prev => [...prev.slice(1), prev[0]]);
  };

  useEffect(() => {
    if (autoplay && (!pauseOnHover || !isHovered)) {
      const timer = setInterval(moveToEnd, autoplayDelay);
      return () => clearInterval(timer);
    }
  }, [autoplay, autoplayDelay, pauseOnHover, isHovered]);

  return (
    <div 
      className="relative w-full h-full cursor-pointer" 
      onClick={sendToBackOnClick ? moveToEnd : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {cards.map((card, i) => {
        const posIndex = order.indexOf(i);
        const isTop = posIndex === 0;
        return (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white"
            initial={false}
            animate={{
              zIndex: cards.length - posIndex,
              y: posIndex * 15,
              x: posIndex * 10,
              scale: 1 - posIndex * 0.05,
              rotate: randomRotation ? (isTop ? 0 : (posIndex % 2 === 0 ? 4 : -4)) : 0,
              opacity: 1 - posIndex * 0.15,
            }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          >
            {card}
          </motion.div>
        );
      })}
    </div>
  );
}
