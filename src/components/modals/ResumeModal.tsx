import React from 'react';
import { X, Download, FileText, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Generación de descarga en texto o simulación de PDF
    const textContent = `CURRÍCULUM VITAE - ${portfolioData.brand}\n${portfolioData.title}\n\nRESUMEN:\n${portfolioData.subtitle}\n\nEXPERIENCIA:\n` +
      portfolioData.experience.map(e => `- ${e.role}${e.company ? ` en ${e.company}` : ''} (${e.period})\n  ${e.description}`).join('\n\n') +
      `\n\nHABILIDADES:\n` + portfolioData.skills.map(s => s.name).join(', ') +
      `\n\nCERTIFICACIONES:\n` + portfolioData.certifications.map(c => `- ${c.title} (${c.issuer}, ${c.date})`).join('\n');
    
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV-${portfolioData.brand.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-backdrop-in">
      <div 
        className="w-full max-w-2xl bg-[var(--c-surface)] text-[color:var(--c-text)] border-[3px] border-[color:var(--c-border-strong)] shadow-neo-xl relative max-h-[90vh] flex flex-col animate-modal-in"
        role="dialog"
        aria-modal="true"
      >
        {/* Header estilo ventana retro */}
        <div className="bg-[var(--c-surface-2)] border-b-[3px] border-[color:var(--c-border)] p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[color:var(--c-accent-text)]" />
            <span className="font-mono font-bold text-sm uppercase tracking-wider text-[color:var(--c-text)]">
              CURRÍCULUM VITAE
            </span>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 bg-[var(--c-surface)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center font-bold text-sm"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido scrollable */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          <div className="border-b-2 border-[color:var(--c-border)] pb-4">
            <h2 className="text-3xl font-black uppercase tracking-tight text-[color:var(--c-text)]">{portfolioData.brand}</h2>
            <p className="font-mono text-sm font-bold text-[color:var(--c-accent-text)] mt-1">{portfolioData.title}</p>
            <p className="font-mono text-xs text-[color:var(--c-muted)] mt-2">{portfolioData.subtitle}</p>
          </div>

          <div>
            <h3 className="font-bold text-lg uppercase flex items-center gap-2 mb-3 text-[color:var(--c-text)]">
              <Briefcase className="w-4 h-4 text-[color:var(--c-accent-text)]" />
              <span>Experiencia Laboral</span>
            </h3>
            <div className="space-y-4">
              {portfolioData.experience.map((exp) => (
                <div key={exp.id} className="border-2 border-[color:var(--c-border-strong)] p-3 bg-[var(--c-surface-2)] shadow-neo-sm">
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <span className="font-bold text-sm uppercase text-[color:var(--c-text)]">{exp.role}</span>
                    <span className="font-mono text-xs text-[color:var(--c-subtle)]">{exp.period}</span>
                  </div>
                  {exp.company && <div className="font-mono text-xs text-[color:var(--c-accent-text)] font-bold mb-1">{exp.company}</div>}
                  <p className="font-mono text-xs text-[color:var(--c-muted)]">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg uppercase flex items-center gap-2 mb-3 text-[color:var(--c-text)]">
              <GraduationCap className="w-4 h-4 text-[color:var(--c-accent-text)]" />
              <span>Certificaciones</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {portfolioData.certifications.map((cert) => (
                <div key={cert.id} className="border-2 border-[color:var(--c-border-strong)] p-3 bg-[var(--c-surface-2)] shadow-neo-sm">
                  <div className="font-bold text-sm text-[color:var(--c-text)]">{cert.title}</div>
                  <div className="font-mono text-xs text-[color:var(--c-muted)]">{cert.issuer} • {cert.date}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-[color:var(--c-border)] pt-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 font-mono text-xs font-bold uppercase border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] bg-[var(--c-surface-2)] hover:bg-[var(--c-surface-3)] text-[color:var(--c-text)] shadow-neo neo-btn"
            >
              Cerrar
            </button>
            <button
              onClick={handleDownload}
              className="px-5 py-2 font-mono text-xs font-bold uppercase border-2 border-stone-950 bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] shadow-neo neo-btn flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Archivo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
