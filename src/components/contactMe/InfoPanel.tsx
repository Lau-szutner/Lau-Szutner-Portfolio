import Container from './Container';

const InfoPanel: React.FC = () => {
  return (
    <div className="w-full flex flex-col">
      <h3 className="text-2xl font-bold mb-4 text-left text-white">Contact Info</h3>
      <Container>
        <div className="flex flex-col gap-8 w-full">
          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-neutral-900 text-[var(--tint)] shrink-0 border border-neutral-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-gray-400">Email</h4>
                <a
                  href="mailto:lautaroszutner@gmail.com"
                  className="text-sm sm:text-base text-white hover:text-[var(--tint)] break-all transition"
                >
                  lautaroszutner@gmail.com
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-neutral-900 text-[var(--tint)] shrink-0 border border-neutral-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-gray-400">LinkedIn</h4>
                <a
                  href="https://ar.linkedin.com/in/lautaro-fernandez-szutner-203639277"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base text-white hover:text-[var(--tint)] truncate block transition"
                >
                  lautaro-fernandez-szutner
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-neutral-900 text-[var(--tint)] shrink-0 border border-neutral-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-gray-400">GitHub</h4>
                <a
                  href="https://github.com/Lau-szutner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base text-white hover:text-[var(--tint)] truncate block transition"
                >
                  github.com/Lau-szutner
                </a>
              </div>
            </div>
          </div>

          {/* Let's Connect */}
          <div className="p-4 sm:p-5 rounded-lg bg-neutral-900/60 border border-neutral-700/60 flex flex-col gap-3">
            <h4 className="text-lg font-bold text-left text-white">Let's Connect</h4>
            <p className="text-gray-300 text-sm leading-relaxed text-left">
              Interested in collaborating or have a project in mind? I'm always
              open to discussing new opportunities and ideas.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="https://ar.linkedin.com/in/lautaro-fernandez-szutner-203639277"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-neutral-800 text-gray-300 hover:text-[var(--tint)] hover:bg-neutral-700 transition"
                aria-label="LinkedIn profile"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="https://github.com/Lau-szutner"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-neutral-800 text-gray-300 hover:text-[var(--tint)] hover:bg-neutral-700 transition"
                aria-label="GitHub profile"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
              <a
                href="mailto:lautaroszutner@gmail.com"
                className="p-2.5 rounded-lg bg-neutral-800 text-gray-300 hover:text-[var(--tint)] hover:bg-neutral-700 transition"
                aria-label="Send email"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default InfoPanel;
