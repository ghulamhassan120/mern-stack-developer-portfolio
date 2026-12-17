import React from 'react';
import { Github, Code2, ExternalLink, Globe } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

// Real repositories only. Edit this list in one place when new
// public repos are added. No invented stars/forks/stats.
const REAL_REPOS = [
  {
    name: 'Full-Stack-PakForces',
    language: 'JavaScript',
    description:
      'PakForces Preparation — Pakistan Army/Navy/Air Force test-prep portal. React + Express + MongoDB, 1,400-question bank, per-user shuffled tests, Gemini AI question panel.',
    repoUrl: 'https://github.com/ghulamhassan120/Full-Stack-PakForces',
    liveUrl: 'https://pakforces.vercel.app',
  },
  {
    name: 'E-cormarce',
    language: 'JavaScript',
    description:
      'Full stack e-commerce store — React frontend, Express + MongoDB backend, Cloudinary image uploads, JWT authentication. Backend live on Vercel.',
    repoUrl: 'https://github.com/ghulamhassan120/E-cormarce',
    liveUrl: 'https://e-cormarce-6x3m.vercel.app',
  },
  {
    name: 'mern-stack-developer-portfolio',
    language: 'TypeScript',
    description:
      'This portfolio website — React, TypeScript and Tailwind CSS with a command menu, project estimator and AI assistant.',
    repoUrl: 'https://github.com/ghulamhassan120/mern-stack-developer-portfolio',
    liveUrl: 'https://ghulamhassan.vercel.app',
  },
  {
    name: 'Agentic-ai',
    language: 'Python',
    description:
      'AI agents project — experimenting with LLM-powered agents and automation workflows.',
    repoUrl: 'https://github.com/ghulamhassan120/Agentic-ai',
    liveUrl: 'https://github.com/ghulamhassan120/Agentic-ai',
  },
];

export const GitHubSection: React.FC = () => {
  return (
    <section id="github" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-3">
            <Github className="w-3.5 h-3.5" />
            <span>OPEN SOURCE & REPOS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            My Code on GitHub & <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Real Repositories
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            The actual code behind my live products — open any repository and read it yourself.
          </p>
        </div>

        {/* Profile Card */}
        <div className="p-8 rounded-3xl bg-[#080c2a] border border-white/10 shadow-2xl mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={DEVELOPER_INFO.profileImage}
                alt={DEVELOPER_INFO.name}
                className="w-16 h-16 rounded-2xl object-cover border border-purple-400/30 shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="text-base font-bold text-white">@ghulamhassan120 on GitHub</h3>
                <p className="text-xs text-gray-400 font-mono">
                  Full Stack & Mobile App Developer · Pakistan
                </p>
              </div>
            </div>

            <a
              href={DEVELOPER_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all self-start sm:self-auto"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Real Repositories Grid */}
        <div>
          <h3 className="text-sm font-mono uppercase tracking-widest text-cyan-400 font-bold mb-6">
            Featured GitHub Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REAL_REPOS.map((repo) => (
              <div
                key={repo.name}
                className="p-6 rounded-2xl bg-[#080d2a] border border-white/10 hover:border-purple-500/40 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-purple-400" />
                    <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {repo.name}
                    </h4>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-400/20 text-[10px] font-mono text-blue-300">
                    {repo.language}
                  </span>
                </div>

                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  {repo.description}
                </p>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4 text-xs font-mono">
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-purple-300 hover:text-purple-200 font-bold"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Code</span>
                  </a>
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 font-bold"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Live Site</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
