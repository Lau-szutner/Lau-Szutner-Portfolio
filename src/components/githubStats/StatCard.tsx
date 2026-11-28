import { ReactNode } from 'react';

type StatCardProps = {
  icon: string | ReactNode;
  value: number | string;
  label: string;
};

export default function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="w-full relative group">
      <div className="absolute inset-0 rounded-lg bg-[var(--tint)] opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

      <div
        className="relative z-10 p-4 sm:p-5 rounded-lg border-2 hover:border-[var(--tint)] transition-all duration-300 flex flex-col items-center justify-center text-center"
        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center justify-center mb-2 text-xl sm:text-2xl text-[var(--tint)]">
          {icon}
        </div>
        <p className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-base)' }}>{value}</p>
        <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
      </div>
    </div>
  );
}
