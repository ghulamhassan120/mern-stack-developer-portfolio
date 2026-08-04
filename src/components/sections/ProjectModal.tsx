import React, { useState } from 'react';
import { Project } from '../../types';
import { 
  X, 
  Github, 
  ExternalLink, 
  Heart, 
  CheckCircle2, 
  Layers, 
  Zap, 
  Code2, 
  Sparkles,
  Smartphone,
  Monitor,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'simulator' | 'architecture'>('overview');
  const [likes, setLikes] = useState(project?.likes || 0);
  const [hasLiked, setHasLiked] = useState(false);

  if (!project) return null;

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="w-full max-w-4xl max-h-[90vh] bg-[#090e2b] border border-blue-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col shadow-blue-600/20">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-mono text-[11px] font-bold">
              {project.category}
            </span>
            <h2 className="text-lg font-extrabold text-white">{project.title}</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                hasLiked
                  ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${hasLiked ? 'fill-rose-500 text-rose-500' : 'text-gray-400'}`} />
              <span>{likes}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white rounded-xl hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex bg-white/[0.02] border-b border-white/10 px-6 pt-3 gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-blue-500 text-white font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            Project Overview
          </button>
          <button
            onClick={() => setActiveTab('simulator')}
            className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'simulator'
                ? 'border-cyan-400 text-white font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulated Live UI</span>
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'architecture'
                ? 'border-purple-400 text-white font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span>Architecture Diagram</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar bg-[#050816]">
          {activeTab === 'overview' && (
            <>
              {/* Hero Image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 max-h-72 shadow-xl group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="text-xs font-mono text-cyan-300 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                    {project.subtitle}
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center">
                    <div className="text-[10px] font-mono text-gray-400 uppercase">{m.label}</div>
                    <div className="text-base sm:text-lg font-extrabold text-white font-mono mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Description & Tech Stack */}
              <div>
                <h3 className="text-sm font-bold text-white mb-2">Project Scope & Summary</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{project.longDescription}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-400/20 text-xs font-mono text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h4 className="text-xs font-mono uppercase text-cyan-400 font-bold mb-2">
                  Key Implemented Modules
                </h4>
                {project.features.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* Challenges & Solutions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="text-xs font-bold text-amber-300 mb-1">Key Engineering Challenge</div>
                  <p className="text-xs text-gray-300">{project.challenges}</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-xs font-bold text-emerald-300 mb-1">Implemented Solution</div>
                  <p className="text-xs text-gray-300">{project.solution}</p>
                </div>
              </div>
            </>
          )}

          {activeTab === 'simulator' && (
            <div className="p-6 rounded-2xl bg-[#0a0f2e] border border-white/10 space-y-4 text-center">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-gray-400 ml-2">https://{project.id}.demo.app</span>
                </div>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-mono rounded">
                  ● Live Mock
                </span>
              </div>

              {/* Interactive Mock Layout */}
              <div className="min-h-[280px] flex flex-col items-center justify-center space-y-4 p-8 bg-[#050816] rounded-xl border border-white/10">
                <Sparkles className="w-10 h-10 text-cyan-400 animate-spin-slow" />
                <h3 className="text-base font-bold text-white">{project.title} Interactive Interface</h3>
                <p className="text-xs text-gray-400 max-w-md">
                  Simulating production environment with MERN API endpoints, JWT token headers, and sub-50ms Redis cache streaming.
                </p>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => alert(`Simulating live API request to ${project.id} backend... Success (200 OK - 38ms)`)}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                  >
                    Test API Endpoint
                  </button>
                  <button
                    onClick={() => alert(`Simulating Redis cache hit for ${project.id}... Cache Key Hit (TTL: 300s)`)}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
                  >
                    Test Redis Cache
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="p-6 rounded-2xl bg-[#0a0f2e] border border-white/10 space-y-6">
              <h3 className="text-sm font-bold text-white font-mono uppercase text-purple-400">
                System Data Flow & Architecture Pipeline
              </h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {(project.architectureDiagram || ["Client App", "Express API", "Redis Cache", "MongoDB"]).map((step, idx, arr) => (
                  <React.Fragment key={idx}>
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center w-full sm:w-auto">
                      <div className="text-[10px] text-cyan-400 font-mono">Step {idx + 1}</div>
                      <div className="text-xs font-bold text-white mt-0.5">{step}</div>
                    </div>
                    {idx < arr.length - 1 && (
                      <span className="text-purple-400 font-bold hidden sm:inline">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white/[0.03] border-t border-white/10 flex items-center justify-between gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-semibold flex items-center gap-2"
          >
            <Github className="w-4 h-4 text-purple-400" />
            <span>GitHub Code</span>
          </a>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30"
          >
            <span>Launch Live App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
