import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, ChevronUp, CheckCircle, FolderOpen } from 'lucide-react';
import { experiencesData, experienceCategories } from '../data/resumeData';

export const ExperienceSection: React.FC<{ activeItemId?: string | null }> = ({ activeItemId }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (activeItemId) {
      setExpandedCards({ [activeItemId]: true });
    }
  }, [activeItemId]);

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredExperiences = useMemo(() => {
    return experiencesData.filter((exp) => {
      if (activeItemId) {
        return exp.id === activeItemId;
      }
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
  }, [selectedCategory, searchTerm, activeItemId]);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="mb-8 border-b-4 border-slate-800/20 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-widest text-slate-800">
            Experience
          </h2>
          <p className="text-sm font-bold text-slate-800/60 uppercase tracking-widest mt-1">
            项目与实践经历
          </p>
        </div>

        {/* Filters */}
        {!activeItemId && (
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {experienceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`ink-border px-3 py-1 rounded-sm text-xs font-bold uppercase whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-slate-800 text-white  translate-y-[-2px]'
                      : 'bg-slate-200 text-slate-800 hover:bg-slate-300 '
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative ink-border bg-white flex items-center">
              <Search className="w-4 h-4 text-slate-800 ml-2 absolute" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full sm:w-48 pl-8 pr-3 py-1.5 text-sm font-bold bg-transparent border-none focus:outline-hidden text-slate-800 placeholder-[#2C2C2C]/40"
              />
            </div>
          </div>
        )}
      </div>

      {/* Experience List (Progressive Disclosure) */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-12 pr-2">
        <AnimatePresence>
          {filteredExperiences.map((exp, idx) => {
            const isExpanded = !!expandedCards[exp.id];

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="ink-panel cursor-pointer overflow-hidden group"
                onClick={() => toggleExpand(exp.id)}
              >
                {/* Header (Always visible) */}
                <div className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${isExpanded ? 'bg-slate-200/20' : 'hover:bg-white/60'}`}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className="text-xs font-bold text-white bg-slate-800 px-2 py-0.5 rounded-sm uppercase tracking-wide">
                        {exp.categoryLabel}
                      </span>
                      <span className="text-xs font-bold text-slate-800/60 uppercase border-2 border-slate-800/20 px-1.5 py-0.5 rounded-sm">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-800 tracking-tight group-hover:underline decoration-2 underline-offset-2">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-slate-800/70 font-bold mt-1">
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-auto w-full border-t-2 border-slate-800/20 sm:border-t-0 pt-3 sm:pt-0 mt-2 sm:mt-0">
                    <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                      {exp.quantMetrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="bg-white border-2 border-slate-800/20 rounded-sm px-2 py-0.5 text-center flex flex-col"
                        >
                          <span className="text-sm font-black text-slate-800">
                            {m.value}
                          </span>
                          <span className="text-[10px] text-slate-800/70 font-bold uppercase tracking-tighter">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button className="ink-border p-1 bg-white group-hover:bg-slate-200">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Body (STAR Framework) */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t-4 border-slate-800/20 bg-white overflow-hidden"
                    >
                      <div className="p-4 sm:p-5 space-y-4">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Situation & Task */}
                          <div className="space-y-4">
                            <div className="ink-border p-3 bg-white/60">
                              <div className="flex items-center gap-2 mb-2 border-b-2 border-slate-800/20 pb-1">
                                <span className="w-6 h-6 flex items-center justify-center bg-slate-800 text-white font-black text-sm rounded-sm">S</span>
                                <h4 className="font-bold text-sm uppercase">情境 Situation</h4>
                              </div>
                              <p className="text-sm font-medium text-slate-800 leading-relaxed">{exp.situation}</p>
                            </div>
                            
                            <div className="ink-border p-3 bg-white ">
                              <div className="flex items-center gap-2 mb-2 border-b-2 border-slate-800/20 pb-1">
                                <span className="w-6 h-6 flex items-center justify-center bg-slate-200 text-slate-800 border-2 border-slate-800/20 font-black text-sm rounded-sm">T</span>
                                <h4 className="font-bold text-sm uppercase">任务 Task</h4>
                              </div>
                              <p className="text-sm font-medium text-slate-800 leading-relaxed">{exp.task}</p>
                            </div>
                          </div>

                          {/* Action & Result */}
                          <div className="space-y-4">
                            <div className="ink-border p-3 bg-slate-300/20">
                              <div className="flex items-center gap-2 mb-2 border-b-2 border-slate-800/20 pb-1">
                                <span className="w-6 h-6 flex items-center justify-center bg-slate-300 text-slate-800 border-2 border-slate-800/20 font-black text-sm rounded-sm">A</span>
                                <h4 className="font-bold text-sm uppercase">行动 Action</h4>
                              </div>
                              <ul className="space-y-2">
                                {exp.actions.map((act, aIdx) => (
                                  <li key={aIdx} className="flex items-start gap-2 text-sm font-medium text-slate-800 leading-relaxed">
                                    <span className="text-[#A8B8CA] mt-1 shrink-0">❖</span>
                                    <span>{act}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="ink-border p-3 bg-slate-200">
                              <div className="flex items-center gap-2 mb-2 border-b-2 border-slate-800/20 pb-1">
                                <span className="w-6 h-6 flex items-center justify-center bg-white text-slate-800 border-2 border-slate-800/20 font-black text-sm rounded-sm">R</span>
                                <h4 className="font-bold text-sm uppercase">结果 Result</h4>
                              </div>
                              <p className="text-sm font-black text-slate-800 leading-relaxed">{exp.result}</p>
                            </div>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="pt-2 flex flex-wrap gap-2 border-t-2 border-slate-800/20/10 mt-4">
                          {exp.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 ink-border rounded-sm text-xs font-bold bg-white/60 text-slate-800"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filteredExperiences.length === 0 && (
          <div className="text-center py-12 ink-panel">
            <FolderOpen className="w-12 h-12 mx-auto text-slate-800/30 mb-4" />
            <p className="text-sm font-bold text-slate-800/60 uppercase tracking-widest">No matching experience found.</p>
          </div>
        )}
      </div>
    </div>
  );
};
