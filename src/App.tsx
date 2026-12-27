import React, { useState, useEffect, useRef } from 'react';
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

type ChatMessage = { role: 'user' | 'assistant'; text: string };

function fallbackAnswer(input: string): string {
  const q = input.toLowerCase();
  const urdu = /\b(kya|hai|mujhe|chahiye|kitna|qeemat|assalam|salam|bhai|karna|hoga|milega)\b/.test(q);
  if (/price|cost|charge|kitna|qeemat|rate|budget/.test(q)) return urdu ? 'Price project ki requirements par depend karti hai. Sahi quote ke liye WhatsApp par message karein: +923463628863' : 'Pricing depends on your project requirements. For an exact quote, please message on WhatsApp: +923463628863';
  if (/e-?commerce|online store|shop|store/.test(q)) return urdu ? 'Ji, Ghulam Hassan online store / e-commerce website bana sakte hain, products, cart aur checkout ke sath. Apni requirements WhatsApp par bhejein: +923463628863' : 'Yes, Ghulam Hassan can build an e-commerce / online store website with products, cart and checkout. Share your requirements on WhatsApp: +923463628863';
  if (/pakforces|project|portfolio|kaam/.test(q)) return urdu ? 'Ghulam Hassan ke projects mein PakForces aur E-Commerce project shamil hain. Mazeed tafseel ke liye WhatsApp karein: +923463628863' : "Ghulam Hassan's projects include PakForces and an E-Commerce project. For more details, message on WhatsApp: +923463628863";
  if (/service|website|web|app|develop|banan|banwa/.test(q)) return urdu ? 'Ghulam Hassan full stack developer hain aur business website ya online store bana sakte hain. Apni zaroorat batayein ya WhatsApp karein: +923463628863' : 'Ghulam Hassan is a full stack developer who can build a business website or online store for you. Tell me what you need, or message on WhatsApp: +923463628863';
  if (/assalam|salam|hello|hi\b/.test(q)) return urdu ? 'Wa alaikum assalam! Main Ghulam Hassan ka assistant hoon. Website ya online store ke bare mein koi sawal hai?' : "Hello! I am Ghulam Hassan's assistant. Do you have a question about a website or online store?";
  return urdu ? 'Shukriya! Website ya online store ke bare mein sawal poochein, ya seedha WhatsApp par message karein: +923463628863' : 'Thanks for your message! Ask me about services, a website or an online store, or message directly on WhatsApp: +923463628863';
}

function WhatsAppChatPanel() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'assistant', text: "Assalamualaikum! I am Ghulam Hassan's assistant. Ask me about a website or online store for your business." }]);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open]);
  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const history = messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text }));
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setBusy(true);
    try {
      const res = await fetch('/api/ai-chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, history }) });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.reply) throw new Error('AI unavailable');
      setMessages((m) => [...m, { role: 'assistant', text: String(data.reply) }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: fallbackAnswer(text) }]);
    } finally { setBusy(false); }
  };
  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[480px] max-h-[75vh] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl shadow-2xl" role="dialog" aria-label="WhatsApp chat">
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] font-bold">GH</div>
            <div className="flex-1 leading-tight"><div className="font-semibold">Ghulam Hassan</div><div className="text-xs text-white/80">online</div></div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="text-xl leading-none">x</button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto bg-[#ECE5DD] p-3">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-3 py-2 text-sm text-gray-900 shadow' : 'mr-auto w-fit max-w-[85%] rounded-lg rounded-tl-none bg-white px-3 py-2 text-sm text-gray-900 shadow'}>{m.text}</div>
            ))}
            {busy && <div className="mr-auto w-fit rounded-lg bg-white px-3 py-2 text-sm text-gray-500 shadow">typing...</div>}
            <div ref={endRef} />
          </div>
          <a href="https://wa.me/923463628863" target="_blank" rel="noopener noreferrer" className="bg-[#ECE5DD] px-3 pb-1 text-center text-xs font-medium text-[#128C7E] underline">Continue on WhatsApp</a>
          <div className="flex items-center gap-2 bg-[#F0F0F0] p-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(); }} placeholder="Type a message" aria-label="Type a message" className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 outline-none" />
            <button type="button" aria-label="Send" onClick={send} disabled={busy} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white disabled:opacity-60">Send</button>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-[#1ebe5b]"><img src="https://cdn.simpleicons.org/whatsapp/white" alt="" className="h-6 w-6" />Chat on WhatsApp</button>
    </>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);
  useEffect(() => {
    const handleScroll = () => {
      const sections: SectionId[] = ['home', 'about', 'skills', 'projects', 'experience', 'certificates', 'github', 'testimonials', 'blog', 'contact'];
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) { setActiveSection(sec); break; }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-blue-500 selection:text-white font-sans relative overflow-x-hidden">
      <BackgroundCanvas />
      <CustomCursor enabled={true} />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} onOpenCommandMenu={() => setIsCommandMenuOpen(true)} theme="dark" onToggleTheme={() => {}} />
      <main className="relative z-10">
        <HeroSection onNavigate={handleNavigate} onOpenResume={() => setIsResumeModalOpen(true)} />
        <AboutSection onNavigate={handleNavigate} onOpenResume={() => setIsResumeModalOpen(true)} />
        <SkillsSection />
        <ProjectsSection onSelectProject={(project) => setSelectedProjectModal(project)} />
        <ExperienceSection />
        <CertificatesSection />
        <GitHubSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer onNavigate={handleNavigate} />
      <CommandMenu isOpen={isCommandMenuOpen} onClose={() => setIsCommandMenuOpen(false)} onNavigate={handleNavigate} onOpenResume={() => setIsResumeModalOpen(true)} />
      <WhatsAppChatPanel />
      <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
      <ProjectModal project={selectedProjectModal} onClose={() => setSelectedProjectModal(null)} />
    </div>
  );
}
