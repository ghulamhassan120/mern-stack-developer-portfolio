import React, { useState } from 'react';
import { SectionId } from '../../types';
import { DEVELOPER_INFO, EXPERIENCES, EDUCATIONS } from '../../data/portfolioData';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Download, 
  CheckCircle2, 
  Terminal, 
  Code2, 
  Globe2, 
  Zap,
  Sparkles
} from 'lucide-react';

interface AboutSectionProps {
  onNavigate: (section: SectionId) => void;
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate, onOpenResume }) => {
  const [activeTab, setActiveTab] = useState<'bio' | 'journey' | 'education'>('bio');

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-cyan-300 text-xs font-mono mb-3">
            <User className="w-3.5 h-3.5" />
            <span>EXECUTIVE SUMMARY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering Precision meets <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Luxury Full Stack Craftsmanship
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            A deep-dive into my background, technical philosophy, and 7-year journey building high-performance web applications.
          </p>
        </div>

        {/* About Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Glass Card & Tabs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0a0f2e]/80 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                <img
                  src={DEVELOPER_INFO.profileImage}
                  alt={DEVELOPER_INFO.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-blue-400/30 shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-lg font-bold text-white">{DEVELOPER_INFO.name}</h3>
                  <p className="text-xs text-blue-400 font-mono">{DEVELOPER_INFO.title}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{DEVELOPER_INFO.location}</p>
                </div>
              </div>

              {/* Tab Selector */}
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 mt-6">
                {[
                  { id: 'bio', label: 'Biography', icon: User },
                  { id: 'journey', label: 'Timeline', icon: Briefcase },
                  { id: 'education', label: 'Degree', icon: GraduationCap }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Panel */}
              <div className="mt-6 text-xs text-gray-300 leading-relaxed space-y-4 min-h-[220px]">
                {activeTab === 'bio' && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    <p>
                      Over the past 7 years, I have architected and scaled over 120 web applications across fintech, e-commerce, healthcare, and artificial intelligence. My technical core centers around the MERN stack (MongoDB, Express, React, Node.js) paired with modern TypeScript, Redis caching, and Gemini AI.
                    </p>
                    <p>
                      I operate with an agency-grade standard: pixel-perfect UI precision, sub-50ms server responses, 99.9% uptime guarantees, and clear asynchronous client communication.
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-cyan-300 font-mono text-[11px]">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Clean code • Test driven • Zero technical debt</span>
                    </div>
                  </div>
                )}

                {activeTab === 'journey' && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className="border-l-2 border-blue-500/50 pl-3">
                        <div className="text-white font-bold">{exp.role}</div>
                        <div className="text-[11px] text-blue-400 font-mono">{exp.company} ({exp.period})</div>
                        <div className="text-[11px] text-gray-400 mt-1">{exp.description}</div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'education' && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    {EDUCATIONS.map((edu, idx) => (
                      <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="text-white font-bold text-xs">{edu.degree}</div>
                        <div className="text-cyan-300 font-mono text-[11px]">{edu.institution} ({edu.period})</div>
                        <p className="text-gray-400 mt-1 text-[11px]">{edu.details}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Download CV button */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={onOpenResume}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Complete Resume PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Key Stat Cards & Core Strengths */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/30 to-slate-900/40 border border-blue-500/20 backdrop-blur-md hover:border-blue-500/50 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-3">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                  {DEVELOPER_INFO.experienceYears}+
                </div>
                <div className="text-xs text-gray-400 mt-1">Years Full Stack Experience</div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-slate-900/40 border border-purple-500/20 backdrop-blur-md hover:border-purple-500/50 transition-all">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-3">
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                  {DEVELOPER_INFO.completedProjects}+
                </div>
                <div className="text-xs text-gray-400 mt-1">Production Projects Delivered</div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-900/30 to-slate-900/40 border border-cyan-500/20 backdrop-blur-md hover:border-cyan-500/50 transition-all">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                  {DEVELOPER_INFO.happyClients}+
                </div>
                <div className="text-xs text-gray-400 mt-1">Global Startups & Enterprises</div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900/30 to-slate-900/40 border border-emerald-500/20 backdrop-blur-md hover:border-emerald-500/50 transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                  {DEVELOPER_INFO.clientSatisfaction}
                </div>
                <div className="text-xs text-gray-400 mt-1">5-Star Client Satisfaction Score</div>
              </div>
            </div>

            {/* Core Values / Pillars */}
            <div className="p-6 rounded-2xl bg-[#0a0f2e]/60 border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider text-cyan-400">
                Core Engineering Commitments
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
                {[
                  "Sub-50ms REST & GraphQL API latency",
                  "95+ Lighthouse Score Guaranteed",
                  "100% Mobile & Touch Fluid Layouts",
                  "Atomic Redis & MongoDB Caching Layer",
                  "Full Type Safety with Strict TypeScript",
                  "Clean Architecture & Microservices"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-2 rounded-lg bg-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
