import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  GraduationCap,
  Calendar,
  Award,
  Users,
  FileSpreadsheet,
  CalendarCheck,
  Copy,
  Check,
  Sparkles,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { profileData } from '../data/resumeData';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  onShowToast: (msg: string) => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShowToast, onOpenContact }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    onShowToast(`已复制${label}：${text}`);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const triggerCelebrate = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#38bdf8', '#0284c7', '#bae6fd', '#93c5fd'],
    });
  };

  return (
    <section id="hero" className="pt-24 sm:pt-28 pb-10 sm:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-slate-100 shadow-xs space-y-6"
      >
        {/* Top Header Row with Name and Meta */}
        <div className="border-b border-sky-100 pb-6 flex flex-col md:flex-row justify-between md:items-end gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-sky-50 text-sky-700 text-xs font-medium mb-3 border border-sky-100">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              <span>寻找实习机会 · 可连续到岗 4 个月以上</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-sky-900">
              {profileData.name}
              <span className="text-xl sm:text-2xl font-normal text-sky-400 ml-2">
                Yulin Yang
              </span>
            </h1>
            <p className="text-sky-600 mt-1 font-medium text-sm sm:text-base">
              应用心理学 · 数据分析 · 交互产品原型
            </p>
          </div>

          <div className="text-left md:text-right text-xs text-slate-500 space-y-1">
            <div>中华女子学院 · 应用心理学（本科）</div>
            <div className="flex items-center md:justify-end gap-2">
              <span>2024.09 入学</span>
              <span className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded font-semibold text-[11px]">
                年级排名前 3%
              </span>
            </div>
          </div>
        </div>

        {/* Highlight Quote Box */}
        <div className="bg-sky-50/80 p-4 sm:p-5 rounded-xl border border-sky-100/70">
          <h2 className="text-[11px] font-bold text-sky-800 uppercase tracking-widest mb-1.5">
            专业定位 / 个人陈述
          </h2>
          <p className="text-xs sm:text-sm text-sky-900/90 leading-relaxed italic">
            "{profileData.summary}"
          </p>
        </div>

        {/* Contact Info & Highlights Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-2">
          {/* Direct Contact Badges (Clickable with 1-click copy) */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
            {/* Phone */}
            <div className="group flex items-center bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-xl transition-all overflow-hidden">
              <a
                href={`tel:${profileData.phone}`}
                className="flex items-center gap-2 px-3 py-2 text-slate-700 hover:text-sky-700 font-mono text-xs sm:text-sm"
              >
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>{profileData.phone}</span>
              </a>
              <button
                onClick={() => copyToClipboard(profileData.phone, '电话')}
                className="px-2.5 py-2 border-l border-slate-200 group-hover:border-sky-200 text-slate-400 hover:text-sky-600 transition-colors"
                title="复制手机号"
              >
                {copiedField === '电话' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Email */}
            <div className="group flex items-center bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-xl transition-all overflow-hidden">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-2 px-3 py-2 text-slate-700 hover:text-sky-700 font-mono text-xs sm:text-sm"
              >
                <Mail className="w-3.5 h-3.5 text-sky-600" />
                <span>{profileData.email}</span>
              </a>
              <button
                onClick={() => copyToClipboard(profileData.email, '邮箱')}
                className="px-2.5 py-2 border-l border-slate-200 group-hover:border-sky-200 text-slate-400 hover:text-sky-600 transition-colors"
                title="复制邮箱地址"
              >
                {copiedField === '邮箱' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Location Pill */}
            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 text-xs">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>北京 · 支持现场/远程</span>
            </div>
          </div>

          {/* Quick Metrics Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {profileData.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-center min-w-[90px]"
              >
                <div className="text-xs font-semibold text-slate-900">
                  {item.value}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
