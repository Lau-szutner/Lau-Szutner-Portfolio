import React from 'react';
import HomeIcon from '../../assets/About/HomeIcon';
import Education from '../../assets/About/Education';
import Rocket from '../../assets/About/Rocket';
import Jobs from '../../assets/About/Jobs';
import AboutMeCard from './AboutMeCard';
import Experience from './Experience';
import ExperienceList from './ExperienceList';

import jobsList from './jobsList';

const AboutMe: React.FC = () => {
  return (
    <section className="flex flex-col items-center gap-10 w-full py-20 sm:py-24 px-4 sm:px-6 md:px-8" id="About">
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center w-full">About me</h2>
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        <div className="flex flex-col gap-6 w-full">
          <AboutMeCard
            titleBold=""
            body="Hi! I’m Lautaro Fernández Szutner, a Full Stack Web Developer based in Buenos Aires. I love turning ideas into clean, functional, and user-friendly web applications."
            width="w-full"
            icon={<Rocket />}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <AboutMeCard
              titleBold="Location:"
              body="Buenos Aires"
              width="w-full"
              icon={<HomeIcon />}
            />

            <AboutMeCard
              titleBold="Education:"
              body="Davinci institute BA"
              width="w-full"
              icon={<Education />}
            />
          </div>
        </div>

        <div className="w-full">
          <ExperienceList icon={<Jobs />}>
            {jobsList.map((job, index) => (
              <Experience
                key={index}
                title={job.title}
                dates={job.dates}
                description={job.description}
              />
            ))}
          </ExperienceList>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
