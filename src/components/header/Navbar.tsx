'use client';
import { useState } from 'react';
import { navBarLinks } from '../data/data';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 bg-[#171717] z-50 border-b border-neutral-800">
      <div className="flex justify-between items-center px-5 md:px-10 py-3">
        {/* Brand / Logo */}
        <a href="#Home" className="text-xl font-bold tracking-tight text-white hover:text-[var(--tint)] transition-colors">
          <span className="text-[var(--tint)]">&lt;</span>LFS<span className="text-[var(--tint)]">/&gt;</span>
        </a>

        {/* Hamburger Toggle */}
        <button
          className="md:hidden text-white text-2xl focus:outline-none p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? '✕' : '☰'}
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex justify-end items-center gap-8 text-base font-medium text-white">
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
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#171717] text-white text-center font-medium overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 border-t border-neutral-800 shadow-xl' : 'max-h-0'
        }`}
      >
        {navBarLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="block py-3 px-4 border-b border-neutral-800/60 hover:text-[var(--tint)] hover:bg-neutral-800/50 transition-colors duration-200"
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
