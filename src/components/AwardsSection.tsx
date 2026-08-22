import React, { useState } from 'react';
import { motion } from 'motion/react';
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
  Sparkles,
} from 'lucide-react';
import { awardsData } from '../data/resumeData';

export const AwardsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'cert' | 'competition' | 'honor'>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smile':
        return <Smile className="w-5 h-5 text-sky-600" />;
      case 'Languages':
        return <Languages className="w-5 h-5 text-sky-600" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-sky-600" />;
      case 'Trophy':
        return <Trophy className="w-5 h-5 text-amber-500" />;
      case 'Medal':
        return <Medal className="w-5 h-5 text-sky-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'Mic':
        return <Mic className="w-5 h-5 text-sky-600" />;
      case 'Video':
        return <Video className="w-5 h-5 text-indigo-500" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-sky-600" />;
      default:
        return <Award className="w-5 h-5 text-sky-600" />;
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

      {/* Awards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredAwards.map((award, idx) => (
          <motion.div
            key={award.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
            className={`bg-white rounded-xl border p-4 flex flex-col justify-between transition-all group shadow-xs ${
              award.highlight
                ? 'border-sky-200'
                : 'border-slate-100 hover:border-sky-200'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                  {getIcon(award.iconName)}
                </div>
                {award.level && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-700 border border-sky-100">
                    {award.level}
                  </span>
                )}
              </div>

              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-sky-700 transition-colors">
                {award.title}
              </h3>

              {award.note && (
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {award.note}
                </p>
              )}
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="text-slate-500">{award.categoryLabel}</span>
              <span className="text-sky-600 font-medium">
                认证在册 ✓
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
