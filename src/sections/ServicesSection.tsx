import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Briefcase } from 'lucide-react';
import { serviceItems } from '../data/services';

const ServicesSection: React.FC = () => {
  const servicesContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (servicesContainerRef.current) {
      const slider = servicesContainerRef.current.querySelector('.services-slider');
      const items = gsap.utils.toArray('.service-item');

      if (slider && items.length > 0) {
        gsap.to(slider, {
          yPercent: -100 * (items.length - 1) / items.length,
          ease: "none",
          scrollTrigger: {
            trigger: servicesContainerRef.current,
            pin: true,
            scrub: 1,
            start: "center center",
            end: "+=2000",
            invalidateOnRefresh: true,
          }
        });
      }
    }
  }, { scope: servicesContainerRef });

  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-gray-50/50 relative">
      <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-up">
        <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 block">Servicios</span>
        <h2 className="text-4xl md:text-6xl font-heading font-normal text-greta-dark mb-6 leading-tight tracking-tight">
          Estrategias pensadas para <br />
          acompañar tu crecimiento
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Nuestro enfoque combina acompañamiento estratégico, talento especializado y productos propios diseñados para generar impacto real.
        </p>
      </div>

      <div ref={servicesContainerRef} className="max-w-[1280px] mx-auto h-[600px] overflow-hidden relative rounded-[2rem] shadow-sm py-[41px]">
        <div className="services-slider h-[300%]">
          {serviceItems.map((item, index) => (
            <div key={index} className="service-item h-1/3 w-full flex items-center justify-center px-6 md:px-16">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center w-full">
                <div className="order-2 md:order-1 text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-heading font-normal text-greta-dark mb-4 md:mb-6 tracking-tight">{item.title}</h3>
                  <p className="text-gray-600 mb-8 md:mb-10 text-base md:text-lg leading-relaxed font-light">
                    {item.description}
                  </p>
                  <button className="flex items-center gap-2 text-greta-dark font-medium hover:text-greta-green transition-colors group text-sm md:text-base tracking-wide mx-auto md:mx-0">
                    Descubre como trabajamos
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="order-1 md:order-2 flex justify-center relative">
                  <div className="absolute top-[-50%] bottom-[-50%] w-px bg-gray-200 left-1/2 -translate-x-1/2 z-0 hidden md:block"></div>
                  <div className="relative group cursor-pointer z-10 py-2 md:py-4">
                    <div className="w-40 h-40 md:w-64 md:h-64 rounded-full bg-gradient-to-b from-[#66DABB] to-[#4DB8A5] flex items-center justify-center relative shadow-xl shadow-teal-100 transition-transform duration-500 group-hover:scale-105">
                      <Briefcase className="text-white drop-shadow-md w-12 h-12 md:w-16 md:h-16" strokeWidth={1.5} />
                      <div className="absolute inset-2 rounded-full border border-white/20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
