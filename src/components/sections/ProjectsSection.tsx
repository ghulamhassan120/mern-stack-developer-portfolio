import React, { useState } from 'react';
import { PROJECTS } from '../../data/portfolioData';
import { Project } from '../../types';
import { 
  Briefcase, 
  Search, 
  ExternalLink, 
  Github, 
  Heart, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Eye 
} from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'MERN Full Stack', 'AI & Cloud', 'E-Commerce', 'Admin Dashboards'];

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24 relative z-10 bg-[#040614]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured Case Studies & <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              MERN Stack Architecture
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            Real-world enterprise web applications built with React 19, Express, Node.js, MongoDB Atlas, Redis, and Gemini AI.
          </p>
        </div>

        {/* Featured Flagship Hero Card */}
        {featuredProjects.length > 0 && selectedCategory === 'All' && !searchQuery && (
          <div className="mb-16">
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Flagship Case Study
            </div>

            <div className="p-8 rounded-3xl bg-[#080d2c] border border-blue-500/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden relative group">
              <div className="lg:col-span-7 space-y-4">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-mono">
                  {featuredProjects[0].category}
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {featuredProjects[0].title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {featuredProjects[0].description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {featuredProjects[0].techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                  {featuredProjects[0].metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="text-[10px] text-gray-400 font-mono">{m.label}</div>
                      <div className="text-sm font-bold text-white font-mono">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 flex items-center gap-3">
                  <button
                    onClick={() => onSelectProject(featuredProjects[0])}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Inspect Case Study</span>
                  </button>
                  <a
                    href={featuredProjects[0].githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Preview Image */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/15 h-64 sm:h-72">
                <img
                  src={featuredProjects[0].image}
                  alt={featuredProjects[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Filter Tabs & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, tech..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-5 rounded-3xl bg-[#070b24] border border-white/10 hover:border-blue-500/50 transition-all duration-300 group flex flex-col justify-between hover:-translate-y-2 shadow-xl hover:shadow-blue-600/10"
            >
              <div>
                {/* Image Card */}
                <div className="relative rounded-2xl overflow-hidden h-44 mb-4 border border-white/10">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300">
                    {proj.category}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-[11px] font-mono text-blue-400 mt-0.5">{proj.subtitle}</p>

                <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {proj.techStack.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {proj.techStack.length > 4 && (
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-gray-400">
                      +{proj.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onSelectProject(proj)}
                  className="text-xs font-bold text-blue-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                >
                  <span>Details & Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400 flex items-center gap-1 font-mono">
                    <Heart className="w-3 h-3 text-rose-500" />
                    <span>{proj.likes}</span>
                  </span>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
