import React, { useState } from 'react';
import { Printer, Mail, Home, Menu, X, ArrowLeft } from 'lucide-react';
import StrokeText from './StrokeText';
import TextPressure from './TextPressure';
import { ViewState } from '../App';

interface HeaderNavbarProps {
  currentView: ViewState;
  onNavigateBack: () => void;
  onOpenContact: () => void;
  onPrint: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({ 
  currentView, 
  onNavigateBack, 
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
              onClick={onNavigateBack}
              className="ink-border px-2.5 py-1.5 rounded-sm bg-slate-200 text-slate-800 text-sm font-bold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">返回 / Back</span>
            </button>
          )}
          
          <button
            onClick={onNavigateBack}
            className="flex items-baseline gap-2 group cursor-pointer"
          >
            <div className="w-24 h-8 flex items-center overflow-hidden pt-1">
              <TextPressure text="YANG" flex={false} stroke={false} textColor="#1e293b" minFontSize={24} />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase">
              Resume Profile
            </span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">

          <button
            onClick={onOpenContact}
            className="ink-border flex items-center justify-center px-6 py-2.5 rounded-sm font-bold bg-slate-300 hover:bg-slate-400 text-slate-900 transition-all shadow-md transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2" style={{ width: '90px', height: '24px' }}>
              <StrokeText
                text="联系我"
                fontSize={18}
                strokeColor="#0f172a"
                fillColor="#0f172a"
                strokeWidth={0.6}
                letterSpacing={6}
                trigger="loop"
              />
            </div>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={onOpenContact}
            className="ink-border px-4 py-2 rounded-sm font-bold bg-slate-300 hover:bg-slate-400 text-slate-900 shadow-sm"
          >
            <div className="flex items-center justify-center" style={{ width: '50px', height: '20px' }}>
              <StrokeText
                text="联系"
                fontSize={16}
                strokeColor="#0f172a"
                fillColor="#0f172a"
                strokeWidth={0.5}
                letterSpacing={4}
                trigger="loop"
              />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
