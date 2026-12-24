import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface ProjectImageCarouselProps {
  images?: string[];
  singleImage?: string;
  title: string;
  fallbackIllustration?: React.ReactNode;
  containerClassName?: string;
}

export const ProjectImageCarousel: React.FC<ProjectImageCarouselProps> = ({
  images,
  singleImage,
  title,
  fallbackIllustration,
  containerClassName = "w-full h-48 sm:h-56 md:h-64",
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Normalizamos las imágenes recibidas
  const imageList = images && images.length > 0
    ? images
    : singleImage
      ? [singleImage]
      : [];

  // Si cambia el proyecto o la lista, reiniciamos el índice a 0
  useEffect(() => {
    setActiveIdx(0);
    setIsZoomed(false);
  }, [images, singleImage, title]);

  // Navegación y cierre por teclado cuando la imagen está ampliada
  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomed(false);
      else if (e.key === 'ArrowLeft' && imageList.length > 1) {
        setActiveIdx((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && imageList.length > 1) {
        setActiveIdx((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomed, imageList.length]);

  // Si no hay imágenes, mostramos la ilustración por defecto
  if (imageList.length === 0) {
    return <>{fallbackIllustration}</>;
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className={`relative bg-[var(--c-canvas)] border-2 border-[color:var(--c-border-strong)] overflow-hidden select-none group flex items-center justify-center ${containerClassName}`}>
        {/* Imagen Actual completa sin recorte (clic para ampliar) */}
        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          aria-label={`Ampliar imagen ${activeIdx + 1} de ${title}`}
          className="w-full h-full flex items-center justify-center cursor-zoom-in focus:outline-none"
        >
          <img
            key={imageList[activeIdx]}
            src={imageList[activeIdx]}
            alt={`${title} - Captura ${activeIdx + 1}`}
            className="w-full h-full object-contain animate-slide-swap transition-transform duration-500 ease-out"
            loading="lazy"
          />
        </button>

        {/* Indicador sutil de zoom */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[var(--c-surface)] text-[color:var(--c-text)] border border-[color:var(--c-border-strong)] p-1.5 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <Maximize2 className="w-3.5 h-3.5 text-[color:var(--c-accent-text)]" />
        </div>

        {/* Controles del Carrusel (solo si hay más de 1 imagen) */}
        {imageList.length > 1 && (
          <>
            {/* Flecha Izquierda */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Imagen anterior"
              className="absolute left-2 inset-y-0 my-auto w-9 h-9 bg-[var(--c-surface)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center font-bold z-20"
            >
              <ChevronLeft className="w-4 h-4 stroke-[3]" />
            </button>

            {/* Flecha Derecha */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Imagen siguiente"
              className="absolute right-2 inset-y-0 my-auto w-9 h-9 bg-[var(--c-surface)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center font-bold z-20"
            >
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>

            {/* Contador de imágenes (ej: 1 / 3) estilo retro */}
            <div className="absolute top-2.5 right-2.5 z-10 bg-[var(--c-surface)] text-[color:var(--c-text)] font-mono text-[10px] sm:text-xs font-bold px-2 py-0.5 border border-[color:var(--c-border-strong)] shadow-neo-sm">
              {activeIdx + 1} / {imageList.length}
            </div>

            {/* Puntos de navegación en la parte inferior */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-[var(--c-surface)] px-2 py-1 border-2 border-[color:var(--c-border-strong)] shadow-neo-sm">
              {imageList.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                  aria-label={`Ver imagen ${idx + 1}`}
                  className={`h-2.5 rounded-full border transition-all duration-300 ${
                    idx === activeIdx
                      ? 'bg-[var(--c-accent)] border-[color:var(--c-accent-text)] w-4'
                      : 'bg-[var(--c-surface-3)] border-[color:var(--c-border-strong)] hover:bg-[var(--c-text)] w-2.5'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Lightbox fullscreen via Portal para evitar clipping por transform/overflow del padre */}
      {isZoomed && createPortal(
        <div
          onClick={() => setIsZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${title}`}
          className="fixed inset-0 z-[60] bg-stone-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-backdrop-in cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[94vw] max-h-[92vh] flex flex-col items-center cursor-default animate-modal-in"
          >
            {/* Barra superior */}
            <div className="w-full flex items-center justify-between gap-4 mb-3">
              <div className="font-mono text-xs sm:text-sm font-bold uppercase text-stone-100 flex items-center gap-2">
                <span>{title}</span>
                {imageList.length > 1 && (
                  <span className="text-emerald-400">
                    ({activeIdx + 1} / {imageList.length})
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Cerrar vista ampliada"
                className="w-9 h-9 bg-stone-900 text-stone-100 hover:bg-emerald-400 hover:text-stone-950 border-2 border-stone-600 hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Imagen ampliada */}
            <div className="relative bg-stone-950 border-[3px] border-stone-600 shadow-neo-xl flex items-center justify-center">
              <img
                key={imageList[activeIdx]}
                src={imageList[activeIdx]}
                alt={`${title} - Captura ampliada ${activeIdx + 1}`}
                className="max-w-[90vw] max-h-[80vh] object-contain animate-slide-swap"
              />

              {imageList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Imagen anterior"
                    className="absolute left-3 inset-y-0 my-auto w-11 h-11 bg-stone-900/95 text-stone-100 hover:bg-emerald-400 hover:text-stone-950 border-2 border-stone-600 hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center z-20"
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[3]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Imagen siguiente"
                    className="absolute right-3 inset-y-0 my-auto w-11 h-11 bg-stone-900/95 text-stone-100 hover:bg-emerald-400 hover:text-stone-950 border-2 border-stone-600 hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center z-20"
                  >
                    <ChevronRight className="w-5 h-5 stroke-[3]" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
