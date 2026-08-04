import React, { useState, useEffect } from 'react';
import { SectionId } from '../../types';
import { 
  Search, 
  Command, 
  X, 
  ArrowRight, 
  Code2, 
  Briefcase, 
  User, 
  Sparkles, 
  FileText, 
  Mail, 
  Github, 
  Linkedin,
  Layers,
  Award
} from 'lucide-react';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId) => void;
  onOpenAIAssistant: () => void;
  onOpenResume: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenAIAssistant,
  onOpenResume
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          setQuery('');
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'ai-chat',
      title: 'Talk to GHULAM HASSAN AI Assistant',
      subtitle: 'Ask about availability, tech stack, and MERN architecture',
      icon: Sparkles,
      color: 'text-purple-400',
      action: () => {
        onOpenAIAssistant();
        onClose();
      }
    },
    {
      id: 'resume',
      title: 'View & Download Resume',
      subtitle: 'Interactive PDF resume preview & instant download',
      icon: FileText,
      color: 'text-emerald-400',
      action: () => {
        onOpenResume();
        onClose();
      }
    },
    {
      id: 'nav-projects',
      title: 'Browse Projects',
      subtitle: '9+ MERN, AI SaaS, and E-Commerce Case Studies',
      icon: Briefcase,
      color: 'text-blue-400',
      action: () => {
        onNavigate('projects');
        onClose();
      }
    },
    {
      id: 'nav-skills',
      title: 'View Tech Stack & Skill Ratings',
      subtitle: 'React 19, Node, Express, MongoDB, Redis, Gemini API',
      icon: Code2,
      color: 'text-cyan-400',
      action: () => {
        onNavigate('skills');
        onClose();
      }
    },
    {
      id: 'nav-services',
      title: 'Explore MERN Services & Pricing',
      subtitle: 'Full Stack App Dev, REST APIs, Dashboards, Audits',
      icon: Layers,
      color: 'text-amber-400',
      action: () => {
        onNavigate('services');
        onClose();
      }
    },
    {
      id: 'nav-certificates',
      title: 'View Certifications',
      subtitle: 'AWS, MongoDB, Meta, Google AI Credentials',
      icon: Award,
      color: 'text-rose-400',
      action: () => {
        onNavigate('certificates');
        onClose();
      }
    },
    {
      id: 'nav-contact',
      title: 'Send direct Inquiry / Hire GHULAM HASSAN',
      subtitle: 'Get response in 4-6 hours for custom contracts',
      icon: Mail,
      color: 'text-emerald-400',
      action: () => {
        onNavigate('contact');
        onClose();
      }
    },
    {
      id: 'github-external',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/ghulamhassan120',
      icon: Github,
      color: 'text-gray-300',
      action: () => {
        window.open('https://github.com/ghulamhassan120', '_blank');
        onClose();
      }
    },
    {
      id: 'linkedin-external',
      title: 'Connect on LinkedIn',
      subtitle: 'linkedin.com/in/ghulamhassan190',
      icon: Linkedin,
      color: 'text-blue-500',
      action: () => {
        window.open('https://linkedin.com/in/ghulamhassan190', '_blank');
        onClose();
      }
    }
  ];

  const filteredActions = actions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-[#0a0f29] border border-white/15 rounded-2xl shadow-2xl overflow-hidden shadow-blue-500/10">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-white/[0.02]">
          <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search portfolio..."
            className="w-full bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {filteredActions.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">
              No matching commands found for &quot;{query}&quot;
            </div>
          ) : (
            filteredActions.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:scale-105 transition-transform">
                      <Icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white group-hover:text-blue-300">
                        {item.title}
                      </div>
                      <div className="text-xs text-gray-400">{item.subtitle}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-t border-white/10 text-[11px] text-gray-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">ESC</span>
            <span>to close</span>
          </div>
          <div className="flex items-center gap-2">
            <Command className="w-3 h-3 text-blue-400" />
            <span>GHULAM HASSAN Command Palette</span>
          </div>
        </div>
      </div>
    </div>
  );
};
