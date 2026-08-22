import React, { useState } from 'react';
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

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased relative selection:bg-sky-100 selection:text-sky-900">
      {/* Screen Interactive Web View */}
      <div className="no-print">
        {/* Navigation */}
        <HeaderNavbar
          onOpenContact={() => setIsContactOpen(true)}
          onPrint={handlePrint}
        />

        {/* Main Content Sections */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSection
            onShowToast={showToast}
            onOpenContact={() => setIsContactOpen(true)}
          />
          <LetterMenu
            onNavigate={(id) => {
              const el = document.getElementById(id);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
          <SkillsSection />
          <ExperienceSection />
          <AwardsSection />
        </main>

        {/* Footer */}
        <Footer
          onOpenContact={() => setIsContactOpen(true)}
          onPrint={handlePrint}
        />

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
