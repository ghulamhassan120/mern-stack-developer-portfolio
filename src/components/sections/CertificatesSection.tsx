import React, { useState } from 'react';
import { CERTIFICATES } from '../../data/portfolioData';
import { Certificate } from '../../types';
import { Award, ExternalLink, ShieldCheck, CheckCircle2, X } from 'lucide-react';

export const CertificatesSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  // Hidden until real certificates are added in portfolioData.ts
  if (CERTIFICATES.length === 0) return null;

  return (
    <section id="certificates" className="py-24 relative z-10 bg-[#040614]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>VERIFIED CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional Certifications & <br />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              Industry Accreditation
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400">
            13 months of full-stack training at Saylani IT Training Programme, completed December 2026.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="p-6 rounded-3xl bg-[#080d2a] border border-white/10 hover:border-amber-500/50 transition-all duration-300 group cursor-pointer hover:-translate-y-2 shadow-xl hover:shadow-amber-500/10 flex flex-col justify-between"
            >
              <div>
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full rounded-xl border border-white/10 mb-4"
                  loading="lazy"
                />
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-2xl bg-gradient-to-r ${cert.badgeColor} text-white shadow-md`}>
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-400 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                    {cert.issueDate}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-mono">{cert.issuer}</p>

                <div className="mt-4 flex flex-wrap gap-1">
                  {cert.skills.slice(0, 3).map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-gray-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-amber-400 font-bold group-hover:underline">
                <span>View Credential</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Modal */}
        {selectedCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in">
            <div className="w-full max-w-lg bg-[#0a0f2e] border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h3 className="text-sm font-bold text-white">Verified Certificate</h3>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-1 text-gray-400 hover:text-white rounded-lg hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white">{selectedCert.title}</h2>
                <div className="text-xs text-amber-300 font-mono">Issued by {selectedCert.issuer} ({selectedCert.issueDate})</div>
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full rounded-xl border border-white/10"
                />
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 font-mono">
                  Credential ID: {selectedCert.credentialId}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-gray-400 uppercase font-mono">Verified Skills</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCert.skills.map((s, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 font-mono">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs flex items-center gap-2"
                >
                  <span>View Saylani Alumni Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
