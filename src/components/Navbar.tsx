import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, Monitor, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

type ThemeMode = 'system' | 'light' | 'dark';

const THEME_STORAGE_KEY = 'portfolio-theme';

const getInitialTheme = (): ThemeMode => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch {
    // Ignorar errores de almacenamiento restringido
  }
  return 'system';
};

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const resolved = theme === 'system' ? (mql.matches ? 'dark' : 'light') : theme;
      document.documentElement.dataset.theme = resolved;
    };

    apply();
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignorar errores de almacenamiento restringido
    }

    if (theme === 'system') {
      mql.addEventListener('change', apply);
      return () => mql.removeEventListener('change', apply);
    }
  }, [theme]);

  const navLinks = [
    { label: 'SOBRE MÍ', href: '#sobre-mi' },
    { label: 'HABILIDADES', href: '#habilidades' },
    { label: 'PROYECTOS', href: '#proyectos' },
    { label: 'EXPERIENCIA', href: '#experiencia' },
    { label: 'CERTIFICACIONES', href: '#certificaciones' },
  ];

  const themeOptions: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'system', label: 'Sistema', icon: <Monitor className="w-3.5 h-3.5" /> },
    { mode: 'light', label: 'Claro', icon: <Sun className="w-3.5 h-3.5" /> },
    { mode: 'dark', label: 'Oscuro', icon: <Moon className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[var(--c-surface)] border-b-2 border-[color:var(--c-border)] transition-colors duration-200">
      <div className="flex items-stretch justify-between h-14 md:h-16">
        {/* Brand Logo / Botón izquierdo estilo terminal */}
        <a 
          href="#"
          className="bg-[var(--c-surface-2)] border-r-2 border-[color:var(--c-border)] px-4 md:px-6 flex items-center gap-2 font-mono font-bold text-sm md:text-base tracking-wider text-[color:var(--c-text)] hover:bg-[var(--c-surface-3)] transition-colors group"
        >
          <span className="text-[color:var(--c-accent-text)]">&lt;/&gt;</span>
          <span>{portfolioData.brand}</span>
        </a>

        {/* Links de navegación para desktop */}
        <nav className="hidden md:flex items-center justify-center flex-1 space-x-4 lg:space-x-6 px-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link-underline font-mono text-xs lg:text-sm font-bold tracking-wider text-[color:var(--c-text)] hover:text-[color:var(--c-accent-text)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controles derechos: Toggle de tema + CONTÁCTAME + Menú móvil */}
        <div className="flex items-stretch">
          {/* Selector de tema (Sistema / Claro / Oscuro) */}
          <div
            role="group"
            aria-label="Seleccionar tema"
            className="hidden sm:flex items-center border-l-2 border-[color:var(--c-border)] px-2 gap-1 bg-[var(--c-surface-2)]"
          >
            {themeOptions.map((opt) => {
              const active = theme === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  onClick={() => setTheme(opt.mode)}
                  aria-label={`Tema ${opt.label}`}
                  aria-pressed={active}
                  title={`Tema: ${opt.label}`}
                  className={`p-1.5 border-2 transition-colors ${
                    active
                      ? 'bg-[var(--c-accent)] text-[color:var(--c-accent-fg)] border-stone-950'
                      : 'bg-transparent text-[color:var(--c-muted)] border-transparent hover:text-[color:var(--c-text)] hover:bg-[var(--c-surface-3)]'
                  }`}
                >
                  {opt.icon}
                </button>
              );
            })}
          </div>

          <button
            onClick={onOpenContact}
            className="bg-[var(--c-accent)] hover:bg-[var(--c-accent-hover)] text-[color:var(--c-accent-fg)] border-l-2 border-[color:var(--c-border)] px-4 md:px-6 flex items-center gap-2 font-mono font-bold text-xs md:text-sm tracking-wider uppercase transition-colors group"
          >
            <span>CONTÁCTAME</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          {/* Botón de menú móvil */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden border-l-2 border-[color:var(--c-border)] px-3.5 bg-[var(--c-surface-2)] text-[color:var(--c-text)] hover:bg-[var(--c-surface-3)] flex items-center justify-center transition-colors"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable para móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-[color:var(--c-border)] bg-[var(--c-surface-2)] p-4 space-y-3 animate-pop-in">
          {/* Selector de tema en móvil */}
          <div role="group" aria-label="Seleccionar tema" className="grid grid-cols-3 gap-2 sm:hidden">
            {themeOptions.map((opt) => {
              const active = theme === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  onClick={() => setTheme(opt.mode)}
                  aria-pressed={active}
                  className={`flex items-center justify-center gap-1.5 py-2 font-mono text-xs font-bold uppercase border-2 transition-colors ${
                    active
                      ? 'bg-[var(--c-accent)] text-[color:var(--c-accent-fg)] border-stone-950'
                      : 'bg-[var(--c-surface)] text-[color:var(--c-text)] border-[color:var(--c-border-strong)] hover:border-[color:var(--c-accent)]'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-mono text-sm font-bold p-2.5 border-2 border-[color:var(--c-border-strong)] bg-[var(--c-surface)] text-[color:var(--c-text)] shadow-neo-sm hover:border-[color:var(--c-accent)] hover:text-[color:var(--c-accent-text)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
