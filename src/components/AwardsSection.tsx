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
} from 'lucide-react';
import { awardsData } from '../data/resumeData';
import { AwardItem } from '../types';

export const AwardsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'cert' | 'competition' | 'honor'>('all');
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  const getIcon = (iconName: string, active = false) => {
    const defaultColor = active ? "text-white" : "text-white";
    switch (iconName) {
      case 'Smile':
        return <Smile className={`w-5 h-5 ${defaultColor}`} />;
      case 'Languages':
        return <Languages className={`w-5 h-5 ${defaultColor}`} />;
      case 'FileText':
        return <FileText className={`w-5 h-5 ${defaultColor}`} />;
      case 'Trophy':
        return <Trophy className={`w-5 h-5 ${active ? "text-amber-300" : "text-white"}`} />;
      case 'Medal':
        return <Medal className={`w-5 h-5 ${defaultColor}`} />;
      case 'ShieldCheck':
        return <ShieldCheck className={`w-5 h-5 ${active ? "text-emerald-300" : "text-white"}`} />;
      case 'Mic':
        return <Mic className={`w-5 h-5 ${defaultColor}`} />;
      case 'Video':
        return <Video className={`w-5 h-5 ${active ? "text-indigo-300" : "text-white"}`} />;
      case 'BookOpen':
        return <BookOpen className={`w-5 h-5 ${defaultColor}`} />;
      default:
        return <Award className={`w-5 h-5 ${defaultColor}`} />;
    }
  };

  const filteredAwards = awardsData.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'cert') return item.category === 'cert' || item.category === 'sports';
    return item.category === filter;
  });

  return (
    <section id="awards" className="py-10 sm:py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-3">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-sky-700 mb-1 border-l-2 border-sky-400 pl-2">
            荣誉与认证 · HONORS & CERTIFICATIONS
          </h2>
          <p className="text-xl sm:text-2xl font-light tracking-tight text-slate-900">
            获奖与额外资质
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-100 shadow-2xs self-start md:self-auto text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              filter === 'all'
                ? 'bg-sky-100 text-sky-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            全部 ({awardsData.length})
          </button>
          <button
            onClick={() => setFilter('cert')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              filter === 'cert'
                ? 'bg-sky-100 text-sky-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            资质认证
          </button>
          <button
            onClick={() => setFilter('competition')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              filter === 'competition'
                ? 'bg-sky-100 text-sky-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            学科与双创竞赛
          </button>
          <button
            onClick={() => setFilter('honor')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              filter === 'honor'
                ? 'bg-sky-100 text-sky-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            实践表彰
          </button>
        </div>
      </div>

      {/* Awards Grid (Image Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAwards.map((award, idx) => (
          <motion.div
            layoutId={`award-container-${award.id}`}
            key={award.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="group relative cursor-pointer h-52 sm:h-56 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-shadow"
            onClick={() => setSelectedAward(award)}
          >
            {/* Background Image */}
            {award.imageUrl ? (
              <motion.img
                layoutId={`award-image-${award.id}`}
                src={award.imageUrl}
                alt={award.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full bg-slate-200"></div>
            )}
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-black/10 transition-opacity duration-300 group-hover:opacity-90"></div>

            {/* Content */}
            <div className="absolute inset-0 p-5 flex flex-col justify-end z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  {getIcon(award.iconName)}
                </div>
                {award.level && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/20 text-white backdrop-blur-sm border border-white/20">
                    {award.level}
                  </span>
                )}
              </div>
              <motion.h3 
                layoutId={`award-title-${award.id}`}
                className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-sky-300 transition-colors"
              >
                {award.title}
              </motion.h3>
              
              <div className="mt-3 flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">{award.categoryLabel}</span>
                <span className="text-sky-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
                  点击查看详情 &rarr;
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Modal (AnimatePresence) */}
      <AnimatePresence>
        {selectedAward && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 pointer-events-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm pointer-events-auto"
              onClick={() => setSelectedAward(null)}
            />
            
            {/* Modal Card */}
            <motion.div
              layoutId={`award-container-${selectedAward.id}`}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-[600px] pointer-events-auto"
            >
              {/* Left/Top: Image Cover */}
              <div className="w-full md:w-5/12 h-56 md:h-auto relative shrink-0">
                {selectedAward.imageUrl && (
                  <motion.img
                    layoutId={`award-image-${selectedAward.id}`}
                    src={selectedAward.imageUrl}
                    alt={selectedAward.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent flex items-end p-6 md:p-8">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-lg">
                    {getIcon(selectedAward.iconName, true)}
                  </div>
                </div>
              </div>
              
              {/* Right/Bottom: Detailed Content */}
              <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-10 flex flex-col overflow-y-auto bg-slate-50">
                <button 
                  onClick={() => setSelectedAward(null)} 
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 bg-white rounded-full hover:bg-slate-200 transition-colors text-slate-500 z-10 shadow-sm border border-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700">
                  <span>{selectedAward.categoryLabel}</span>
                  {selectedAward.level && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-sky-400"></span>
                      <span>{selectedAward.level}</span>
                    </>
                  )}
                </div>
                
                <motion.h2 
                  layoutId={`award-title-${selectedAward.id}`}
                  className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 tracking-tight leading-snug"
                >
                  {selectedAward.title}
                </motion.h2>
                
                {selectedAward.note && (
                  <div className="mb-6 bg-white border border-sky-100 rounded-xl p-4 shadow-2xs relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-sky-400"></div>
                    <p className="text-sm font-medium text-slate-700">
                      {selectedAward.note}
                    </p>
                  </div>
                )}
                
                <div className="text-sm text-slate-600 leading-relaxed space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">详细介绍 / 经历陈述</h4>
                  {selectedAward.detailedContent ? (
                    <p className="text-justify leading-7">{selectedAward.detailedContent}</p>
                  ) : (
                    <p className="italic text-slate-400">暂无详细介绍信息。</p>
                  )}
                </div>
                
                <div className="mt-auto pt-8">
                  <button 
                    onClick={() => setSelectedAward(null)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors shadow-md"
                  >
                    返回 / 关闭
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
