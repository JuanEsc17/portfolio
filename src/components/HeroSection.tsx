import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import { sanitizeUrl } from '../utils/security';

interface HeroSectionProps {
  onOpenResume?: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'github': return <GithubIcon className="w-4 h-4" />;
      case 'linkedin': return <LinkedinIcon className="w-4 h-4" />;
      case 'twitter': return <TwitterIcon className="w-4 h-4" />;
      case 'email': return <MailIcon className="w-4 h-4" />;
      default: return <MailIcon className="w-4 h-4" />;
    }
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[color:var(--c-border)] bg-[var(--c-surface)] transition-colors duration-200">
      {/* Columna Izquierda: Información Principal y Call-to-Actions */}
      <div className="lg:col-span-7 bg-grid-pattern p-6 sm:p-8 md:p-12 lg:p-14 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-[color:var(--c-border)]">
        <div>
          {/* Badge Saludo */}
          <div className="inline-block mb-6 animate-hero-in" style={{ animationDelay: '0ms' }}>
            <span className="bg-[var(--c-surface-2)] text-[color:var(--c-accent-text)] text-xs md:text-sm font-mono font-bold px-3.5 py-1.5 border-2 border-[color:var(--c-accent-text)] shadow-neo-sm uppercase inline-flex items-center gap-2">
              {portfolioData.greeting}
            </span>
          </div>

          {/* Título Principal Gigante */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] text-[color:var(--c-text)] mb-6 animate-hero-in"
            style={{ animationDelay: '90ms' }}
          >
            DESARROLLADOR <br />
            DE SOFTWARE
          </h1>

          {/* Subtítulo / Bio */}
          <p
            className="font-mono text-sm md:text-base text-[color:var(--c-muted)] max-w-lg leading-relaxed mb-8 animate-hero-in"
            style={{ animationDelay: '170ms' }}
          >
            {portfolioData.subtitle}
          </p>

          {/* Botones de Acción */}
          <div
            className="flex flex-wrap gap-4 mb-10 animate-hero-in"
            style={{ animationDelay: '250ms' }}
          >
            <a
              href="#proyectos"
              className="bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] font-mono font-bold text-xs md:text-sm px-6 py-3.5 border-2 border-stone-950 shadow-neo neo-btn uppercase inline-flex items-center gap-2 group"
            >
              <span>VER MI TRABAJO</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>

            <a
              href={portfolioData.resumeUrl || '/cv.pdf'}
              download="CV-Juan-Escudero.pdf"
              className="bg-[var(--c-surface-2)] hover:bg-[var(--c-surface-3)] text-[color:var(--c-text)] font-mono font-bold text-xs md:text-sm px-6 py-3.5 border-2 border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)] shadow-neo neo-btn uppercase inline-flex items-center gap-2 group"
            >
              <span>DESCARGAR CV</span>
              <ArrowDown className="w-4 h-4 stroke-[2.5] group-hover:translate-y-0.5 transition-transform duration-200" />
            </a>
          </div>
        </div>

        {/* Sección "CONECTA CONMIGO" / Redes Sociales */}
        <div className="pt-4 animate-hero-in" style={{ animationDelay: '330ms' }}>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[color:var(--c-muted)] mb-3">
            CONECTA CONMIGO
          </p>
          <div className="flex items-center gap-3">
            {portfolioData.socials.map((social) => (
              <a
                key={social.platform}
                href={social.platform === 'email' ? '#contacto' : sanitizeUrl(social.url)}
                onClick={social.platform === 'email' ? (e) => { e.preventDefault(); onOpenContact(); } : undefined}
                target={social.platform === 'email' ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 bg-[var(--c-surface-2)] text-[color:var(--c-text)] border-2 border-[color:var(--c-border-strong)] shadow-neo-sm neo-btn flex items-center justify-center hover:bg-[var(--c-accent)] hover:text-[color:var(--c-accent-fg)] hover:border-stone-950 group"
              >
                <span className="group-hover:scale-110 transition-transform duration-200">
                  {getSocialIcon(social.platform)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Columna Derecha: Tarjeta Fotográfica */}
      <div className="lg:col-span-5 bg-[var(--c-surface-2)] p-8 sm:p-12 md:p-14 flex items-center justify-center relative min-h-[460px] lg:min-h-full overflow-hidden transition-colors duration-200">
        <div
          className="relative w-full max-w-[320px] aspect-[4/5] flex items-center justify-center group animate-hero-in"
          style={{ animationDelay: '180ms' }}
        >
          {/* Capa de fondo decorativa esmeralda desfasada */}
          <div className="absolute top-2 right-2 w-[85%] h-[85%] bg-[var(--c-accent)] border-2 border-stone-950 translate-x-4 -translate-y-4 transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5"></div>

          {/* Tarjeta principal con la fotografía */}
          <div className="relative z-10 w-[85%] h-[85%] bg-[var(--c-surface)] border-2 border-[color:var(--c-border-strong)] shadow-neo overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-x-0.5 group-hover:translate-y-0.5">
            <img 
              src={portfolioData.avatarUrl} 
              alt="Foto de perfil del desarrollador"
              className="w-full h-full object-cover grayscale-[10%] contrast-105 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500 ease-out"
              loading="lazy"
            />
          </div>

          {/* Insignia de Disponibilidad estilo Neo-brutalist con punto pulsante y flotación sutil */}
          {portfolioData.statusBadge && (
            <div className="absolute -bottom-3 -right-2 sm:-right-4 z-20 bg-[var(--c-surface)] border-2 border-[color:var(--c-border-strong)] shadow-neo px-4 py-2.5 flex items-center gap-2.5 select-none animate-float-slow">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-stone-950"></span>
              </span>
              <span className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-[color:var(--c-text)]">
                {portfolioData.statusBadge.text}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
