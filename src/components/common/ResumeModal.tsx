import React from 'react';
import { 
  X, 
  Download, 
  Printer, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code2, 
  Globe, 
  Mail, 
  Phone, 
  MapPin 
} from 'lucide-react';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { DEVELOPER_INFO, EXPERIENCES, EDUCATIONS, SKILL_CATEGORIES } from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

 const handleDownload = async () => {
  const resume = document.getElementById("resume");

  const canvas = await html2canvas(resume, {
    scale: 2,
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save("Ghulam-Hassan-CV.pdf");
};
  return (
    <div id="resume">
         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="w-full max-w-4xl max-h-[90vh] bg-[#090d24] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col shadow-blue-500/10">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-xs font-mono text-gray-400">
              GHULAM_HASSAN_Resume_CV.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white rounded-xl hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#050816] text-gray-200 custom-scrollbar print:bg-white print:text-black">
          {/* Header Info */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">
                  {DEVELOPER_INFO.name}
                </h1>
                <p className="text-blue-400 font-semibold text-lg mt-1">
                  {DEVELOPER_INFO.title}
                </p>
                <p className="text-xs text-gray-400 max-w-xl mt-2 leading-relaxed">
                  {DEVELOPER_INFO.shortBio}
                </p>
              </div>

              <div className="space-y-1.5 text-xs text-gray-300 font-mono">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>{DEVELOPER_INFO.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-purple-400" />
                  <span>{DEVELOPER_INFO.whatsapp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{DEVELOPER_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Competencies Grid */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-cyan-400 font-bold mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4" /> Technical Proficiency
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs font-bold text-white mb-2">{cat.title}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-300 font-mono"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-purple-400 font-bold mb-4 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Professional Experience
            </h2>
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative pl-5 border-l-2 border-blue-500/40">
                  <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_#3B82F6]" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h3 className="text-base font-bold text-white">{exp.role}</h3>
                    <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-gray-400 mt-0.5">
                    {exp.company} • {exp.location}
                  </div>
                  <p className="text-xs text-gray-300 mt-2">{exp.description}</p>
                  <ul className="mt-2 space-y-1">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="text-xs text-gray-400 flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-emerald-400 font-bold mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            {EDUCATIONS.map((edu, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white">{edu.degree}</h3>
                  <span className="text-xs font-mono text-gray-400">{edu.period}</span>
                </div>
                <div className="text-xs text-blue-400 mt-1">{edu.institution}</div>
                <p className="text-xs text-gray-400 mt-2">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
 
  );
};
