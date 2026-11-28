import Button from '@/components/Button.tsx';
import Tilt from 'react-parallax-tilt';
import { useState, useEffect } from 'react';
import { portfolioData } from '../data/data.ts';

const LARGE_SCREEN_WIDTH = 1024;
const SCALE_LARGE_SCREEN = 1.15;
const SCALE_SMALL_SCREEN = 1.05;

const { name, title, profileImage } = portfolioData.personalInfo;
const { github, linkedin, email } = portfolioData.personalInfo.socialLinks;

function Header() {
  const [scalePhoto, setScalePhoto] = useState(1);

  useEffect(() => {
    const handlePhotoResize = () => {
      if (window.innerWidth >= LARGE_SCREEN_WIDTH) {
        setScalePhoto(SCALE_LARGE_SCREEN);
      } else {
        setScalePhoto(SCALE_SMALL_SCREEN);
      }
    };

    handlePhotoResize();
    window.addEventListener('resize', handlePhotoResize);
    return () => window.removeEventListener('resize', handlePhotoResize);
  }, []);

  return (
    <header
      className="min-h-screen overflow-hidden py-24 sm:py-28 md:py-32 px-5 sm:px-8 grid place-items-center"
      id="Home"
    >
      <div className="grid md:grid-cols-2 place-items-center w-full max-w-6xl gap-10 lg:gap-16">
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 w-full">
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light">
            <p>
              <span className="text-[var(--tint)] font-semibold">Hey there! </span>
              I'm
            </p>
          </div>
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
              {name.split(' ').map((textPart, textPartId) => (
                <span key={textPartId} className="block">{textPart}</span>
              ))}
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 font-light mt-4">{title}</p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mt-4 w-full">
            <Button link={github}>Github</Button>
            <Button link={linkedin}>LinkedIn</Button>
            <Button link={email}>Email</Button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center w-full mt-6 md:mt-0">
          <Tilt tiltReverse={false} scale={scalePhoto} className="flex justify-center">
            <div className="line">
              <img
                src={profileImage}
                alt={`Foto de perfil de ${name}`}
                className="rounded-lg cursor-pointer block"
              />
            </div>
          </Tilt>
        </div>
      </div>
    </header>
  );
}

export default Header;
