import { VerticalWord } from './VerticalWord';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProfilePreview } from './previews/ProfilePreview';
import { ExperiencePreview } from './previews/ExperiencePreview';
import { AwardsPreview } from './previews/AwardsPreview';
import { SkillsPreview } from './previews/SkillsPreview';
import { ArrowLeft } from 'lucide-react';
import StickerPeel from './anim/StickerPeel';
import TextPressure from './TextPressure';

interface LetterConfig {
  letter: string;
  word: string;
  meaning: string;
  targetId: string;
}

const YANG_CONFIG: LetterConfig[] = [
  {
    letter: 'Y',
    word: 'YULIN',
    meaning: '个人简介',
    targetId: 'hero',
  },
  {
    letter: 'A',
    word: 'REWARDS',
    meaning: '获奖荣誉',
    targetId: 'awards',
  },
  {
    letter: 'N',
    word: 'EXPERIENCE',
    meaning: '实践经历',
    targetId: 'experience',
  },
  {
    letter: 'G',
    word: 'STRENGTHS',
    meaning: '核心技能',
    targetId: 'skills',
  },
];

interface LetterMenuProps {
  onNavigate?: (targetId: string, itemId?: string) => void;
}

export const LetterMenu: React.FC<LetterMenuProps> = ({ onNavigate }) => {
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const handleEnterContent = (itemId?: string) => {
    if (!activeLetter || !onNavigate) return;
    const config = YANG_CONFIG.find(c => c.letter === activeLetter);
    if (config) {
      onNavigate(config.targetId, itemId);
    }
  };

  const renderPreview = () => {
    switch (activeLetter) {
      case 'Y': return <ProfilePreview onEnter={handleEnterContent} />;
      case 'A': return <AwardsPreview onEnter={handleEnterContent} />;
      case 'N': return <ExperiencePreview onEnter={handleEnterContent} />;
      case 'G': return <SkillsPreview onEnter={handleEnterContent} />;
      default: return null;
    }
  };

  return (
    <div className="no-print w-full flex-1 flex flex-col items-center justify-center relative">
      
      {/* Background dynamic blur layer if something is active */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0 bg-white/30 backdrop-blur-sm rounded-3xl pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-5xl h-[600px] flex items-center justify-center">
        {/* The Sticker Peel on the Home Menu next to Y */}
        {!activeLetter && (
          <div className="absolute top-10 left-10 hidden md:block z-20">
            <StickerPeel
              imageSrc="/images/大头贴1.png"
              width={160}
              rotate={-15}
              peelBackHoverPct={20}
              peelBackActivePct={40}
              shadowIntensity={0.6}
              lightingIntensity={0.1}
              initialPosition={{ x: 0, y: 0 }}
            />
          </div>
        )}

        
        {/* Hello Text in Top Right */}
        {!activeLetter && (
          <div className="absolute top-0 right-4 md:top-8 md:right-12 w-48 h-24 md:w-80 md:h-32 z-0 opacity-60 pointer-events-none">
            <TextPressure 
              text="HELLO" 
              flex={true} 
              stroke={false} 
              textColor="#94a3b8" 
              minFontSize={36} 
            />
          </div>
        )}

        {/* Second Sticker Peel next to G */}
        {!activeLetter && (
          <div className="absolute bottom-10 right-10 hidden md:block z-20">
            <StickerPeel
              imageSrc="/images/大头贴2.png"
              width={140}
              rotate={20}
              peelBackHoverPct={20}
              peelBackActivePct={40}
              shadowIntensity={0.6}
              lightingIntensity={0.1}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {!activeLetter ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center items-center gap-4 sm:gap-8 md:gap-16 w-full"
            >
              {YANG_CONFIG.map((item, index) => (
                <div
                  key={item.letter}
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setActiveLetter(item.letter)}
                >
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1, type: 'spring' }}
                    className="w-20 h-24 sm:w-28 sm:h-32 md:w-32 md:h-40 ink-panel flex items-center justify-center transition-all duration-300 group-hover:-translate-y-4 shadow-lg group-hover:shadow-2xl group-hover:bg-white/70"
                  >
                    <span className="text-5xl sm:text-6xl md:text-7xl font-['Cinzel_Decorative',_Georgia,_serif] ink-text font-black">
                      {item.letter}
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="mt-6 text-center opacity-60 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="text-sm font-bold tracking-widest text-slate-700 uppercase">
                      {item.word}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 font-medium tracking-wide">
                      {item.meaning}
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full flex flex-col items-center justify-center relative"
            >
              <button 
                onClick={() => setActiveLetter(null)}
                className="absolute top-4 left-4 z-50 flex items-center gap-2 px-4 py-2 ink-panel hover:bg-white/80 transition-colors text-slate-600 text-sm font-bold uppercase tracking-widest"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              
              <VerticalWord letter={activeLetter} />
              <div className="z-10 w-full h-full flex flex-col items-center justify-center relative">
                {renderPreview()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
