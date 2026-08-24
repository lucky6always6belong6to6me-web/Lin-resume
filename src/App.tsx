import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeaderNavbar } from './components/HeaderNavbar';
import { HeroSection } from './components/HeroSection';
import { LetterMenu } from './components/LetterMenu';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AwardsSection } from './components/AwardsSection';
import { ContactModal } from './components/ContactModal';
import { PrintResumeView } from './components/PrintResumeView';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export type ViewState = 'home' | 'hero' | 'skills' | 'experience' | 'awards';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNavigate = (id: string, itemId?: string) => {
    setCurrentView(id as ViewState);
    setActiveItemId(itemId || null);
  };

  const handleBack = () => {
    if (activeItemId) {
      setActiveItemId(null);
    } else {
      setCurrentView('home');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handlePrint = () => {
    window.print();
  };

  // Render the current view inside AnimatePresence for smooth transitions
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col justify-center items-center py-12"
          >
            <LetterMenu onNavigate={handleNavigate} />
          </motion.div>
        );
      case 'hero':
        return (
          <motion.div
            key="hero"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <HeroSection
              onShowToast={showToast}
              onOpenContact={() => setIsContactOpen(true)}
            />
          </motion.div>
        );
      case 'skills':
        return (
          <motion.div
            key="skills"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <SkillsSection activeItemId={activeItemId} />
          </motion.div>
        );
      case 'experience':
        return (
          <motion.div
            key="experience"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ExperienceSection activeItemId={activeItemId} />
          </motion.div>
        );
      case 'awards':
        return (
          <motion.div
            key="awards"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AwardsSection activeItemId={activeItemId} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen text-slate-800 font-sans antialiased relative selection:bg-slate-300 selection:text-slate-900 flex flex-col">
      {/* Screen Interactive Web View */}
      <div className="no-print flex-1 flex flex-col">
        {/* Navigation */}
        <HeaderNavbar
          currentView={currentView}
          onNavigateBack={handleBack}
          onOpenContact={() => setIsContactOpen(true)}
          onPrint={handlePrint}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
          <AnimatePresence mode="wait">
            {renderView()}
          </AnimatePresence>
        </main>

        {/* Footer */}
        {currentView === 'home' && (
          <Footer
            onOpenContact={() => setIsContactOpen(true)}
            onPrint={handlePrint}
          />
        )}

        {/* Interactive Contact Modal */}
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          onShowToast={showToast}
        />

        {/* Global Toast Notification */}
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      </div>

      {/* Print View (Visible ONLY when printing / exporting to PDF) */}
      <PrintResumeView />
    </div>
  );
}
