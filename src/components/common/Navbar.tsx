import React, { useState, useEffect } from 'react';
import { SectionId } from '../../types';
import { 
  Command, 
  Music, 
  VolumeX, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Sparkles,
  ArrowUpRight,
  Code2
} from 'lucide-react';
import { synthManager } from '../../utils/audioSynth';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenCommandMenu: () => void;
  onOpenAIAssistant: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenCommandMenu,
  onOpenAIAssistant,
  theme,
  onToggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMusic = () => {
    const status = synthManager.toggle();
    setIsPlayingMusic(status);
  };

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'blog', label: 'Articles' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#050816]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-blue-950/20'
          : 'py-5 bg-transparent'
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-600 to-cyan-400 p-[1px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-blue-400 group-hover:text-cyan-300 transition-colors" />
              </div>
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                GHULAMHASSAN
              </span>
              <span className="hidden sm:block text-[10px] font-mono text-cyan-400 tracking-widest uppercase">
                MERN STACK DEVELOPOR
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md shadow-inner shadow-white/5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 relative ${
                    isActive
                      ? 'text-white bg-blue-600/80 shadow-[0_0_15px_rgba(59,130,246,0.5)] font-semibold'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Controls & Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommandMenu}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-all hover:border-blue-500/50"
              title="Command Menu (Cmd+K)"
              id="cmd-k-trigger"
            >
              <Command className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-mono text-[11px] text-gray-400">Cmd K</span>
            </button>

            {/* Ambient Music Toggle */}
            <button
              onClick={handleToggleMusic}
              className={`p-2 rounded-xl border transition-all ${
                isPlayingMusic
                  ? 'bg-purple-600/20 border-purple-500/50 text-purple-300 animate-pulse'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
              }`}
              title={isPlayingMusic ? 'Mute Ambient Music' : 'Play Cyber Synth BGM'}
              id="music-toggle-btn"
            >
              {isPlayingMusic ? <Music className="w-4 h-4 text-purple-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAIAssistant}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all transform hover:scale-105 active:scale-95"
              id="ai-assistant-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin-slow" />
              <span className="hidden sm:inline">AI Twin</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white focus:outline-none"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[65px] bg-[#050816]/95 border-b border-white/10 backdrop-blur-2xl p-6 shadow-2xl transition-all animate-in fade-in slide-in-from-top-4">
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between p-3 rounded-xl text-left text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-blue-600/30 border border-blue-500/50 text-white font-semibold'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
            <button
              onClick={onOpenCommandMenu}
              className="flex items-center gap-2 text-blue-400 hover:underline"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Command Palette</span>
            </button>
            <span className="font-mono text-[10px] text-emerald-400">● Open for hire</span>
          </div>
        </div>
      )}
    </header>
  );
};
