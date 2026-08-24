import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Award,
  Medal,
  FileText,
  Smile,
  Languages,
  ShieldCheck,
  Mic,
  Video,
  BookOpen,
  X,
  ArrowRight
} from 'lucide-react';
import { awardsData } from '../data/resumeData';
import { AwardItem } from '../types';

export const AwardsSection: React.FC<{ activeItemId?: string | null }> = ({ activeItemId }) => {
  const [filter, setFilter] = useState<'all' | 'cert' | 'competition' | 'honor'>('all');
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  React.useEffect(() => {
    if (activeItemId) {
      const award = awardsData.find(a => a.id === activeItemId);
      if (award) {
        setSelectedAward(award);
      }
    }
  }, [activeItemId]);

  const getIcon = (iconName: string) => {
    const defaultColor = "text-slate-800";
    switch (iconName) {
      case 'Smile': return <Smile className={`w-6 h-6 ${defaultColor}`} />;
      case 'Languages': return <Languages className={`w-6 h-6 ${defaultColor}`} />;
      case 'FileText': return <FileText className={`w-6 h-6 ${defaultColor}`} />;
      case 'Trophy': return <Trophy className={`w-6 h-6 ${defaultColor}`} />;
      case 'Medal': return <Medal className={`w-6 h-6 ${defaultColor}`} />;
      case 'ShieldCheck': return <ShieldCheck className={`w-6 h-6 ${defaultColor}`} />;
      case 'Mic': return <Mic className={`w-6 h-6 ${defaultColor}`} />;
      case 'Video': return <Video className={`w-6 h-6 ${defaultColor}`} />;
      case 'BookOpen': return <BookOpen className={`w-6 h-6 ${defaultColor}`} />;
      default: return <Award className={`w-6 h-6 ${defaultColor}`} />;
    }
  };

  const filteredAwards = awardsData.filter((item) => {
    if (activeItemId) return item.id === activeItemId;
    if (filter === 'all') return true;
    if (filter === 'cert') return item.category === 'cert' || item.category === 'sports';
    return item.category === filter;
  });

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="mb-8 border-b-4 border-slate-800/20 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-widest text-slate-800">
            Awards
          </h2>
          <p className="text-sm font-bold text-slate-800/60 uppercase tracking-widest mt-1">
            获奖与额外资质
          </p>
        </div>

        {/* Filter Pills */}
        {!activeItemId && (<div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setFilter('all')}
            className={`ink-border px-3 py-1 rounded-sm text-xs font-bold uppercase transition-all ${
              filter === 'all'
                ? 'bg-slate-800 text-white  translate-y-[-2px]'
                : 'bg-slate-300 text-slate-800 hover:bg-[#C5A8A6] '
            }`}
          >
            全部 All
          </button>
          <button
            onClick={() => setFilter('cert')}
            className={`ink-border px-3 py-1 rounded-sm text-xs font-bold uppercase transition-all ${
              filter === 'cert'
                ? 'bg-slate-800 text-white  translate-y-[-2px]'
                : 'bg-slate-300 text-slate-800 hover:bg-[#C5A8A6] '
            }`}
          >
            资质认证 Certs
          </button>
          <button
            onClick={() => setFilter('competition')}
            className={`ink-border px-3 py-1 rounded-sm text-xs font-bold uppercase transition-all ${
              filter === 'competition'
                ? 'bg-slate-800 text-white  translate-y-[-2px]'
                : 'bg-slate-300 text-slate-800 hover:bg-[#C5A8A6] '
            }`}
          >
            竞赛 Competitions
          </button>
          <button
            onClick={() => setFilter('honor')}
            className={`ink-border px-3 py-1 rounded-sm text-xs font-bold uppercase transition-all ${
              filter === 'honor'
                ? 'bg-slate-800 text-white  translate-y-[-2px]'
                : 'bg-slate-300 text-slate-800 hover:bg-[#C5A8A6] '
            }`}
          >
            表彰 Honors
          </button>
        </div>)}
      </div>

      {/* Awards Grid (Paper Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12 pr-2 overflow-y-auto">
        {filteredAwards.map((award, idx) => (
          <motion.div
            layoutId={`award-container-${award.id}`}
            key={award.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="ink-panel p-4 flex flex-col cursor-pointer group bg-white hover:bg-slate-300 transition-colors min-h-[200px] justify-between relative"
            onClick={() => setSelectedAward(award)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-sm bg-white/60 ink-border flex items-center justify-center">
                {getIcon(award.iconName)}
              </div>
              {award.level && (
                <span className="px-2 py-0.5 ink-border rounded-sm text-xs font-bold uppercase bg-slate-200 text-slate-800">
                  {award.level}
                </span>
              )}
            </div>

            <div>
              <span className="text-xs font-bold text-slate-800/60 uppercase tracking-widest block mb-1">
                {award.categoryLabel}
              </span>
              <motion.h3 
                layoutId={`award-title-${award.id}`}
                className="text-lg font-black text-slate-800 leading-snug"
              >
                {award.title}
              </motion.h3>
            </div>
            
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {selectedAward && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-white/60/80 backdrop-blur-sm pointer-events-auto"
              onClick={() => setSelectedAward(null)}
            />
            
            {/* Modal Card */}
            <motion.div
              layoutId={`award-container-${selectedAward.id}`}
              className="relative w-full max-w-4xl ink-border bg-white rounded-sm  flex flex-col md:flex-row max-h-[90vh] pointer-events-auto overflow-hidden"
            >
              {/* Left/Top: Image Cover */}
              <div className="w-full md:w-5/12 h-48 md:h-auto relative shrink-0 border-b-4 md:border-b-0 md:border-r-4 border-slate-800/20 bg-slate-300">
                {selectedAward.imageUrl ? (
                  <motion.img
                    layoutId={`award-image-${selectedAward.id}`}
                    src={selectedAward.imageUrl}
                    alt={selectedAward.title}
                    className="absolute inset-0 w-full h-full object-cover grayscale-[20%] mix-blend-multiply"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-sm bg-white/60 ink-border flex items-center justify-center scale-150 opacity-50">
                      {getIcon(selectedAward.iconName)}
                    </div>
                  </div>
                )}
                
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 rounded-sm bg-white ink-border flex items-center justify-center">
                    {getIcon(selectedAward.iconName)}
                  </div>
                </div>
              </div>
              
              {/* Right/Bottom: Detailed Content */}
              <div className="w-full md:w-7/12 p-6 sm:p-8 flex flex-col overflow-y-auto bg-white">
                <button 
                  onClick={() => setSelectedAward(null)} 
                  className="absolute top-4 right-4 p-2 ink-border bg-white/60 hover:bg-slate-300 rounded-sm transition-colors text-slate-800 z-10"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-800/70">
                  <span className="bg-slate-300 px-2 py-1 ink-border rounded-sm text-slate-800">{selectedAward.categoryLabel}</span>
                  {selectedAward.level && (
                    <span className="bg-slate-200 px-2 py-1 ink-border rounded-sm text-slate-800">{selectedAward.level}</span>
                  )}
                </div>
                
                <motion.h2 
                  layoutId={`award-title-${selectedAward.id}`}
                  className="text-2xl sm:text-3xl font-black text-slate-800 mb-6 tracking-tight leading-snug"
                >
                  {selectedAward.title}
                </motion.h2>
                
                {selectedAward.note && (
                  <div className="mb-6 ink-border bg-slate-200/20 p-4 rounded-sm relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-slate-200 border-r-2 border-slate-800/20"></div>
                    <p className="text-sm font-bold text-slate-800 pl-2">
                      {selectedAward.note}
                    </p>
                  </div>
                )}
                
                <div className="text-sm text-slate-800 leading-relaxed space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-800/20 pb-1 mb-2 inline-block">详情 / Description</h4>
                  {selectedAward.detailedContent ? (
                    <p className="text-justify leading-7 font-medium">{selectedAward.detailedContent}</p>
                  ) : (
                    <p className="italic font-bold text-slate-800/50">暂无详细介绍信息。</p>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
