import React, { useRef, useState } from 'react';

interface MagicBentoProps {
  children: React.ReactNode;
  textAutoHide?: boolean;
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  enableTilt?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  glowColor?: string;
}

export default function MagicBento({
  children,
  enableSpotlight = true,
  spotlightRadius = 300,
  glowColor = "255, 255, 255"
}: MagicBentoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className="relative w-full h-full p-4 rounded-[2rem] overflow-hidden"
      style={{ 
        background: 'rgba(255, 255, 255, 0.4)', 
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.7)',
        boxShadow: '0 10px 40px -10px rgba(196, 215, 229, 0.4)'
      }}
    >
      {enableSpotlight && (
        <div
          className="pointer-events-none absolute -inset-px rounded-[2rem] transition-opacity duration-300 z-0"
          style={{
            opacity,
            background: `radial-gradient(${spotlightRadius}px circle at ${position.x}px ${position.y}px, rgba(${glowColor},0.6), transparent 40%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
