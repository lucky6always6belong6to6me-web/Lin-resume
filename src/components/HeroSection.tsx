import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  MapPin,
  Sparkles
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
    onShowToast(`Copied ${label}: ${text}`);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const triggerCelebrate = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#2C2C2C', '#A5B8A8', '#D8C3A5', '#A8B8CA'],
    });
  };

  return (
    <div className="w-full h-full flex flex-col justify-center max-w-4xl mx-auto px-4 sm:px-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="ink-panel p-6 sm:p-10 space-y-8 bg-white relative"
      >
        {/* Top Header Row with Name and Meta */}
        <div className="border-b-4 border-slate-800/20 pb-6 flex flex-col md:flex-row justify-between md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200/20 ink-border text-slate-800 text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 bg-slate-200 border border-slate-800/20 animate-pulse" />
              <span>寻找实习机会 · 可连续到岗 4 个月以上</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-800">
              {profileData.name}
              <span className="text-2xl sm:text-3xl font-bold text-[#A5B8A8] ml-3 uppercase">
                Yulin Yang
              </span>
            </h1>
            <p className="text-slate-800/80 mt-2 font-bold text-sm sm:text-base uppercase tracking-widest">
              应用心理学 × 数据分析 × 交互产品原型
            </p>
          </div>

          <div className="text-left md:text-right text-xs font-bold text-slate-800 space-y-2 uppercase tracking-widest">
            <div className="ink-border bg-white/60 px-2 py-1 inline-block md:block">中华女子学院 · 应用心理学 (本科)</div>
            <div className="flex items-center md:justify-end gap-2 flex-wrap">
              <span className="ink-border bg-white/60 px-2 py-1 inline-block">2024.09 入学</span>
              <span className="px-2 py-1 bg-slate-200 ink-border text-slate-800">
                年级排名前 3%
              </span>
            </div>
          </div>
        </div>

        {/* Highlight Quote Box */}
        <div className="ink-border bg-white/60 p-5 sm:p-6  relative group cursor-pointer" onClick={triggerCelebrate}>
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-white ink-border rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <Sparkles className="w-4 h-4 text-slate-800" />
          </div>
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-2 border-b-2 border-slate-800/20/20 pb-1 inline-block">
            Professional Summary
          </h2>
          <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed italic">
            "{profileData.summary}"
          </p>
        </div>

        {/* Contact Info & Highlights Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-2">
          {/* Direct Contact Badges (Clickable with 1-click copy) */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold">
            {/* Phone */}
            <div className="group flex items-center bg-white ink-border hover:bg-slate-200/20 transition-all overflow-hidden">
              <a
                href={`tel:${profileData.phone}`}
                className="flex items-center gap-2 px-3 py-2 text-slate-800"
              >
                <Phone className="w-4 h-4" />
                <span>{profileData.phone}</span>
              </a>
              <button
                onClick={() => copyToClipboard(profileData.phone, 'Phone')}
                className="px-3 py-2 border-l-2 border-slate-800/20 bg-white/60 hover:bg-slate-200 transition-colors"
                title="Copy Phone"
              >
                {copiedField === 'Phone' ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Email */}
            <div className="group flex items-center bg-white ink-border hover:bg-slate-300/20 transition-all overflow-hidden">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-2 px-3 py-2 text-slate-800"
              >
                <Mail className="w-4 h-4" />
                <span>{profileData.email}</span>
              </a>
              <button
                onClick={() => copyToClipboard(profileData.email, 'Email')}
                className="px-3 py-2 border-l-2 border-slate-800/20 bg-white/60 hover:bg-slate-300 transition-colors"
                title="Copy Email"
              >
                {copiedField === 'Email' ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Location Pill */}
            <div className="flex items-center gap-2 px-3 py-2 bg-white ink-border text-slate-800">
              <MapPin className="w-4 h-4" />
              <span className="uppercase tracking-wide">北京 · 支持现场/远程</span>
            </div>
          </div>

          {/* Quick Metrics Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {profileData.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/60 ink-border p-2 text-center min-w-[90px] hover:-translate-y-1 transition-transform cursor-default"
              >
                <div className="text-sm font-black text-slate-800">
                  {item.value}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-tighter text-slate-800/70 mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
