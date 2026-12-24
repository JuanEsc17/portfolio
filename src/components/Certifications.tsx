import React, { useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Certification } from '../types/portfolio';
import { sanitizeUrl } from '../utils/security';
import { Reveal } from './Reveal';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  return (
    <div id="certificaciones" className="bg-[var(--c-surface-2)] p-6 md:p-8 flex flex-col justify-between h-full border-t-2 lg:border-t-0 lg:border-l-2 border-[color:var(--c-border)] transition-colors duration-200">
      <div>
        {/* Título de la sección */}
        <Reveal>
          <h2 className="font-extrabold text-xl md:text-2xl uppercase tracking-tight text-[color:var(--c-text)] mb-6">
            CERTIFICACIONES
          </h2>
        </Reveal>

        {/* Tarjetas de Certificados */}
        <div className="space-y-4">
          {portfolioData.certifications.map((cert, index) => {
            const isSelected = activeCert?.id === cert.id;
            return (
              <Reveal key={cert.id} delayMs={index * 90}>
                <div
                  onClick={() => setActiveCert(isSelected ? null : cert)}
                  className={`border-[3px] shadow-neo p-5 sm:p-6 flex flex-col items-center justify-center cursor-pointer neo-card-interactive group ${
                    isSelected
                      ? 'bg-[var(--c-accent-soft)] border-[color:var(--c-accent-text)]'
                      : 'bg-[var(--c-surface)] border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)]'
                  }`}
                >
                  <div className="font-black text-2xl sm:text-3xl text-[color:var(--c-text)] uppercase tracking-tight group-hover:text-[color:var(--c-accent-text)] transition-colors">
                    Cert {index + 1}
                  </div>
                  
                  {/* Información detallada */}
                  <div className="mt-2 text-center">
                    <span className="font-mono text-xs font-bold text-[color:var(--c-text)] uppercase block">
                      {cert.title}
                    </span>
                    <span className="font-mono text-[11px] text-[color:var(--c-muted)] block">
                      {cert.issuer} • {cert.date}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Botón Ver Todas las Certificaciones */}
      <Reveal delayMs={180} className="mt-6 pt-2">
        <a
          href={sanitizeUrl(portfolioData.socials.find((s) => s.platform === 'linkedin')?.url || 'https://www.linkedin.com')}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[var(--c-surface)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm px-4 py-3 font-mono text-xs font-bold uppercase neo-btn flex items-center justify-center gap-2 text-center group"
        >
          <span>VER TODAS LAS CERTIFICACIONES</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </a>
      </Reveal>

      {/* Detalle del certificado seleccionado */}
      {activeCert && (
        <div key={activeCert.id} className="mt-4 p-3.5 bg-[var(--c-surface)] border-2 border-[color:var(--c-border-strong)] border-l-4 border-l-[color:var(--c-accent-text)] shadow-neo-sm font-mono text-xs animate-pop-in">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 font-bold uppercase text-[color:var(--c-accent-text)]">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>{activeCert.title}</span>
            </div>
            {activeCert.credentialUrl && (
              <a
                href={sanitizeUrl(activeCert.credentialUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold uppercase text-[color:var(--c-text)] underline hover:text-[color:var(--c-accent-text)] shrink-0 transition-colors"
              >
                Credencial ↗
              </a>
            )}
          </div>
          <p className="text-[color:var(--c-muted)]">{activeCert.description}</p>
        </div>
      )}
    </div>
  );
};
