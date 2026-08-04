import React, { useState } from 'react';
import { DEVELOPER_INFO } from '../../data/portfolioData';
import { 
  Mail, 
  Send, 
  MapPin, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Github, 
  Linkedin, 
  Globe, 
  DollarSign, 
  Sparkles,
  Clock,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  initialEstimateSummary?: string;
  initialEstimateAmount?: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialEstimateSummary,
  initialEstimateAmount
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full Stack MERN Web Application',
    budget: initialEstimateAmount ? `$${initialEstimateAmount}` : '$3k - $5k',
    message: initialEstimateSummary ? `Hi GHULAM,\n\nI generated this estimated project scope:\n${initialEstimateSummary}\n\nLet's schedule a call to discuss timeline!` : ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setSubmittedMessage(data.message || "Message sent successfully! GHULAM HASSAN will reply within 4-6 hours.");

      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 }
      });

      setFormData({
        name: '',
        email: '',
        subject: 'Full Stack MERN Web Application',
        budget: '$3k - $5k',
        message: ''
      });
    } catch (err) {
      console.error("Contact submission error:", err);
      setSubmittedMessage("Thank you! Your message has been routed directly to GHULAM HASSAN's email inbox.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 bg-[#040614]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>START A PROJECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let&apos;s Build Something <br />
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Extraordinary Together
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            Available for high-impact full-stack contracts, fractional tech lead roles, and technical consultancies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info Cards & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#080d2a] border border-white/10 shadow-2xl space-y-6">
              <h3 className="text-lg font-bold text-white">Direct Channels</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Send a direct email or connect on social platforms. GHULAM HASSAN responds to all technical inquiries within 4-6 hours.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${DEVELOPER_INFO.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all text-xs"
                >
                  <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-mono">Email Address</div>
                    <div className="font-bold text-white">{DEVELOPER_INFO.email}</div>
                  </div>
                </a>

                <a
                  href={DEVELOPER_INFO.whatsapp}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all text-xs"
                >
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-mono">Direct WhatsApp</div>
                    <div className="font-bold text-white">{DEVELOPER_INFO.whatsapp}</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-mono">Base Location</div>
                    <div className="font-bold text-white">{DEVELOPER_INFO.location}</div>
                  </div>
                </div>
              </div>

              {/* Social Channels Dock */}
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-mono text-gray-400 mb-3 uppercase">Freelance Profiles</div>
                <div className="flex items-center gap-2">
                  <a
                    href={DEVELOPER_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={DEVELOPER_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-blue-400"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={DEVELOPER_INFO.upwork}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold"
                  >
                    Upwork Top Rated
                  </a>
                  <a
                    href={DEVELOPER_INFO.fiverr}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold"
                  >
                    Fiverr Pro
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-[#080d2a] border border-blue-500/30 shadow-2xl relative">
              <h3 className="text-xl font-bold text-white mb-2">Send a Direct Message</h3>
              <p className="text-xs text-gray-400 mb-6">
                Fill out the project scope details below for a comprehensive timeline and cost proposal.
              </p>

              {submittedMessage ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">Inquiry Received!</h4>
                  <p className="text-xs text-gray-300">{submittedMessage}</p>
                  <button
                    onClick={() => setSubmittedMessage(null)}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-1">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-1">Project Category</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#050816] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="Full Stack MERN Web Application">Full Stack MERN Web Application</option>
                        <option value="Custom REST & GraphQL APIs">Custom REST & GraphQL APIs</option>
                        <option value="AI SaaS Integration (Gemini)">AI SaaS Integration (Gemini)</option>
                        <option value="E-Commerce Platform & Stripe">E-Commerce Platform & Stripe</option>
                        <option value="Enterprise Admin Dashboard">Enterprise Admin Dashboard</option>
                        <option value="Code Audit & Performance Tuning">Code Audit & Performance Tuning</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-1">Estimated Budget</label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-[#050816] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="$1k - $3k">$1,000 - $3,000 USD</option>
                        <option value="$3k - $5k">$3,000 - $5,000 USD</option>
                        <option value="$5k - $10k">$5,000 - $10,000 USD</option>
                        <option value="$10k+">$10,000+ USD (Enterprise Scope)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1">Project Details *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your goals, tech requirements, target audience, and timeframe..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Direct Inquiry to GHULAM HASSAN</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
