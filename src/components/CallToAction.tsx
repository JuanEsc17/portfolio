import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface CallToActionProps {
  onOpenContact: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({ onOpenContact }) => {
  return (
    <div className="bg-dark-grid p-6 md:p-8 lg:p-10 flex flex-col justify-between h-full relative overflow-hidden border-t-2 lg:border-t-0 lg:border-l-2 border-[color:var(--c-border)] min-h-[320px] transition-colors duration-200">
      <Reveal className="relative z-10">
        {/* Título Llamativo */}
        <h2 className="font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-[color:var(--c-text)] leading-tight mb-8">
          {portfolioData.cta.heading}
        </h2>

        {/* Botón Contáctame */}
        <button
          onClick={onOpenContact}
          className="bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] border-2 border-stone-950 shadow-neo px-5 py-3 font-mono text-xs md:text-sm font-bold uppercase neo-btn inline-flex items-center gap-2 group"
        >
          <span>{portfolioData.cta.buttonText}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </Reveal>

      {/* Insignia estrellada (Starburst) decorativa en esmeralda con rotación lenta CSS */}
      <div className="absolute -bottom-6 -right-6 pointer-events-none select-none z-0 opacity-90">
        <svg 
          className="w-32 h-32 drop-shadow-[2px_2px_0px_#070706] animate-spin-slow" 
          viewBox="0 0 100 100" 
          fill="#34d399" 
          stroke="#0c0a09" 
          strokeWidth="3"
        >
          <path d="M50 0 L61 24 L86 14 L80 40 L100 50 L80 60 L86 86 L61 76 L50 100 L39 76 L14 86 L20 60 L0 50 L20 40 L14 14 L39 24 Z" />
        </svg>
      </div>
    </div>
  );
};
