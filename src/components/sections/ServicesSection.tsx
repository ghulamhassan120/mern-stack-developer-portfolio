import React from 'react';
import { SectionId } from '../../types';
import { SERVICES } from '../../data/portfolioData';
import { 
  Layers, 
  Server, 
  BarChart3, 
  ShoppingBag, 
  Sparkles, 
  Zap, 
  Check, 
  ArrowRight, 
  Clock, 
  DollarSign 
} from 'lucide-react';

interface ServicesSectionProps {
  onNavigate: (section: SectionId) => void;
  onOpenEstimate: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigate,
  onOpenEstimate
}) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-blue-400" />;
      case 'Server': return <Server className="w-6 h-6 text-purple-400" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-cyan-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-amber-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-rose-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-emerald-400" />;
      default: return <Layers className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>EXPERT SERVICES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            High-Impact MERN & <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Full Stack Solutions
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            Tailored engineering services designed to turn complex business requirements into fast, resilient digital products.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`p-7 rounded-3xl bg-[#080d2a] border transition-all duration-300 relative flex flex-col justify-between group hover:-translate-y-2 shadow-xl ${
                service.popular
                  ? 'border-blue-500/50 shadow-blue-600/10'
                  : 'border-white/10 hover:border-blue-500/40'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3.5 right-6 px-3 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-mono text-[10px] font-bold tracking-wider shadow-md">
                  MOST POPULAR
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getServiceIcon(service.icon)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-gray-400 mt-0.5">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      <span>{service.deliveryTime}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features Checklist */}
                <div className="space-y-2 mb-8 border-t border-white/10 pt-4">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                      <div className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase">Starting From</div>
                  <div className="text-lg font-extrabold text-white font-mono">
                    {service.startingPrice}
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all group-hover:bg-blue-600"
                >
                  <span>Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Estimate Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-slate-900/40 border border-white/15 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white">Need a custom scope or enterprise quote?</h3>
            <p className="text-xs text-gray-300 mt-1 max-w-xl">
              Use our interactive project cost estimator to select modules, API microservices, and delivery timeline for an instant quotation.
            </p>
          </div>

          <button
            onClick={onOpenEstimate}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/30 whitespace-nowrap transition-all transform hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Launch Estimate Calculator</span>
          </button>
        </div>
      </div>
    </section>
  );
};
