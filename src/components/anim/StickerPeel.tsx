import React, { useState } from 'react';
import { motion } from 'motion/react';

interface StickerPeelProps {
  imageSrc: string;
  width?: number;
  rotate?: number;
  peelBackHoverPct?: number;
  peelBackActivePct?: number;
  shadowIntensity?: number;
  lightingIntensity?: number;
  initialPosition?: { x: number, y: number };
}

export default function StickerPeel({
  imageSrc,
  width = 200,
  rotate = 30,
}: StickerPeelProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative cursor-pointer"
      style={{ width, height: width, perspective: 1000 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ rotate: rotate, scale: 1 }}
      animate={{ 
        rotate: isHovered ? rotate + 10 : rotate, 
        scale: isHovered ? 1.05 : 1,
        z: isHovered ? 50 : 0
      }}
      transition={{ type: 'spring', damping: 20 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full border-4 border-white shadow-lg overflow-hidden"
        style={{
          backgroundImage: `url(${imageSrc})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        animate={{
          rotateY: isHovered ? 25 : 0,
          rotateX: isHovered ? -15 : 0,
          boxShadow: isHovered 
            ? '15px 25px 30px rgba(0,0,0,0.3)' 
            : '5px 10px 15px rgba(0,0,0,0.1)'
        }}
      >
        {/* Simulate peel glare */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0"
          animate={{
            x: isHovered ? '50%' : '-100%',
            opacity: isHovered ? 1 : 0
          }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>
    </motion.div>
  );
}
