import React from 'react';
import { clientLogos } from '../data/clients';

const LogosSection: React.FC = () => {
  const twelveLogos = [...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section className="py-24 bg-white text-center border-t border-gray-100 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 animate-fade-up mb-20">
        <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 block">Logros</span>
        <h2 className="text-3xl md:text-5xl font-heading font-normal text-greta-dark tracking-tight leading-snug">
          Soluciones innovadoras que <br />redefinen el potencial tecnológico
        </h2>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-24 md:w-48 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-24 md:w-48 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
            {twelveLogos.map((logo, i) => (
              <div key={`set1-${i}`} className="flex-shrink-0">
                <img
                  className="flex items-center gap-2 w-48 justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 group"
                  src={logo.image}
                  alt={logo.name}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
            {twelveLogos.map((logo, i) => (
              <div key={`set2-${i}`} className="flex-shrink-0">
                <img
                  className="flex items-center gap-2 w-48 justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 group"
                  src={logo.image}
                  alt={logo.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogosSection;
