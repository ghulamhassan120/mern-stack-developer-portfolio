import React, { useState } from 'react';
import { BLOG_POSTS } from '../../data/portfolioData';
import { BlogPost } from '../../types';
import { BookOpen, Clock, ArrowRight, X, User } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>TECHNICAL WRITING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Articles, Guides & <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              MERN Architectural Blueprints
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            In-depth developer guides covering React 19 performance, Node microservice scaling, Redis caching, and Gemini AI integrations.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePost(post)}
              className="p-6 rounded-3xl bg-[#080d2a] border border-white/10 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer hover:-translate-y-2 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative rounded-2xl overflow-hidden h-44 mb-4 border border-white/10">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300">
                    {post.category}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-gray-400 mb-2">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>{post.date} • {post.readTime}</span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-gray-400 mt-2 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-blue-400 font-bold group-hover:underline">
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Post Reader Modal */}
        {activePost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in">
            <div className="w-full max-w-3xl max-h-[90vh] bg-[#090e2b] border border-blue-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 bg-white/[0.03] border-b border-white/10">
                <span className="text-xs font-mono text-cyan-300">{activePost.category}</span>
                <button
                  onClick={() => setActivePost(null)}
                  className="p-1.5 text-gray-400 hover:text-white rounded-xl hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 custom-scrollbar bg-[#050816] text-gray-200">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{activePost.title}</h1>
                <div className="flex items-center gap-3 text-xs font-mono text-gray-400 pb-4 border-b border-white/10">
                  <span>Written by {activePost.author.name}</span>
                  <span>•</span>
                  <span>{activePost.date}</span>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-line space-y-4">
                  {activePost.fullContent}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
