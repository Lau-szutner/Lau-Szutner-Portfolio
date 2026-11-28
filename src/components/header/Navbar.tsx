'use client';
import { useState } from 'react';
import { navBarLinks } from '../data/data';
import { useThemeContext } from '@/context/ThemeContext';

/* ---- Icons ---- */
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggle } = useThemeContext();
  const isLight = theme === 'light';

  return (
    <nav className="navbar w-full fixed top-0 left-0 bg-[#171717] z-50 border-b border-neutral-800" style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border-base)' }}>
      <div className="flex justify-between items-center px-5 md:px-10 py-3">
        {/* Brand / Logo */}
        <a href="#Home" className="text-xl font-bold tracking-tight hover:text-[var(--tint)] transition-colors" style={{ color: 'var(--text-base)' }}>
          <span className="text-[var(--tint)]">&lt;</span>LFS<span className="text-[var(--tint)]">/&gt;</span>
        </a>

        {/* Desktop: Nav links + Theme toggle */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex justify-end items-center gap-8 text-base font-medium" style={{ color: 'var(--text-base)' }}>
            {navBarLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="py-1 border-b-2 border-b-transparent hover:border-b-[var(--tint)] hover:text-[var(--tint)] transition-all duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Theme toggle button */}
          <button
            onClick={toggle}
            className="theme-toggle"
            aria-label={isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            title={isLight ? 'Modo oscuro' : 'Modo claro'}
          >
            {isLight ? <MoonIcon /> : <SunIcon />}
            <span className="hidden lg:inline">{isLight ? 'Dark' : 'Light'}</span>
          </button>
        </div>

        {/* Mobile: Hamburger + Theme toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggle}
            className="theme-toggle"
            aria-label={isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            title={isLight ? 'Modo oscuro' : 'Modo claro'}
          >
            {isLight ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            className="text-2xl focus:outline-none p-1"
            style={{ color: 'var(--text-base)' }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`navbar-mobile md:hidden text-center font-medium overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 border-t shadow-xl' : 'max-h-0'
        }`}
        style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border-base)' }}
      >
        {navBarLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="block py-3 px-4 hover:text-[var(--tint)] transition-colors duration-200"
            style={{ color: 'var(--text-base)', borderBottom: `1px solid var(--border-subtle)` }}
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;

