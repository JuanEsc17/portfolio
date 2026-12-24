import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const about = portfolioData.about;
  if (!about) return null;

  return (
    <section
      id="sobre-mi"
      className="border-b-2 border-[color:var(--c-border)] bg-[var(--c-surface)] flex flex-col md:flex-row items-stretch transition-colors duration-200"
    >
      {/* Etiqueta Lateral: SOBRE MÍ */}
      <div className="bg-[var(--c-surface-2)] border-b-2 md:border-b-0 md:border-r-2 border-[color:var(--c-border)] px-6 md:px-8 py-5 md:py-8 flex md:flex-col justify-between items-start min-w-[180px] md:min-w-[200px] group">
        <div>
          <span className="font-extrabold text-lg md:text-xl tracking-wider uppercase block text-[color:var(--c-text)]">
            SOBRE MÍ
          </span>
          <ArrowRight className="w-5 h-5 mt-1.5 stroke-[3] text-[color:var(--c-accent-text)] group-hover:translate-x-1.5 transition-transform duration-200" />
        </div>
      </div>

      {/* Contenido Principal: Bio + Tarjetas de Destacados */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Columna Bio */}
        <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-[color:var(--c-border)] flex flex-col justify-center">
          <Reveal>
            <h2 className="font-black text-xl sm:text-2xl uppercase tracking-tight text-[color:var(--c-text)] mb-4">
              {about.heading}
            </h2>
            <div className="space-y-3.5">
              {about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="font-mono text-xs sm:text-sm text-[color:var(--c-muted)] leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Columna Destacados */}
        <div className="lg:col-span-5 p-6 md:p-8 bg-[var(--c-surface-2)] flex flex-col justify-center gap-3.5 transition-colors duration-200">
          {about.highlights.map((item, idx) => (
            <Reveal key={item.label} delayMs={idx * 80}>
              <div className="bg-[var(--c-surface)] border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] shadow-neo-sm p-3.5 neo-card-interactive">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[color:var(--c-accent-text)] block mb-1">
                  {item.label}
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-[color:var(--c-text)] block">
                  {item.value}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
