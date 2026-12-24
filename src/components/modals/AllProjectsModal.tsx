import React from 'react';
import { X, ExternalLink, ArrowRight, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '../SocialIcons';
import { portfolioData } from '../../data/portfolioData';
import { Project } from '../../types/portfolio';
import { sanitizeUrl } from '../../utils/security';

interface AllProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const AllProjectsModal: React.FC<AllProjectsModalProps> = ({
  isOpen,
  onClose,
  onSelectProject,
}) => {
  if (!isOpen) return null;

  const githubLink = portfolioData.socials.find(s => s.platform === 'github')?.url || 'https://github.com';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4 animate-backdrop-in">
      <div 
        className="w-full max-w-4xl bg-[var(--c-surface)] text-[color:var(--c-text)] border-[3px] border-[color:var(--c-border-strong)] shadow-neo-xl relative max-h-[92vh] flex flex-col animate-modal-in"
        role="dialog"
        aria-modal="true"
      >
        {/* Header estilo ventana retro */}
        <div className="bg-[var(--c-surface-2)] border-b-[3px] border-[color:var(--c-border)] p-3.5 sm:p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="w-5 h-5 text-[color:var(--c-accent-text)]" />
            <span className="font-mono font-bold text-sm sm:text-base uppercase tracking-wider text-[color:var(--c-text)]">
              TODOS LOS PROYECTOS ({portfolioData.projects.length})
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

        {/* Contenido con listado / cuadrícula de todos los proyectos */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {portfolioData.projects.map((project) => {
              const coverImage = (project.images && project.images.length > 0) 
                ? project.images[0] 
                : project.image;

              return (
                <div 
                  key={project.id}
                  className="border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] bg-[var(--c-surface-2)] shadow-neo-sm p-4 sm:p-5 flex flex-col justify-between neo-card-interactive group"
                >
                  <div>
                    {/* Imagen de portada si existe */}
                    {coverImage && (
                      <div className="w-full h-36 border-2 border-[color:var(--c-border)] mb-3 overflow-hidden bg-[var(--c-canvas)]">
                        <img 
                          src={coverImage} 
                          alt={project.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    {/* Título */}
                    <h3 className="font-black text-lg uppercase tracking-tight text-[color:var(--c-text)] mb-1.5 flex items-center justify-between">
                      <span>{project.title}</span>
                    </h3>

                    {/* Descripción breve */}
                    <p className="font-mono text-xs text-[color:var(--c-muted)] leading-relaxed mb-3">
                      {project.description}
                    </p>

                    {/* Etiquetas */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="border border-[color:var(--c-border-strong)] px-2 py-0.5 text-[11px] font-mono font-bold bg-[var(--c-surface)] text-[color:var(--c-text)] shadow-[1px_1px_0px_#070706]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="pt-3 border-t-2 border-[color:var(--c-border)] flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProject(project);
                      }}
                      className="px-3 py-1.5 text-xs font-mono font-bold uppercase border-2 border-stone-950 bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] shadow-neo-sm neo-btn inline-flex items-center gap-1.5"
                    >
                      <span>Ver Detalles</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={sanitizeUrl(project.githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Ver código en GitHub"
                          className="w-8 h-8 bg-[var(--c-surface)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={sanitizeUrl(project.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Ver demo en vivo"
                          className="w-8 h-8 bg-[var(--c-surface)] text-[color:var(--c-text)] hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] border-2 border-[color:var(--c-border-strong)] hover:border-stone-950 shadow-neo-sm neo-btn flex items-center justify-center"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Banner inferior para explorar más en GitHub */}
          <div className="bg-[var(--c-surface-2)] text-[color:var(--c-text)] border-2 border-[color:var(--c-border-strong)] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-neo">
            <div>
              <p className="font-bold text-sm uppercase">¿Quieres ver más proyectos y código?</p>
              <p className="font-mono text-xs text-[color:var(--c-muted)]">Visita mi perfil de GitHub con todos mis repositorios.</p>
            </div>
            <a
              href={sanitizeUrl(`${githubLink}?tab=repositories`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] font-mono font-bold text-xs uppercase px-4 py-2 border-2 border-stone-950 shadow-neo-sm neo-btn inline-flex items-center gap-2 shrink-0"
            >
              <span>Ver en GitHub</span>
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
