import React from 'react';

interface Props {
  icon: React.ReactNode;
  children: React.ReactNode;
}

const ExperienceList: React.FC<Props> = ({ icon, children }) => {
  return (
    <div className="w-full relative group">
      {/* Glow de fondo */}
      <div className="absolute inset-0 rounded-lg bg-[var(--tint)] opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

      <div
        className="relative z-10 p-5 sm:p-7 rounded-lg border-2 hover:border-[var(--tint)] transition-all duration-300 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="shrink-0 text-[var(--tint)]">{icon}</div>
        <div className="flex flex-col gap-6 w-full">{children}</div>
      </div>
    </div>
  );
};

export default ExperienceList;
