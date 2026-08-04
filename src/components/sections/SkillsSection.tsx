import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { 
  Code2, 
  Server, 
  Cloud, 
  Cpu, 
  Sparkles, 
  Search, 
  CheckCircle, 
  Database, 
  Layout, 
  Layers 
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allSkills = SKILL_CATEGORIES.flatMap((cat) => cat.skills);

  const displayedCategories = SKILL_CATEGORIES.filter((cat, idx) => {
    if (activeCategoryIndex !== 'all' && activeCategoryIndex !== idx) return false;
    return true;
  });

  return (
    <section id="skills" className="py-24 relative z-10 bg-[#040614]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Comprehensive MERN Stack <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Tech Stack & Tooling
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            Battle-tested expertise across modern frontend frameworks, backend microservices, caching layers, cloud deployments, and AI APIs.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategoryIndex('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategoryIndex === 'all'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              All Skills ({allSkills.length})
            </button>

            {SKILL_CATEGORIES.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategoryIndex === idx
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. Redis, React)..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="space-y-12">
          {displayedCategories.map((cat, cIdx) => {
            const filteredSkills = cat.skills.filter((s) =>
              s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              s.description.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredSkills.length === 0) return null;

            return (
              <div key={cIdx} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_#3B82F6]" />
                  <h3 className="text-lg font-bold text-white tracking-wide">{cat.title}</h3>
                  <span className="text-xs font-mono text-gray-500">({filteredSkills.length} Core Tools)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSkills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-5 rounded-2xl bg-[#080d29] border border-white/10 hover:border-blue-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg hover:shadow-blue-600/10"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </div>
                          <div className="text-[11px] text-gray-400 font-mono mt-0.5">
                            {skill.experience} Experience
                          </div>
                        </div>

                        {skill.badge && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 border border-blue-400/30 text-blue-300">
                            {skill.badge}
                          </span>
                        )}
                      </div>

                      {/* Proficiency Progress Bar */}
                      <div className="mt-4 space-y-1.5">
                        <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                          <span>Proficiency</span>
                          <span className="text-cyan-400 font-bold">{skill.level}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden p-[1px]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 transition-all duration-1000 shadow-[0_0_8px_#3B82F6]"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-[11px] text-gray-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
