import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectImageCarousel } from './ProjectImageCarousel';
import { Reveal } from './Reveal';
import { portfolioData } from '../data/portfolioData';
import { Project } from '../types/portfolio';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
  onViewAllProjects: () => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject, onViewAllProjects }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const projects = portfolioData.projects;
  const currentProject = projects[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  // Ilustración de arte estilo Weatherly fiel a la referencia
  const renderWeatherlyIllustration = () => (
    <div className="w-full h-44 sm:h-52 md:h-60 bg-[#ffeff2] border-2 border-black relative overflow-hidden flex items-center justify-center p-4">
      {/* Sol de fondo con rayos estilo retro */}
      <div className="absolute top-2 left-6 sm:left-12 w-28 h-28 bg-[#FF8C00] rounded-full border-[3px] border-black flex items-center justify-center">
        <div className="w-full h-[3px] bg-black rotate-45"></div>
        <div className="w-full h-[3px] bg-black -rotate-45 absolute"></div>
      </div>

      {/* Nube celeste con bordes negros gruesos */}
      <div className="relative z-10 translate-y-2 translate-x-[-10px] sm:translate-x-[-20px]">
        <svg className="w-48 sm:w-56 h-auto drop-shadow-[3px_3px_0px_#000]" viewBox="0 0 160 100" fill="#66B3FF" stroke="#000000" strokeWidth="4" strokeLinejoin="round">
          <path d="M 30,70 A 25,25 0 0,1 60,40 A 35,35 0 0,1 120,45 A 25,25 0 0,1 145,70 A 15,15 0 0,1 130,85 L 35,85 A 15,15 0 0,1 30,70 Z" />
        </svg>
      </div>

      {/* Tarjeta de temperatura 24°C idéntica a la imagen */}
      <div className="absolute bottom-4 right-4 sm:right-8 z-20 bg-white border-[3px] border-black shadow-neo px-4 py-1.5 flex items-center">
        <span className="font-black text-3xl sm:text-4xl text-black tracking-tight font-sans">
          24°C
        </span>
      </div>
    </div>
  );

  // Ilustración para DevFlow
  const renderDevFlowIllustration = () => (
    <div className="w-full h-44 sm:h-52 md:h-60 bg-stone-900 border-2 border-stone-700 relative overflow-hidden flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-stone-800 border-2 border-stone-600 shadow-neo p-4">
        <div className="flex items-center gap-2 border-b-2 border-stone-700 pb-2 mb-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400 border border-stone-950"></div>
          <div className="w-3 h-3 rounded-full bg-stone-400 border border-stone-950"></div>
          <div className="w-3 h-3 rounded-full bg-stone-100 border border-stone-950"></div>
          <span className="font-mono text-xs font-bold text-stone-300 ml-2">devflow-pipeline</span>
        </div>
        <div className="space-y-2">
          <div className="h-3.5 bg-emerald-400 border border-stone-950 w-3/4"></div>
          <div className="h-3.5 bg-stone-700 border border-stone-600 w-1/2"></div>
          <div className="h-3.5 bg-stone-200 border border-stone-950 w-2/3"></div>
        </div>
      </div>
    </div>
  );

  // Ilustración para ShopEase
  const renderShopEaseIllustration = () => (
    <div className="w-full h-44 sm:h-52 md:h-60 bg-stone-900 border-2 border-stone-700 relative overflow-hidden flex items-center justify-center p-6">
      <div className="relative bg-stone-800 border-2 border-stone-600 shadow-neo p-4 w-full max-w-sm flex items-center gap-4">
        <div className="w-16 h-16 bg-emerald-400 border-2 border-stone-950 flex items-center justify-center font-black text-2xl">
          🛍️
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="h-4 bg-stone-100 w-3/4"></div>
          <div className="h-3 bg-stone-700 border border-stone-600 w-1/2"></div>
          <div className="font-mono text-xs font-bold text-emerald-400">$129.00 USD</div>
        </div>
      </div>
    </div>
  );

  const getIllustration = (id: string) => {
    switch (id) {
      case 'weatherly': return renderWeatherlyIllustration();
      case 'devflow': return renderDevFlowIllustration();
      default: return renderShopEaseIllustration();
    }
  };

  return (
    <div id="proyectos" className="p-6 md:p-8 lg:p-10 flex flex-col justify-between h-full bg-[var(--c-surface)] transition-colors duration-200">
      <Reveal>
        {/* Cabecera de la sección de proyectos */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-extrabold text-xl md:text-2xl uppercase tracking-tight text-[color:var(--c-text)]">
            PROYECTOS DESTACADOS
          </h2>
          
          {/* Controles del carrusel < y > */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Proyecto anterior"
              className="w-8 h-8 bg-[var(--c-surface-2)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center font-bold text-sm"
            >
              <ChevronLeft className="w-4 h-4 stroke-[3]" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Proyecto siguiente"
              className="w-8 h-8 bg-[var(--c-surface-2)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center font-bold text-sm"
            >
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Botón Ver Todos los Proyectos */}
        <div className="mb-6">
          <button 
            onClick={onViewAllProjects}
            className="border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] px-3.5 py-1.5 text-xs font-mono font-bold uppercase bg-[var(--c-surface-2)] hover:bg-[var(--c-surface-3)] text-[color:var(--c-text)] shadow-neo-sm neo-btn inline-flex items-center gap-1.5 group"
          >
            <span>VER TODOS LOS PROYECTOS</span>
            <ArrowRight className="w-3.5 h-3.5 text-[color:var(--c-accent-text)] group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* Tarjeta del Proyecto Activo */}
        <div className="border-[3px] border-[color:var(--c-border-strong)] p-4 sm:p-5 bg-[var(--c-surface-2)] shadow-neo overflow-hidden transition-colors duration-200">
          <div key={currentProject.id} className="animate-slide-swap">
            {/* Carrusel de imágenes o ilustración del proyecto */}
            <div className="border-2 border-[color:var(--c-border)] p-2 bg-[var(--c-surface-3)] mb-4">
              <ProjectImageCarousel
                images={currentProject.images}
                singleImage={currentProject.image}
                title={currentProject.title}
                fallbackIllustration={getIllustration(currentProject.id)}
                containerClassName="w-full aspect-[16/10]"
              />
            </div>

            {/* Información del Proyecto */}
            <h3 className="font-black text-xl sm:text-2xl uppercase tracking-tight text-[color:var(--c-text)] mb-2">
              {currentProject.title}
            </h3>

            <p className="font-mono text-xs sm:text-sm text-[color:var(--c-muted)] leading-relaxed mb-4">
              {currentProject.description}
            </p>

            {/* Etiquetas de Tecnologías */}
            <div className="flex flex-wrap gap-2 mb-5">
              {currentProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-[color:var(--c-border-strong)] px-2.5 py-1 text-xs font-mono font-bold bg-[var(--c-surface)] text-[color:var(--c-text)] shadow-neo-sm hover:border-[color:var(--c-accent)] hover:text-[color:var(--c-accent-text)] transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Botón Ver Detalles */}
            <button
              onClick={() => onSelectProject(currentProject)}
              className="border-2 border-stone-950 px-4 py-2 text-xs font-mono font-bold uppercase bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] shadow-neo neo-btn inline-flex items-center gap-2 group"
            >
              <span>VER DETALLES</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </Reveal>

      {/* Indicadores de paginación de carrusel: ○ ● ○ */}
      <div className="flex justify-center items-center gap-2.5 mt-6">
        {projects.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Ir al proyecto ${idx + 1}`}
            className={`h-3 rounded-full border-2 transition-all duration-300 ${
              idx === currentIndex
                ? 'bg-[var(--c-accent)] border-[color:var(--c-accent-text)] w-6'
                : 'bg-transparent border-[color:var(--c-border-strong)] hover:bg-[var(--c-surface-3)] w-3'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
