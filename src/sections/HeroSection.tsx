import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import HeroSectionImage from '../assets/images/hero-section.png';

const HeroSection: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-44 md:pb-32 px-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end mb-20 animate-fade-up">
          <div className="lg:col-span-7 flex flex-col gap-8 md:gap-10">
            <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-heading font-normal leading-[0.95] tracking-tight text-greta-dark">
              Somos un laboratorio <br />
              de ideas
            </h1>
            <div className="flex">
              <button className="w-[217px] h-[36px] flex items-center bg-white border border-gray-200 rounded-full hover:shadow-md hover:border-greta-green/30 transition-all group pl-1 pr-4 justify-between">
                <span className="bg-[linear-gradient(45deg,#4CB9B9,#00FF75)] text-white rounded-full w-7 h-7 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </span>
                <span className="text-greta-dark text-[16px] font-medium group-hover:text-greta-green transition-colors">Contáctanos Ahora</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg md:text-xl text-greta-text leading-relaxed font-normal">
              Cada reto se convierte en una oportunidad para avanzar. Trabajamos a tu lado, entendiendo tu ritmo, tu cultura y tus metas para construir soluciones que sumen valor a tu negocio.
            </p>
          </div>
        </div>

        <div className="hero-image w-full bg-[#111] rounded-[2rem] aspect-[4/3] md:aspect-[21/9] overflow-hidden shadow-2xl relative group">
          <img
            src={HeroSectionImage}
            alt="Greta Team Collaboration"
            className="w-full h-full object-cover grayscale opacity-90 group-hover:opacity-75 transition-all duration-700"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-white text-lg font-medium tracking-widest uppercase bg-black/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20 font-heading">Ver Cultura</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
