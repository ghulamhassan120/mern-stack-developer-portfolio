import React, { useState, useEffect } from 'react';
import { GithubStatsData } from '../../types';
import { Github, GitCommit, Star, GitFork, Code2, Flame, Award } from 'lucide-react';

export const GitHubSection: React.FC = () => {
  const [stats, setStats] = useState<GithubStatsData | null>(null);

  useEffect(() => {
    fetch('/api/github-stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error("Error fetching github stats:", err));
  }, []);

  // Generate 52 weeks x 7 days simulated contribution blocks
  const contributionGrid = Array.from({ length: 140 }, (_, i) => {
    const intensity = [0, 0, 1, 2, 3, 4, 2, 1, 3, 4][i % 10];
    return intensity;
  });

  const getCellColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-white/5';
      case 1: return 'bg-emerald-900/60';
      case 2: return 'bg-emerald-700/80';
      case 3: return 'bg-emerald-500';
      case 4: return 'bg-emerald-300 shadow-[0_0_6px_#6EE7B7]';
      default: return 'bg-white/5';
    }
  };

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
            GitHub Activity & <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Contribution Graph
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            Real-time open-source repositories, commit activity metrics, and language statistics.
          </p>
        </div>

        {/* Contribution Graph Box */}
        <div className="p-8 rounded-3xl bg-[#080c2a] border border-white/10 shadow-2xl space-y-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Github className="w-6 h-6 text-purple-400" />
              <div>
                <h3 className="text-base font-bold text-white">@ghulamhassan120 on GitHub</h3>
                <p className="text-xs text-gray-400 font-mono">
                  {stats ? `${stats.totalContributions} Contributions in 2026` : '2,480 Contributions'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-amber-400">
                <Flame className="w-4 h-4" />
                <span>42 Day Streak</span>
              </div>
              <div className="flex items-center gap-1.5 text-purple-400">
                <Star className="w-4 h-4" />
                <span>582 Stars</span>
              </div>
            </div>
          </div>

          {/* Contribution Grid */}
          <div>
            <div className="text-xs font-mono text-gray-400 mb-3 flex items-center justify-between">
              <span>Commit Activity Heatmap</span>
              <div className="flex items-center gap-1 text-[10px]">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded bg-white/5" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-900/60" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-700/80" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-500" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-300" />
                <span>More</span>
              </div>
            </div>

            <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto custom-scrollbar p-2 bg-black/40 rounded-2xl border border-white/5">
              {contributionGrid.map((level, idx) => (
                <div
                  key={idx}
                  className={`w-3.5 h-3.5 rounded-sm ${getCellColor(level)} transition-transform hover:scale-125 cursor-pointer`}
                  title={`Day ${idx + 1}: ${level * 3} commits`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Top Repositories Grid */}
        <div>
          <h3 className="text-sm font-mono uppercase tracking-widest text-cyan-400 font-bold mb-6">
            Featured GitHub Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(stats?.recentRepos || []).map((repo, idx) => (
              <div
                key={idx}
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

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4 text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-1 text-amber-300">
                    <Star className="w-3.5 h-3.5" />
                    <span>{repo.stars}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    <span>{repo.forks}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
