import React from 'react';
import { profileData, skillsData, experiencesData, awardsData } from '../data/resumeData';
import { Phone, Mail, GraduationCap, Award, MapPin } from 'lucide-react';

export const PrintResumeView: React.FC = () => {
  return (
    <div className="hidden print:block text-slate-900 bg-white p-6 max-w-4xl mx-auto text-xs leading-normal">
      {/* Print Header */}
      <div className="border-b-2 border-sky-600 pb-3 mb-3 flex justify-between items-start">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{profileData.name}</h1>
            <span className="text-sm font-semibold text-sky-700">
              {profileData.school} · {profileData.major}（本科）
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            2024.09 级 · <strong>年级排名前 3%</strong> · 求职意向：用户研究 / 数据分析 / 产品原型实习 · <strong>可连续到岗 4 个月以上</strong>
          </p>
        </div>
        <div className="text-right text-[11px] text-slate-700 space-y-0.5 font-mono">
          <div>电话：{profileData.phone}</div>
          <div>邮箱：{profileData.email}</div>
          <div>地点：北京</div>
        </div>
      </div>

      {/* 核心技能 */}
      <div className="mb-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-sky-200 pb-0.5 mb-1.5 flex items-center gap-1">
          <span>◆ 核心技能与专业优势</span>
        </h2>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          {skillsData.map((skill) => (
            <div key={skill.id} className="bg-slate-50 p-2 rounded border border-slate-200">
              <div className="font-bold text-slate-800">{skill.title}</div>
              <div className="text-slate-600 mt-0.5">{skill.description}</div>
              <div className="text-sky-700 text-[10px] mt-0.5 font-medium">
                标签：{skill.tags.join(' / ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 实践经历 */}
      <div className="mb-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-sky-200 pb-0.5 mb-2 flex items-center gap-1">
          <span>◆ 实践与项目经历</span>
        </h2>
        <div className="space-y-3">
          {experiencesData.map((exp) => (
            <div key={exp.id} className="page-break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <div className="font-bold text-slate-900 text-xs">
                  {exp.title} ｜ <span className="text-sky-800 font-medium">{exp.role}</span>
                </div>
                <div className="text-slate-500 font-mono text-[11px]">{exp.period}</div>
              </div>
              <div className="mt-1 text-[11px] text-slate-700 space-y-0.5">
                <div>
                  <strong>[情境与任务]</strong> {exp.situation} {exp.task}
                </div>
                <div>
                  <strong>[行动]</strong>
                  {exp.actions.map((a, i) => (
                    <span key={i}> {a}</span>
                  ))}
                </div>
                <div className="text-sky-900">
                  <strong>[结果]</strong> {exp.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 获奖与认证 */}
      <div className="page-break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-sky-200 pb-0.5 mb-1.5 flex items-center gap-1">
          <span>◆ 获奖荣誉与专业认证</span>
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-slate-700">
          {awardsData.map((award) => (
            <div key={award.id} className="flex items-start gap-1">
              <span className="text-sky-600 font-bold">•</span>
              <div>
                <strong>{award.title}</strong>
                {award.note && <span className="text-slate-500">（{award.note}）</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
