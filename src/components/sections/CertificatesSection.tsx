import React, { useState } from 'react';
import { CERTIFICATES } from '../../data/portfolioData';
import { Certificate } from '../../types';
import { X } from 'lucide-react';

export const CertificatesSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  if (CERTIFICATES.length === 0) return null;

  return (
    <section id="certificates" className="py-16 relative z-10 bg-[#040614]/80">
      <div className="max-w-[420px] mx-auto px-4 sm:px-6 lg:px-8">
        {CERTIFICATES.map((cert) => (
          <img
            key={cert.id}
            src={cert.image}
            alt={cert.title}
            onClick={() => setSelectedCert(cert)}
            className="w-full rounded-2xl border border-white/10 shadow-2xl cursor-pointer hover:border-amber-500/50 transition-all duration-300"
            loading="lazy"
          />
        ))}
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={() => setSelectedCert(null)}
        >
          <button
            onClick={() => setSelectedCert(null)}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedCert.image}
            alt={selectedCert.title}
            className="max-w-5xl w-full max-h-[92vh] object-contain rounded-xl"
          />
        </div>
      )}
    </section>
  );
};
