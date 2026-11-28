'use client';

import { useEffect, useState } from 'react';
import GithubLogo from '../../assets/github/GithubLogo';
import Arrow from '../../assets/github/arrow';
import StatCard from './StatCard';

type GitHubStatsData = {
  repos: number;
  stars: number;
  forks: number;
  commits: string;
};

export default function GitHubStats() {
  const [stats, setStats] = useState<GitHubStatsData>({
    repos: 0,
    stars: 0,
    forks: 0,
    commits: '500+',
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const username = 'lau-szutner';
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) return;
        const userData = await userRes.json();

        const reposRes = await fetch(userData.repos_url);
        if (!reposRes.ok) return;
        const reposData = await reposRes.json();

        if (Array.isArray(reposData)) {
          const stars = reposData.reduce(
            (acc: number, repo: { stargazers_count?: number }) => acc + (repo.stargazers_count || 0),
            0,
          );
          const forks = reposData.reduce(
            (acc: number, repo: { forks_count?: number }) => acc + (repo.forks_count || 0),
            0,
          );

          setStats({
            repos: userData.public_repos || 0,
            stars,
            forks,
            commits: '500+',
          });
        }
      } catch (err) {
        console.error('Error fetching github stats:', err);
      }
    };

    fetchStats();
  }, []);

  return (
    <section
      className="w-full flex flex-col items-center gap-12 py-20 sm:py-24 px-4 sm:px-6 md:px-8"
      id="Github"
    >
      <div className="w-full max-w-6xl flex flex-col items-center gap-10">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3">GitHub Public Stats</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            A visualization of my coding activities and contributions on GitHub.
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full">
          <StatCard
            icon={<GithubLogo />}
            value={stats.repos}
            label="Repositories"
          />
          <StatCard
            icon={
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.4807 3.50102C11.6729 3.03905 12.3273 3.03905 12.5195 3.50102L14.6454 8.61248C14.7264 8.80724 14.9096 8.94031 15.1199 8.95716L20.6381 9.39956C21.1369 9.43954 21.3391 10.062 20.9591 10.3875L16.7548 13.9889C16.5946 14.1261 16.5246 14.3414 16.5736 14.5466L17.858 19.9315C17.9741 20.4182 17.4447 20.8028 17.0177 20.542L12.2933 17.6564C12.1133 17.5465 11.8869 17.5465 11.7069 17.6564L6.98251 20.542C6.55551 20.8028 6.02606 20.4182 6.14215 19.9315L7.42664 14.5466C7.47558 14.3414 7.40562 14.1261 7.24543 13.9889L3.04111 10.3875C2.66112 10.062 2.86335 9.43954 3.36209 9.39956L8.88034 8.95716C9.0906 8.94031 9.27375 8.80724 9.35476 8.61248L11.4807 3.50102Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            value={stats.stars}
            label="Stars"
          />
          <StatCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M12 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M7 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M17 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M7 8v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2v-2" />
                <path d="M12 12l0 4" />
              </svg>
            }
            value={stats.forks}
            label="Forks"
          />
          <StatCard
            icon={
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.75 2.25464C7.16421 2.25464 7.5 2.59043 7.5 3.00464V4.50464H16.5V3.00464C16.5 2.59043 16.8358 2.25464 17.25 2.25464C17.6642 2.25464 18 2.59043 18 3.00464V4.50464H18.75C20.4069 4.50464 21.75 5.84778 21.75 7.50464V18.7546C21.75 20.4115 20.4069 21.7546 18.75 21.7546H5.25C3.59315 21.7546 2.25 20.4115 2.25 18.7546V7.50464C2.25 5.84778 3.59315 4.50464 5.25 4.50464H6V3.00464C6 2.59043 6.33579 2.25464 6.75 2.25464ZM20.25 11.2546C20.25 10.4262 19.5784 9.75464 18.75 9.75464H5.25C4.42157 9.75464 3.75 10.4262 3.75 11.2546V18.7546C3.75 19.5831 4.42157 20.2546 5.25 20.2546H18.75C19.5784 20.2546 20.25 19.5831 20.25 18.7546V11.2546Z"
                  fill="currentColor"
                />
              </svg>
            }
            value={stats.commits}
            label="Commits"
          />
        </div>

        {/* Contribution Graph with horizontal scroll for mobile */}
        <div className="w-full relative group">
          <div className="absolute inset-0 rounded-lg bg-[var(--tint)] opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

          <div
            className="relative z-10 p-5 sm:p-7 rounded-lg border-2 hover:border-[var(--tint)] transition-all duration-300"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center mb-4">
              <span className="text-[var(--tint)] mr-2">
                <Arrow />
              </span>
              <h3 className="text-lg sm:text-xl font-semibold">Contribution Activity</h3>
            </div>

            <div className="w-full overflow-x-auto pb-2 scrollbar-thin">
              <div className="min-w-[650px] flex items-center justify-center">
                <img
                  src="https://ghchart.rshah.org/008005/lau-szutner"
                  alt="GitHub Contribution Graph"
                  className="w-full filter brightness-110"
                />
              </div>
            </div>

            <div className="flex justify-between px-2 mt-3 text-xs text-gray-400">
              <span>12 months ago</span>
              <span>6 months ago</span>
              <span>Now</span>
            </div>
          </div>
        </div>

        {/* GitHub Stats Badges */}
        <div className="w-full relative group">
          <div className="absolute inset-0 rounded-lg bg-[var(--tint)] opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

          <div
            className="relative z-10 p-5 sm:p-7 rounded-lg border-2 hover:border-[var(--tint)] transition-all duration-300"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 place-items-center w-full">
              <img
                src="https://github-readme-stats.vercel.app/api?username=lau-szutner&show_icons=true&hide_border=true&title_color=ffffff&icon_color=00ffea&text_color=ffffff&bg_color=00000000"
                alt="GitHub Stats"
                className="w-full max-w-md h-auto"
                loading="lazy"
              />
              <img
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=lau-szutner&layout=compact&hide_border=true&title_color=ffffff&icon_color=4ade80&text_color=ffffff&bg_color=00000000&exclude_repo=BookUp,Cripto-Merch,Razer-Bootsrap"
                alt="Top Languages"
                className="w-full max-w-md h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* View Profile Button */}
        <div className="relative group">
          <div className="absolute inset-0 rounded-lg bg-[var(--tint)] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

          <a
            href="https://github.com/lau-szutner"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 block px-6 py-3 rounded-lg border-2 hover:border-[var(--tint)] hover:text-[var(--tint)] font-semibold transition-all duration-300 text-center"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
          >
            🐱‍💻 View Full GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
