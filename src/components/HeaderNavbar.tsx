import React, { useState } from 'react';
import { Printer, Mail, Home, Menu, X, ArrowLeft } from 'lucide-react';
import { ViewState } from '../App';

interface HeaderNavbarProps {
  currentView: ViewState;
  onNavigateHome: () => void;
  onOpenContact: () => void;
  onPrint: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({ 
  currentView, 
  onNavigateHome, 
  onOpenContact, 
  onPrint 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 left-0 right-0 z-40 bg-white/50 backdrop-blur-md border-b-2 border-slate-800/20 py-3">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Side: Brand or Back Button */}
        <div className="flex items-center gap-3">
          {currentView !== 'home' && (
            <button
              onClick={onNavigateHome}
              className="ink-border px-2.5 py-1.5 rounded-sm bg-slate-200 text-slate-800 text-sm font-bold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">主菜单 / Menu</span>
            </button>
          )}
          
          <button
            onClick={onNavigateHome}
            className="flex items-baseline gap-2 group cursor-pointer"
          >
            <span className="text-xl font-black tracking-tight text-slate-800 uppercase">
              YANG
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase">
              Resume Profile
            </span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onPrint}
            className="ink-border flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-sm text-sm font-bold text-slate-800 transition-all"
            title="Export / Print PDF"
          >
            <Printer className="w-4 h-4" />
            <span>导出 / Print</span>
          </button>
          <button
            onClick={onOpenContact}
            className="ink-border flex items-center gap-1.5 px-4 py-1.5 rounded-sm text-sm font-bold bg-slate-300 text-slate-800 transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>联系我 / Contact</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={onOpenContact}
            className="ink-border px-2.5 py-1.5 rounded-sm text-xs font-bold bg-slate-300 text-slate-800"
          >
            联系
          </button>
        </div>
      </div>
    </header>
  );
};
