import React, { useState, useEffect } from 'react';
import { Printer, Mail, Phone, Menu, X, Sparkles } from 'lucide-react';

interface HeaderNavbarProps {
  onOpenContact: () => void;
  onPrint: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({ onOpenContact, onPrint }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'skills', 'experience', 'awards', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: '基本信息', id: 'hero' },
    { href: '#skills', label: '擅长技能', id: 'skills' },
    { href: '#experience', label: '实践经历', id: 'experience' },
    { href: '#awards', label: '获奖与认证', id: 'awards' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand & Status */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-baseline gap-2 group"
        >
          <span className="text-xl font-light tracking-tight text-sky-900 group-hover:text-sky-600 transition-colors">
            杨钰琳
          </span>
          <span className="text-xs font-normal text-sky-400">
            Yulin Yang
          </span>
          <span className="hidden sm:inline-flex ml-2 px-2 py-0.5 rounded bg-sky-100 text-sky-700 text-[10px] font-medium">
            可到岗4个月+
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-100 shadow-2xs">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`px-3 py-1 text-xs font-medium rounded transition-all ${
                activeSection === link.id
                  ? 'bg-sky-100 text-sky-800 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onPrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-sky-700 hover:bg-sky-50 border border-slate-200 hover:border-sky-200 transition-all"
            title="以 A4 规范排版打印或保存为 PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>打印 / 导出</span>
          </button>
          <button
            onClick={onOpenContact}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-sky-600 hover:bg-sky-500 text-white shadow-2xs transition-all"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>联系我</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenContact}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-sky-600 text-white"
          >
            联系
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200"
            aria-label="切换菜单"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-sky-100 px-4 py-3 shadow-md">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-sky-50 text-sky-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-slate-100 flex items-center gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPrint();
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border border-slate-200 text-slate-700"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>打印简历</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium bg-sky-600 text-white"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>联系我</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
