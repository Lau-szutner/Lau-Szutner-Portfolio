import icons from '../../assets/icons';
import { ProjectProps } from '@/components/data/data';

const ProjectCard: React.FC<ProjectProps> = ({
  skills,
  title,
  body,
  image,
  githubUrl,
  webUrl,
}) => {
  return (
    <div className="relative group w-full max-w-4xl mx-auto">
      {/* Glow de fondo */}
      <div className="absolute inset-0 rounded-xl bg-[var(--tint)] opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-300 z-0 pointer-events-none"></div>

      <div
        className="relative z-10 p-5 sm:p-7 md:p-8 rounded-xl border-2 hover:border-[var(--tint)] grid gap-6 md:gap-8 md:grid-cols-2 transition-all duration-300"
        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
      >
        <div
          className="flex items-center justify-center rounded-lg p-2 overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface-2)' }}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-auto max-h-72 object-contain rounded-md"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-base)' }}>{title}</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{body}</p>
          </div>

          <div>
            <p className="font-semibold text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>Technologies used:</p>
            <ul className="flex flex-wrap gap-3 items-center">
              {skills.map((skill, index) => {
                const Icon = icons[skill.iconName];
                const iconClass =
                  skill.iconName === 'Bootstrap' ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-7 h-7 sm:w-8 sm:h-8';

                return (
                  <li
                    key={index}
                    className="flex items-center justify-center p-2 rounded-md transition"
                    style={{ backgroundColor: 'var(--bg-surface-2)' }}
                    title={skill.label}
                  >
                    {Icon ? (
                      <Icon className={iconClass} />
                    ) : (
                      <span className="text-xs">{skill.label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full pt-2">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center font-medium py-2.5 px-4 rounded-lg transition-transform duration-200 hover:scale-[1.02] active:scale-95 text-sm sm:text-base flex items-center justify-center hover:opacity-90"
              style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-base)' }}
            >
              GitHub
            </a>
            <a
              href={webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[var(--tint)] hover:opacity-90 text-neutral-950 text-center font-semibold py-2.5 px-4 rounded-lg transition-transform duration-200 hover:scale-[1.02] active:scale-95 text-sm sm:text-base flex items-center justify-center"
            >
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
