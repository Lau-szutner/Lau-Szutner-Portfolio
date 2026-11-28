import React from 'react';
import icons from '@/assets/icons/index';
import { portfolioData } from '../data/data';

const Skills: React.FC = () => {
  const skills = portfolioData.skills;
  // const begginer = portfolioData.skillsBegginer;

  return (
    <section
      id="Skills"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 md:px-8 grid place-items-center"
    >
      <div className="flex flex-col items-center gap-12 sm:gap-16 w-full max-w-6xl">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center w-full">
          Skills
        </h2>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <ServicesContainer
            title={'Website Development'}
            body={
              'I build modern, responsive, and user-friendly websites using the latest technologies.'
            }
          />
          <ServicesContainer
            title={'UI/UX Design'}
            body={
              'I design intuitive and visually appealing user interfaces that enhance user experience.'
            }
          />
          <ServicesContainer
            title={'SEO Audits & Google Ads'}
            body={
              'I identify SEO opportunities and optimize Google Ads campaigns to boost traffic and conversions.'
            }
          />
        </div>

        {/* Core Skills Icons */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full">
          {skills.map((skill, index) => {
            const IconComponent = icons[skill as keyof typeof icons];

            return (
              <div key={index} className="relative group text-center">
                <div className="absolute inset-0 rounded-md bg-[var(--tint)] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

                <div
                  className="relative z-10 p-4 sm:p-5 rounded-md border-2 hover:border-[var(--tint)] flex justify-center items-center transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-base)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {IconComponent ? (
                    <IconComponent className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16" />
                  ) : (
                    <span className="text-xs sm:text-sm text-gray-400 capitalize">
                      {skill}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Other / Learning Skills */}
        {/* <div className="flex flex-col items-center gap-6 sm:gap-8 w-full mt-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-center w-full text-gray-200">
            Intermediate / In Progress
          </h3>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full">
            {begginer.map((skill, index) => {
              const IconComponent = icons[skill as keyof typeof icons];

              return (
                <div
                  key={index}
                  className="relative group text-center"
                >
                  <div className="absolute inset-0 rounded-md bg-[var(--tint)] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

                  <div className="relative z-10 p-4 sm:p-5 rounded-md border-2 hover:border-[var(--tint)] flex justify-center items-center transition-all duration-300"
                  style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-base)', borderColor: 'var(--border-subtle)' }}
                >
                    {IconComponent ? (
                      <IconComponent className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16" />
                    ) : (
                      <span className="text-xs sm:text-sm text-gray-400 capitalize">{skill}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div> */}
      </div>
    </section>
  );
};

type ServicesContainerProps = {
  title: string;
  body: string;
};

const ServicesContainer: React.FC<ServicesContainerProps> = ({
  title,
  body,
}) => {
  return (
    <div className="relative group w-full flex">
      <div className="absolute inset-0 rounded-md bg-[var(--tint)] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300 z-0 pointer-events-none"></div>

      <div
        className="relative z-10 p-6 rounded-md border-2 hover:border-[var(--tint)] transition-all duration-300 flex flex-col justify-center w-full"
        style={{
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-base)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <h3
          className="text-xl font-semibold mb-2"
          style={{ color: 'var(--text-base)' }}
        >
          {title}
        </h3>
        <p
          className="text-sm sm:text-base leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {body}
        </p>
      </div>
    </div>
  );
};

export default Skills;
