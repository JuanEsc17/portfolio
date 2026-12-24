import React from 'react';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { ProjectImageCarousel } from '../ProjectImageCarousel';
import { GithubIcon } from '../SocialIcons';
import { Project } from '../../types/portfolio';
import { sanitizeUrl } from '../../utils/security';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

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
            <span className="font-mono font-bold text-sm uppercase tracking-wider text-[color:var(--c-text)] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[color:var(--c-accent-text)]" />
              PROYECTO: {project.title}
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
          {((project.images && project.images.length > 0) || project.image) && (
            <ProjectImageCarousel
              images={project.images}
              singleImage={project.image}
              title={project.title}
              containerClassName="w-full aspect-[16/10] shadow-neo-sm"
            />
          )}

          <div className="bg-[var(--c-surface-2)] border-2 border-[color:var(--c-border-strong)] p-4">
            <h3 className="font-extrabold text-2xl uppercase tracking-tight text-[color:var(--c-text)] mb-2">
              {project.title}
            </h3>
            <p className="font-mono text-sm text-[color:var(--c-muted)] leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider mb-2 text-[color:var(--c-text)]">
              Tecnologías y Herramientas:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag}
                  className="border-2 border-[color:var(--c-accent-text)] px-3 py-1 text-xs font-mono font-bold bg-[var(--c-accent-soft)] text-[color:var(--c-accent-text)] shadow-neo-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-[color:var(--c-border)] pt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={sanitizeUrl(project.liveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 font-mono text-xs font-bold uppercase border-2 border-stone-950 bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] shadow-neo neo-btn inline-flex items-center gap-2"
                >
                  <span>Link a la página</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={sanitizeUrl(project.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 font-mono text-xs font-bold uppercase border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] bg-[var(--c-surface-2)] hover:bg-[var(--c-surface-3)] text-[color:var(--c-text)] shadow-neo neo-btn inline-flex items-center gap-2"
                >
                  <span>Ver Repositorio</span>
                  <GithubIcon className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 font-mono text-xs font-bold uppercase border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] bg-[var(--c-surface-2)] hover:bg-[var(--c-surface-3)] text-[color:var(--c-text)] shadow-neo neo-btn"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
