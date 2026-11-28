import ProjectCard from './ProjectsCard';
import { useState } from 'react';
import { projects } from '@/components/data/data';

const INITIAL_CURRENT_PROJECT = 0;

const Projects = () => {
  const [currentProject, setCurrentProject] = useState(INITIAL_CURRENT_PROJECT);

  const prev = () =>
    setCurrentProject((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  const next = () =>
    setCurrentProject((prev) => (prev === projects.length - 1 ? 0 : prev + 1));

  return (
    <section
      className="w-full flex flex-col items-center gap-8 py-20 sm:py-24 px-4 sm:px-6 md:px-8"
      id="Projects"
    >
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center w-full">Projects</h2>

      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-4">
        {/* Project display card */}
        <div className="w-full order-1 md:order-2 flex justify-center">
          <div
            key={currentProject}
            className="w-full flex justify-center animate-fade-slide"
          >
            <ProjectCard {...projects[currentProject]} />
          </div>
        </div>

        {/* Previous button (desktop left, mobile bottom controls) */}
        <button
          onClick={prev}
          className="hidden md:flex order-1 bg-neutral-800 border border-neutral-700 hover:border-[var(--tint)] hover:bg-neutral-700 rounded-full w-12 h-12 shrink-0 items-center justify-center text-white transition-all cursor-pointer shadow-lg"
          aria-label="Proyecto anterior"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.0303 3.96967C11.3232 4.26256 11.3232 4.73744 11.0303 5.03033L4.81066 11.25H21C21.4142 11.25 21.75 11.5858 21.75 12C21.75 12.4142 21.4142 12.75 21 12.75H4.81066L11.0303 18.9697C11.3232 19.2626 11.3232 19.7374 11.0303 20.0303C10.7374 20.3232 10.2626 20.3232 9.96967 20.0303L2.46967 12.5303C2.17678 12.2374 2.17678 11.7626 2.46967 11.4697L9.96967 3.96967C10.2626 3.67678 10.7374 3.67678 11.0303 3.96967Z"
              fill="currentColor"
            />
          </svg>
        </button>

        {/* Next button (desktop right, mobile bottom controls) */}
        <button
          onClick={next}
          className="hidden md:flex order-3 bg-neutral-800 border border-neutral-700 hover:border-[var(--tint)] hover:bg-neutral-700 rounded-full w-12 h-12 shrink-0 items-center justify-center text-white transition-all cursor-pointer shadow-lg"
          aria-label="Siguiente proyecto"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.9697 3.96967C13.2626 3.67678 13.7374 3.67678 14.0303 3.96967L21.5303 11.4697C21.671 11.6103 21.75 11.8011 21.75 12C21.75 12.1989 21.671 12.3897 21.5303 12.5303L14.0303 20.0303C13.7374 20.3232 13.2626 20.3232 12.9697 20.0303C12.6768 19.7374 12.6768 19.2626 12.9697 18.9697L19.1893 12.75H3C2.58579 12.75 2.25 12.4142 2.25 12C2.25 11.5858 2.58579 11.25 3 11.25H19.1893L12.9697 5.03033C12.6768 4.73744 12.6768 4.26256 12.9697 3.96967Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      {/* Mobile nav buttons */}
      <div className="flex md:hidden items-center justify-center gap-6 mt-2">
        <button
          onClick={prev}
          className="bg-neutral-800 border border-neutral-700 hover:border-[var(--tint)] rounded-full w-11 h-11 flex items-center justify-center text-white"
          aria-label="Proyecto anterior"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M11.0303 3.96967C11.3232 4.26256 11.3232 4.73744 11.0303 5.03033L4.81066 11.25H21C21.4142 11.25 21.75 11.5858 21.75 12C21.75 12.4142 21.4142 12.75 21 12.75H4.81066L11.0303 18.9697C11.3232 19.2626 11.3232 19.7374 11.0303 20.0303C10.7374 20.3232 10.2626 20.3232 9.96967 20.0303L2.46967 12.5303C2.17678 12.2374 2.17678 11.7626 2.46967 11.4697L9.96967 3.96967C10.2626 3.67678 10.7374 3.67678 11.0303 3.96967Z" fill="currentColor"/>
          </svg>
        </button>
        <span className="text-sm font-semibold text-gray-400">
          {currentProject + 1} / {projects.length}
        </span>
        <button
          onClick={next}
          className="bg-neutral-800 border border-neutral-700 hover:border-[var(--tint)] rounded-full w-11 h-11 flex items-center justify-center text-white"
          aria-label="Siguiente proyecto"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M12.9697 3.96967C13.2626 3.67678 13.7374 3.67678 14.0303 3.96967L21.5303 11.4697C21.671 11.6103 21.75 11.8011 21.75 12C21.75 12.1989 21.671 12.3897 21.5303 12.5303L14.0303 20.0303C13.7374 20.3232 13.2626 20.3232 12.9697 20.0303C12.6768 19.7374 12.6768 19.2626 12.9697 18.9697L19.1893 12.75H3C2.58579 12.75 2.25 12.4142 2.25 12C2.25 11.5858 2.58579 11.25 3 11.25H19.1893L12.9697 5.03033C12.6768 4.73744 12.6768 4.26256 12.9697 3.96967Z" fill="currentColor"/>
          </svg>
        </button>
      </div>

      {/* Pagination dots */}
      <div className="flex flex-wrap justify-center gap-2 max-w-xs mt-2">
        {projects.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentProject(idx)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              currentProject === idx
                ? 'bg-[var(--tint)] scale-125'
                : 'bg-neutral-600 hover:bg-neutral-500'
            }`}
            aria-label={`Ir al proyecto ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
