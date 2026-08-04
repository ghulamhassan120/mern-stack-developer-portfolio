import React, { useState, useEffect } from 'react';
import { SectionId, Project } from './types';
import { Navbar } from './components/common/Navbar';
import { BackgroundCanvas } from './components/common/BackgroundCanvas';
import { CustomCursor } from './components/common/CustomCursor';
import { CommandMenu } from './components/common/CommandMenu';
import { AIAssistantWidget } from './components/common/AIAssistantWidget';
import { ResumeModal } from './components/common/ResumeModal';
import { EstimateCalculatorModal } from './components/common/EstimateCalculatorModal';
import { Footer } from './components/common/Footer';

import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ProjectModal } from './components/sections/ProjectModal';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { BlogSection } from './components/sections/BlogSection';
import { ContactSection } from './components/sections/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);

  const [estimateSummary, setEstimateSummary] = useState<string>('');
  const [estimateAmount, setEstimateAmount] = useState<number>(0);

  // Scroll section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections: SectionId[] = [
        'home', 'about', 'skills', 'services', 'projects',
        'experience', 'certificates', 'github', 'testimonials', 'blog', 'contact'
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectEstimate = (summary: string, total: number) => {
    setEstimateSummary(summary);
    setEstimateAmount(total);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-blue-500 selection:text-white font-sans relative overflow-x-hidden">
      {/* Interactive 3D Ambient Particle Grid Canvas */}
      <BackgroundCanvas />

      {/* Luxury Custom Cursor */}
      <CustomCursor enabled={true} />

      {/* Sticky Glass Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCommandMenu={() => setIsCommandMenuOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        theme="dark"
        onToggleTheme={() => {}}
      />

      {/* Page Sections */}
      <main className="relative z-10">
        <HeroSection
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeModalOpen(true)}
          onOpenEstimate={() => setIsEstimateModalOpen(true)}
        />

        <AboutSection
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />

        <SkillsSection />

        <ServicesSection
          onNavigate={handleNavigate}
          onOpenEstimate={() => setIsEstimateModalOpen(true)}
        />

        <ProjectsSection
          onSelectProject={(project) => setSelectedProjectModal(project)}
        />

        <ExperienceSection />

        <CertificatesSection />

        <GitHubSection />

        <TestimonialsSection />

        <BlogSection />

        <ContactSection
          initialEstimateSummary={estimateSummary}
          initialEstimateAmount={estimateAmount}
        />
      </main>

      {/* Modern Agency Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Overlays */}
      <CommandMenu
        isOpen={isCommandMenuOpen}
        onClose={() => setIsCommandMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      <AIAssistantWidget
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <EstimateCalculatorModal
        isOpen={isEstimateModalOpen}
        onClose={() => setIsEstimateModalOpen(false)}
        onSelectEstimate={handleSelectEstimate}
      />

      <ProjectModal
        project={selectedProjectModal}
        onClose={() => setSelectedProjectModal(null)}
      />
    </div>
  );
}
