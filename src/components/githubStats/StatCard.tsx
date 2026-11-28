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

      <div className="relative z-10 bg-neutral-800 text-white p-4 sm:p-5 rounded-lg border-2 border-neutral-700 hover:border-[var(--tint)] transition-all duration-300 flex flex-col items-center justify-center text-center">
        <div className="flex items-center justify-center mb-2 text-xl sm:text-2xl text-[var(--tint)]">
          {icon}
        </div>
        <p className="text-2xl sm:text-3xl font-bold tracking-tight">{value}</p>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">{label}</p>
      </div>
    </div>
  );
}
