interface Props {
  titleBold: string;
  body: string;
  width?: string;
  icon: React.ReactNode; 
}

const AboutMeCard: React.FC<Props> = ({ titleBold, body, width = 'w-full', icon }) => {
  return (
    <div className={`${width} h-full relative group`}>
      {/* Glow de fondo */}
      <div className="absolute inset-0 rounded-lg bg-[var(--tint)] opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

      <div
        className={`relative z-10 bg-neutral-800 text-white p-5 sm:p-6 rounded-lg border-2 border-neutral-700 hover:border-[var(--tint)] transition-all duration-300 h-full flex flex-col justify-center`}
      >
        <div className="flex items-start sm:items-center gap-4">
          <div className="shrink-0 text-[var(--tint)]">
            {icon}
          </div>
          <div className="flex-1">
            {titleBold && <span className="block font-bold text-lg sm:text-xl text-white mb-1">{titleBold}</span>}
            <p className="font-light text-sm sm:text-base text-gray-300 leading-relaxed">{body}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMeCard;
