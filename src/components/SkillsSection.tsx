import React from 'react';
import { motion } from 'motion/react';
import { UserCheck, Code2, LayoutTemplate, Sparkles } from 'lucide-react';
import { skillsData } from '../data/resumeData';
import MagicBento from './anim/MagicBento';

export const SkillsSection: React.FC<{ activeItemId?: string | null }> = ({ activeItemId }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-slate-800" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-slate-800" />;
      case 'LayoutTemplate': return <LayoutTemplate className="w-6 h-6 text-slate-800" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-slate-800" />;
      default: return <Sparkles className="w-6 h-6 text-slate-800" />;
    }
  };

  const filteredSkills = activeItemId 
    ? skillsData.filter(s => s.id === activeItemId) 
    : skillsData;

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="mb-8 border-b-4 border-slate-800/20 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-widest text-slate-800">
            Skills
          </h2>
          <p className="text-sm font-bold text-slate-800/60 uppercase tracking-widest mt-1">
            技能与能力矩阵
          </p>
        </div>
        <div className="ink-border bg-white/60 px-3 py-1.5 inline-block self-start md:self-end text-xs font-bold uppercase tracking-widest">
          心理学理论洞察 × 数字化工具与数据清洗 × 敏捷原型落地
        </div>
      </div>

      {/* Grid */}
      <MagicBento 
        enableSpotlight={true}
        spotlightRadius={400}
        glowColor="200, 220, 240"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full pb-12 pr-2 overflow-y-auto">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="ink-panel p-5 flex flex-col justify-between group hover:-translate-y-1 transition-transform bg-white/80"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-sm bg-slate-200/20 border-2 border-slate-800/20 flex items-center justify-center">
                      {getIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-800">
                        {skill.title}
                      </h3>
                      <p className="text-xs font-bold text-slate-800/60 uppercase tracking-widest">
                        {skill.subtitle}
                      </p>
                    </div>
                  </div>
                  {/* Metric pill */}
                  <div className="shrink-0 text-right bg-white border-2 border-slate-800/20 px-2 py-0.5 rounded-sm flex flex-col">
                    <div className="text-sm font-black text-slate-800">
                      {skill.keyMetric}
                    </div>
                    <div className="text-[10px] font-bold text-slate-800/70 uppercase tracking-tighter">
                      {skill.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="ink-border bg-white/90 p-3 mb-4 rounded-lg">
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2 mb-6">
                  {skill.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-sm font-medium text-slate-800">
                      <span className="text-slate-500 font-black shrink-0 mt-0.5">❖</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags Footer */}
              <div className="pt-4 border-t-2 border-slate-800/20 flex flex-wrap gap-2">
                {skill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-1 ink-border rounded-sm text-xs font-bold bg-white/50 text-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </MagicBento>
    </div>
  );
};
