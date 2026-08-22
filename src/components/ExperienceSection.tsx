import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Calendar,
  Layers,
  Search,
  SlidersHorizontal,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Tag,
  CheckCircle,
} from 'lucide-react';
import { experiencesData, experienceCategories } from '../data/resumeData';

export const ExperienceSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'star' | 'compact'>('star');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    'cas-psychology': true,
    'emotion-web-startup': true,
    'museum-ar-observer': true,
    'great-wall-info': true,
    'class-secretary': true,
  });

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredExperiences = useMemo(() => {
    return experiencesData.filter((exp) => {
      const matchCategory =
        selectedCategory === 'all' || exp.category === selectedCategory;
      if (!matchCategory) return false;

      if (!searchTerm.trim()) return true;

      const term = searchTerm.toLowerCase();
      return (
        exp.title.toLowerCase().includes(term) ||
        exp.role.toLowerCase().includes(term) ||
        exp.situation.toLowerCase().includes(term) ||
        exp.task.toLowerCase().includes(term) ||
        exp.result.toLowerCase().includes(term) ||
        exp.actions.some((a) => a.toLowerCase().includes(term)) ||
        exp.tags.some((t) => t.toLowerCase().includes(term))
      );
    });
  }, [selectedCategory, searchTerm]);

  return (
    <section id="experience" className="py-10 sm:py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-3">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-sky-700 mb-1 border-l-2 border-sky-400 pl-2">
            项目与实践 · PRACTICAL EXPERIENCE
          </h2>
          <p className="text-xl sm:text-2xl font-light tracking-tight text-slate-900">
            实践与项目经历（最近至过去）
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-100 shadow-2xs self-start md:self-auto text-xs">
          <button
            onClick={() => setViewMode('star')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              viewMode === 'star'
                ? 'bg-sky-100 text-sky-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            STAR 结构化拆解
          </button>
          <button
            onClick={() => setViewMode('compact')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              viewMode === 'compact'
                ? 'bg-sky-100 text-sky-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            紧凑概览
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-xs">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {experienceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索经历（如 Python, 访谈...）"
            className="w-full pl-8.5 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-sky-500 focus:border-sky-400 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Experience Timeline Cards */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredExperiences.map((exp, idx) => {
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`bg-white rounded-xl border p-5 shadow-xs transition-all ${
                  exp.featured
                    ? 'border-sky-200'
                    : 'border-slate-100 hover:border-sky-200'
                }`}
              >
                {/* Card Top Title Row */}
                <div className="border-b border-slate-100 pb-3 mb-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[11px] font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                          {exp.categoryLabel}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-slate-900 tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="text-xs text-sky-700 font-medium mt-0.5">
                        {exp.role}
                      </p>
                    </div>

                    {/* Quant Metric Badges in Header */}
                    <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                      {exp.quantMetrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="bg-sky-50/70 border border-sky-100 rounded px-2 py-0.5 text-center"
                        >
                          <span className="text-xs font-bold text-sky-800 font-mono">
                            {m.value}
                          </span>
                          <span className="text-[10px] text-slate-500 ml-1">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Body (STAR Breakdown or Compact) */}
                <div className="space-y-2.5">
                  {viewMode === 'star' ? (
                    <div className="grid grid-cols-1 gap-2.5">
                      {/* S: Situation */}
                      <div className="flex items-start gap-2.5 bg-slate-50/70 p-3 rounded-lg border border-slate-100">
                        <div className="shrink-0 w-5 h-5 rounded bg-sky-100 text-sky-700 font-bold text-[11px] flex items-center justify-center font-mono">
                          S
                        </div>
                        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <span className="font-semibold text-slate-900 mr-1.5">
                            情境 (Situation):
                          </span>
                          {exp.situation}
                        </div>
                      </div>

                      {/* T: Task */}
                      <div className="flex items-start gap-2.5 bg-slate-50/70 p-3 rounded-lg border border-slate-100">
                        <div className="shrink-0 w-5 h-5 rounded bg-sky-100 text-sky-700 font-bold text-[11px] flex items-center justify-center font-mono">
                          T
                        </div>
                        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <span className="font-semibold text-slate-900 mr-1.5">
                            任务 (Task):
                          </span>
                          {exp.task}
                        </div>
                      </div>

                      {/* A: Action */}
                      <div className="flex items-start gap-2.5 bg-sky-50/30 p-3 rounded-lg border border-sky-100/70">
                        <div className="shrink-0 w-5 h-5 rounded bg-sky-600 text-white font-bold text-[11px] flex items-center justify-center font-mono">
                          A
                        </div>
                        <div className="space-y-1 w-full">
                          <div className="font-semibold text-slate-900 text-xs mb-0.5">
                            行动 (Action):
                          </div>
                          {exp.actions.map((act, aIdx) => (
                            <div
                              key={aIdx}
                              className="flex items-start gap-1.5 text-xs text-slate-700 leading-relaxed"
                            >
                              <span className="text-sky-500 font-bold mt-0.5">•</span>
                              <span>{act}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* R: Result */}
                      <div className="flex items-start gap-2.5 bg-emerald-50/40 p-3 rounded-lg border border-emerald-100/80">
                        <div className="shrink-0 w-5 h-5 rounded bg-emerald-600 text-white font-bold text-[11px] flex items-center justify-center font-mono">
                          R
                        </div>
                        <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          <span className="font-semibold text-emerald-950 mr-1.5">
                            结果 (Result):
                          </span>
                          {exp.result}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Compact Mode */
                    <div className="space-y-2">
                      <p className="text-xs sm:text-sm text-slate-600">
                        <strong className="text-slate-800">目标与任务：</strong>
                        {exp.task}
                      </p>
                      <div className="space-y-1 pt-1">
                        {exp.actions.map((act, aIdx) => (
                          <div
                            key={aIdx}
                            className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 text-xs font-medium text-emerald-900 bg-emerald-50/60 p-2 rounded border border-emerald-100">
                        <strong>成果：</strong> {exp.result}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filteredExperiences.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-8">
            <p className="text-sm text-slate-500">没有匹配到相关经历，请尝试更换关键词。</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="mt-3 px-3.5 py-1.5 text-xs font-medium bg-sky-50 text-sky-700 rounded-lg hover:bg-sky-100 transition-colors"
            >
              重置筛选条件
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
