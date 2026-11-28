import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  link: string;
}

const Button: React.FC<ButtonProps> = ({ children, link }) => {
  return (
    <div className="relative inline-flex items-center justify-center group">
      {/* Glow de fondo que aparece al hacer hover */}
      <div className="absolute inset-0 rounded-md bg-[var(--tint)] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300 z-0"></div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 block px-5 py-3 rounded-md border-2 hover:border-[var(--tint)] hover:text-[var(--tint)] transition-all duration-300 font-medium text-sm sm:text-base text-center"
        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
      >
        {children}
      </a>
    </div>
  );
};

export default Button;
