import React from 'react';
import { ArrowUp, Mail, Phone, Heart, Printer } from 'lucide-react';
import { profileData } from '../data/resumeData';

interface FooterProps {
  onOpenContact: () => void;
  onPrint: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onPrint }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print mt-12 border-t border-slate-800/20 bg-transparent py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand & Note */}
          <div className="text-center md:text-left">
            <div className="flex items-baseline justify-center md:justify-start gap-2">
              <span className="font-light tracking-tight text-slate-800 text-sm">杨钰琳</span>
              <span className="text-xs text-slate-500">Yulin Yang</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              应用心理学 · 数据分析 · 交互产品原型
            </p>
          </div>

          {/* Direct Quick Links & Back to Top */}
          <div className="flex items-center gap-2">
            <button
              onClick={onPrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-slate-800/20 hover:border-slate-800/40 text-slate-600 hover:text-slate-800 text-xs font-medium bg-transparent transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>打印简历 (PDF)</span>
            </button>
            <button
              onClick={onOpenContact}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-slate-300 hover:bg-slate-400 text-slate-800 text-xs font-medium transition-colors shadow-2xs"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>联系我</span>
            </button>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-sm border border-slate-800/20 hover:bg-slate-50 text-slate-500 hover:text-slate-900 transition-colors"
              title="回到顶部"
              aria-label="回到顶部"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} 杨钰琳 · 个人简历
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Powered by Applied Psychology & Digital Logic
          </div>
        </div>
      </div>
    </footer>
  );
};
