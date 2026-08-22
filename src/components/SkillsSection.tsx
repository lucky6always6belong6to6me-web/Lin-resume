import React from 'react';
import { motion } from 'motion/react';
import {
  UserCheck,
  Code2,
  LayoutTemplate,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { skillsData } from '../data/resumeData';

export const SkillsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-5 h-5 text-sky-600" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-sky-600" />;
      case 'LayoutTemplate':
        return <LayoutTemplate className="w-5 h-5 text-sky-600" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-sky-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section id="skills" className="py-10 sm:py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-3">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-sky-700 mb-1 border-l-2 border-sky-400 pl-2">
            核心技能 · CORE COMPETENCIES
          </h2>
          <p className="text-xl sm:text-2xl font-light tracking-tight text-slate-900">
            我擅长什么 · 技能矩阵
          </p>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md">
          心理学理论洞察 × 数字化工具与数据清洗 × 敏捷原型落地
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skillsData.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="bg-white rounded-xl border border-slate-100 hover:border-sky-200 p-5 shadow-xs transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Card Header with Icon & Quantitative Pill */}
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center group-hover:bg-sky-100/80 transition-colors">
                    {getIcon(skill.iconName)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 group-hover:text-sky-700 transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-xs text-slate-500">{skill.subtitle}</p>
                  </div>
                </div>

                {/* Metric pill */}
                <div className="shrink-0 text-right bg-sky-50 border border-sky-100 px-2 py-0.5 rounded">
                  <div className="text-xs font-bold text-sky-800 font-mono">
                    {skill.keyMetric}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {skill.metricLabel}
                  </div>
                </div>
              </div>

              {/* Main short description */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                {skill.description}
              </p>

              {/* Bulleted Evidence Points */}
              <div className="space-y-1.5 mb-4">
                {skill.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags footer */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
              {skill.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-0.5 bg-sky-100/70 text-sky-700 text-[11px] rounded font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
