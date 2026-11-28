import React from 'react';

interface Props {
  title: string;
  dates: string;
  description: string;
}

const Experience: React.FC<Props> = ({ title, dates, description }) => {
  return (
    <div className="flex flex-col gap-2 pb-5 last:pb-0" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h4 className="font-bold text-lg sm:text-xl" style={{ color: 'var(--text-base)' }}>{title}</h4>
        <span className="text-xs sm:text-sm text-[var(--tint)] font-mono">{dates}</span>
      </div>
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{description}</p>
    </div>
  );
};

export default Experience;
