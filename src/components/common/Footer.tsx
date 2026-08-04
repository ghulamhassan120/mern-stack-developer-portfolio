import React, { useState, useEffect } from 'react';
import { SectionId } from '../../types';
import { 
  Code2, 
  ArrowUp, 
  Github, 
  Linkedin, 
  Mail, 
  Heart, 
  CheckCircle2, 
  Clock, 
  Globe 
} from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/Los_Angeles',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }) + ' PST'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#030511] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-blue-600/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-black text-white tracking-wider">
                GHULAM HASSAN
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Full Stack MERN Developer crafting scalable web applications, enterprise-grade APIs, and AI-enhanced digital products for modern businesses.
            </p>

            <div className="flex items-center gap-4 text-xs font-mono text-gray-400 pt-2">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Operational • Q3/Q4 Open</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>{time || '10:00 AM PST'}</span>
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-gray-400">
              {['home', 'about', 'skills', 'services', 'projects'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => onNavigate(id as SectionId)}
                    className="hover:text-white transition-colors capitalize hover:translate-x-1 inline-block transform"
                  >
                    {id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio Links */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold mb-4">
              Explore
            </h3>
            <ul className="space-y-2 text-xs text-gray-400">
              {['experience', 'certificates', 'github', 'testimonials', 'blog', 'contact'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => onNavigate(id as SectionId)}
                    className="hover:text-white transition-colors capitalize hover:translate-x-1 inline-block transform"
                  >
                    {id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold mb-4">
              Direct Channels
            </h3>
            <div className="space-y-3 text-xs text-gray-400">
              <a
                href={`mailto:${DEVELOPER_INFO.email}`}
                className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{DEVELOPER_INFO.email}</span>
              </a>
              <a
                href={DEVELOPER_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-purple-400" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={DEVELOPER_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <span>© 2026 GHULAM HASSAN. Built with React 19, Express & Tailwind CSS.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 text-gray-300 transition-all group"
            id="back-to-top-btn"
          >
            <span className="font-mono text-[11px]">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-400 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
