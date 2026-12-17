import React, { useState, useEffect } from 'react';
import { SectionId } from '../../types';
import { DEVELOPER_INFO } from '../../data/portfolioData';
import { 
  Download, 
  Briefcase, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  MousePointer, 
  ChevronDown,
  Code2,
  Terminal,
  Zap,
  Calculator
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (section: SectionId) => void;
  onOpenResume: () => void;
  onOpenEstimate: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenResume,
  onOpenEstimate
}) => {
  const titles = [
    "Full Stack Developer",
    "Mobile App Developer — React Native & Expo",
    "React, Next.js & Node.js",
    "Builder of Live Products"
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = titles[currentTitleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setDisplayText(
          isDeleting
            ? fullText.substring(0, displayText.length - 1)
            : fullText.substring(0, displayText.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono tracking-wide shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{DEVELOPER_INFO.availability}</span>
            </div>

            {/* Title & Typing Effect */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hello, I&apos;m <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  {DEVELOPER_INFO.name}
                </span>
              </h1>

              {/* Dynamic Typing Subhead */}
              <div className="h-10 flex items-center justify-center lg:justify-start">
                <span className="text-xl sm:text-2xl font-mono text-cyan-300 font-semibold tracking-wide">
                  {displayText}
                </span>
                <span className="w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse" />
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed font-normal">
              {DEVELOPER_INFO.shortBio}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all transform hover:scale-105 active:scale-95"
                id="hero-hire-me-btn"
              >
                <span>Hire Me Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('projects')}
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 hover:border-blue-400/50 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
                id="hero-view-projects-btn"
              >
                <Briefcase className="w-4 h-4 text-cyan-400" />
                <span>Explore Projects</span>
              </button>

              <button
                onClick={onOpenResume}
                className="px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 text-gray-300 hover:text-white font-medium text-xs sm:text-sm flex items-center gap-2 transition-all"
                id="hero-resume-btn"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Resume CV</span>
              </button>

              <button
                onClick={onOpenEstimate}
                className="px-4 py-3.5 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 text-purple-300 font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-all"
                title="Calculate project budget"
                id="hero-estimate-btn"
              >
                <Calculator className="w-4 h-4 text-purple-400" />
                <span>Estimate Project</span>
              </button>
            </div>

            {/* Highlights Grid */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-black text-white font-mono">3</div>
                <div className="text-[11px] text-gray-400">Live Products</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-black text-cyan-400 font-mono">Web + Mobile</div>
                <div className="text-[11px] text-gray-400">One Developer</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-black text-purple-400 font-mono">MERN + RN</div>
                <div className="text-[11px] text-gray-400">React Native & Expo</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Photo Glass Frame */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Outer Glow Halo */}
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 blur-2xl opacity-40 animate-pulse" />
              
              {/* Photo Glass Container */}
              <div className="relative w-full h-full rounded-3xl bg-[#090e29] p-2 border border-white/20 shadow-2xl overflow-hidden backdrop-blur-xl group">
                <img
                  src={DEVELOPER_INFO.profileImage}
                  alt={DEVELOPER_INFO.name}
                  className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Badge 1: Live Products */}
                <div className="absolute top-4 left-4 bg-[#050816]/90 border border-emerald-500/40 rounded-xl px-3 py-1.5 backdrop-blur-md flex items-center gap-2 shadow-xl animate-bounce-slow">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <div className="text-[11px] font-mono text-white font-bold">
                    3 Live Products Deployed
                  </div>
                </div>

                {/* Floating Badge 2: Latency Metric */}
                <div className="absolute bottom-4 right-4 bg-[#050816]/90 border border-blue-500/40 rounded-xl px-3.5 py-2 backdrop-blur-md flex items-center gap-2.5 shadow-xl">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="text-[10px] text-gray-400 font-mono">Question Bank</div>
                    <div className="text-xs font-bold text-cyan-300 font-mono">1,400 Questions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Mouse Scroll Indicator */}
        <div className="pt-12 flex justify-center">
          <button
            onClick={() => onNavigate('about')}
            className="flex flex-col items-center gap-2 text-gray-400 hover:text-cyan-300 transition-colors group"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest">Scroll to Explore</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-cyan-400 group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
