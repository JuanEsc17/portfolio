import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sanitizeUrl } from '../utils/security';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  onOpenResume?: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = () => {
  return (
    <div id="experiencia" className="flex flex-col md:flex-row h-full bg-[var(--c-surface)] transition-colors duration-200">
      {/* Etiqueta Lateral: EXPERIENCIA */}
      <div className="bg-[var(--c-surface-2)] border-b-2 md:border-b-0 md:border-r-2 border-[color:var(--c-border)] p-6 md:p-8 flex md:flex-col justify-between items-start min-w-[170px] md:min-w-[200px] group">
        <div>
          <span className="font-extrabold text-xl md:text-2xl tracking-tight uppercase block text-[color:var(--c-text)]">
            EXPERIENCIA
          </span>
          <ArrowRight className="w-5 h-5 mt-2 stroke-[3] text-[color:var(--c-accent-text)] group-hover:translate-x-1.5 transition-transform duration-200" />
        </div>
      </div>

      {/* Contenido de la Línea de Tiempo */}
      <div className="flex-1 p-6 md:p-8 lg:p-10 flex flex-col justify-between">
        <div className="relative pl-6 md:pl-8 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-[var(--c-border-strong)]">
          {portfolioData.experience.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 100}>
              <div className="relative group">
                {/* Punto circular acento en la línea */}
                <div className="absolute -left-[29px] md:-left-[37px] top-1 w-4 h-4 rounded-full bg-[var(--c-accent)] border-2 border-[color:var(--c-surface)] ring-2 ring-[var(--c-accent-text)] group-hover:scale-125 transition-transform duration-200"></div>

                {/* Título de Puesto y Empresa */}
                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <h3 className="font-black text-sm md:text-base uppercase tracking-tight text-[color:var(--c-text)]">
                    {exp.role} {exp.company && <>• <span className="text-[color:var(--c-accent-text)]">{exp.company}</span></>}
                  </h3>
                </div>

                {/* Período */}
                <div className="font-mono text-xs font-bold text-[color:var(--c-subtle)] uppercase mb-2">
                  {exp.period}
                </div>

                {/* Descripción */}
                <p className="font-mono text-xs md:text-sm text-[color:var(--c-muted)] leading-relaxed max-w-xl">
                  {exp.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Botón Ver CV Completo */}
        <Reveal delayMs={140} className="mt-8 pt-4">
          <a
            href={sanitizeUrl(portfolioData.resumeUrl || '/cv.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            download="CV-Juan-Escudero.pdf"
            className="border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 px-4 py-2 text-xs font-mono font-bold uppercase bg-[var(--c-surface-2)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] shadow-neo neo-btn inline-flex items-center gap-2 group"
          >
            <span>VER CV COMPLETO</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </Reveal>
      </div>
    </div>
  );
};
