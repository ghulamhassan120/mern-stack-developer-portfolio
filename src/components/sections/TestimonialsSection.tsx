import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../../data/portfolioData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative z-10 bg-[#040614]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Quote className="w-3.5 h-3.5" />
            <span>CLIENT REVIEWS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Trusted by CTOs & <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              International Founders
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            Read verified feedback from global startups, CTOs, and product leaders who hired Alex for full-stack contracts.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#080e2f] border border-blue-500/30 shadow-2xl shadow-blue-600/10 relative overflow-hidden">
            <Quote className="w-20 h-20 text-blue-500/10 absolute -top-4 -right-4 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-cyan-400/50 shadow-xl shrink-0"
                referrerPolicy="no-referrer"
              />

              <div className="space-y-4 text-center sm:text-left">
                {/* Stars */}
                <div className="flex items-center justify-center sm:justify-start gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-gray-200 leading-relaxed italic">
                  &ldquo;{current.text}&rdquo;
                </p>

                <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">{current.name}</h3>
                    <p className="text-xs text-blue-400 font-mono">
                      {current.role} • {current.company}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold self-center sm:self-auto">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{current.platform}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentIndex === idx ? 'bg-cyan-400 w-8' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
