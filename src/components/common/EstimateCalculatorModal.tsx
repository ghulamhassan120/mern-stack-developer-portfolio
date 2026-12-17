import React, { useState } from 'react';
import { 
  X, 
  Calculator, 
  Check, 
  Sparkles, 
  ArrowRight, 
  Send, 
  DollarSign, 
  Clock 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EstimateCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEstimate: (estimateSummary: string, estimatedTotal: number) => void;
}

export const EstimateCalculatorModal: React.FC<EstimateCalculatorModalProps> = ({
  isOpen,
  onClose,
  onSelectEstimate
}) => {
  const [selectedType, setSelectedType] = useState<'web' | 'mobile' | 'saas' | 'ecommerce' | 'api'>('web');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'auth', 'responsive', 'database'
  ]);
  const [timeline, setTimeline] = useState<'standard' | 'express'>('standard');

  if (!isOpen) return null;

  const projectTypes = [
    { id: 'web', name: 'Full Stack Web App', basePrice: 500, time: '2-4 Weeks' },
    { id: 'mobile', name: 'Mobile App (React Native / Expo)', basePrice: 600, time: '2-4 Weeks' },
    { id: 'saas', name: 'SaaS Tool & Admin Dashboard', basePrice: 600, time: '2-4 Weeks' },
    { id: 'ecommerce', name: 'E-Commerce Store', basePrice: 700, time: '3-4 Weeks' },
    { id: 'api', name: 'REST API Backend', basePrice: 300, time: '1-2 Weeks' }
  ];

  const featureAddons = [
    { id: 'auth', name: 'Login / Signup & User Accounts', price: 100 },
    { id: 'responsive', name: 'Premium Responsive UI Design', price: 150 },
    { id: 'database', name: 'Admin Panel & Data Management', price: 200 },
    { id: 'stripe', name: 'Online Payments Integration', price: 200 },
    { id: 'ai', name: 'AI Features (Gemini API)', price: 250 },
    { id: 'realtime', name: 'Real-time Chat / Notifications', price: 250 },
    { id: 'redis', name: 'Image Uploads (Cloudinary)', price: 100 },
    { id: 'cicd', name: 'Deployment & Launch Support', price: 100 }
  ];

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const base = projectTypes.find((p) => p.id === selectedType)?.basePrice || 2000;
  const addonsTotal = selectedFeatures.reduce((sum, fid) => {
    const feat = featureAddons.find((f) => f.id === fid);
    return sum + (feat ? feat.price : 0);
  }, 0);

  const multiplier = timeline === 'express' ? 1.25 : 1;
  const estimatedTotal = Math.round((base + addonsTotal) * multiplier);

  const handleApply = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
    const typeObj = projectTypes.find((p) => p.id === selectedType);
    const featNames = selectedFeatures
      .map((fid) => featureAddons.find((f) => f.id === fid)?.name)
      .filter(Boolean)
      .join(', ');

    const summary = `Estimated Scope: ${typeObj?.name} with features: [${featNames}]. Timeline: ${timeline.toUpperCase()}. Estimated Investment: $${estimatedTotal}`;
    onSelectEstimate(summary, estimatedTotal);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-[#0a0f2e] border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden shadow-blue-600/20">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-500/20 border border-blue-400/30 text-cyan-300">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Project Cost Estimator</h2>
              <p className="text-xs text-gray-400">Calculate instant estimate for your contract</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-xl hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {/* Step 1: Project Type */}
          <div>
            <label className="block text-xs font-mono uppercase text-cyan-400 tracking-wider font-bold mb-2">
              1. Select Project Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projectTypes.map((pt) => (
                <button
                  key={pt.id}
                  onClick={() => setSelectedType(pt.id as any)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedType === pt.id
                      ? 'bg-blue-600/30 border-blue-400 text-white shadow-md shadow-blue-600/20'
                      : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span>{pt.name}</span>
                    <span className="text-cyan-300 font-mono">${pt.basePrice}</span>
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <span>Est. {pt.time}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Features */}
          <div>
            <label className="block text-xs font-mono uppercase text-purple-400 tracking-wider font-bold mb-2">
              2. Add Modules & Features
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {featureAddons.map((feat) => {
                const isChecked = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    onClick={() => toggleFeature(feat.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all ${
                      isChecked
                        ? 'bg-purple-600/20 border-purple-400 text-white'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isChecked ? 'bg-purple-500 border-purple-400 text-white' : 'border-gray-600'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span>{feat.name}</span>
                    </div>
                    <span className="text-gray-400 font-mono">+${feat.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Speed */}
          <div>
            <label className="block text-xs font-mono uppercase text-emerald-400 tracking-wider font-bold mb-2">
              3. Delivery Speed
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTimeline('standard')}
                className={`p-3 rounded-xl border text-xs text-left transition-all ${
                  timeline === 'standard'
                    ? 'bg-emerald-600/30 border-emerald-400 text-white'
                    : 'bg-white/5 border-white/10 text-gray-400'
                }`}
              >
                <div className="font-bold">Standard Delivery</div>
                <div className="text-[10px] text-gray-400">Regular sprint pace</div>
              </button>
              <button
                onClick={() => setTimeline('express')}
                className={`p-3 rounded-xl border text-xs text-left transition-all ${
                  timeline === 'express'
                    ? 'bg-amber-600/30 border-amber-400 text-white'
                    : 'bg-white/5 border-white/10 text-gray-400'
                }`}
              >
                <div className="font-bold flex items-center gap-1">
                  <span>Express Rush</span>
                  <Sparkles className="w-3 h-3 text-amber-300" />
                </div>
                <div className="text-[10px] text-gray-400">+25% priority speed</div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer calculation & CTA */}
        <div className="p-5 bg-white/[0.03] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-[10px] font-mono text-gray-400 uppercase">Estimated Total Investment</div>
            <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              ${estimatedTotal.toLocaleString()} <span className="text-xs text-gray-400 font-normal">USD</span>
            </div>
          </div>

          <button
            onClick={handleApply}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all transform hover:scale-105 active:scale-95"
          >
            <span>Apply Estimate to Contact Form</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
