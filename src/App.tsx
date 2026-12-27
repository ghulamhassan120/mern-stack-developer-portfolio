import React, { useState, useEffect } from 'react';
import { SectionId, Project } from './types';
import { Navbar } from './components/common/Navbar';
import { BackgroundCanvas } from './components/common/BackgroundCanvas';
import { CustomCursor } from './components/common/CustomCursor';
import { CommandMenu } from './components/common/CommandMenu';

import { ResumeModal } from './components/common/ResumeModal';
import { Footer } from './components/common/Footer';

import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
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

  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);
  // Scroll section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections: SectionId[] = [
        'home', 'about', 'skills', 'projects',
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

        theme="dark"
        onToggleTheme={() => {}}
      />

      {/* Page Sections */}
      <main className="relative z-10">
        <HeroSection
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />

        <AboutSection
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />

        <SkillsSection />


        <ProjectsSection
          onSelectProject={(project) => setSelectedProjectModal(project)}
        />

        <ExperienceSection />

        <CertificatesSection />

        <GitHubSection />

        <TestimonialsSection />

        <BlogSection />

        <ContactSection />
      </main>

      {/* Modern Agency Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Overlays */}
      <CommandMenu
        isOpen={isCommandMenuOpen}
        onClose={() => setIsCommandMenuOpen(false)}
        onNavigate={handleNavigate}

        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      <a href="https://wa.me/923463628863?text=Assalamualaikum%2C%20I%20saw%20your%20portfolio%20and%20I%20want%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-[#1ebe5b]"><img src="https://cdn.simpleicons.org/whatsapp/white" alt="" className="h-6 w-6" />Chat on WhatsApp</a>



      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <ProjectModal
        project={selectedProjectModal}
        onClose={() => setSelectedProjectModal(null)}
      />
    </div>
  );
}
