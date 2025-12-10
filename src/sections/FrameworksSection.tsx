import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { frameworkItems } from '../data/frameworks';

const FrameworksSection: React.FC = () => {
  const frameworksRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (frameworksRef.current) {
      const cards = gsap.utils.toArray<HTMLElement>('.framework-card');
      if (cards.length > 0) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: frameworksRef.current,
            start: "center center",
            end: `+=${cards.length * 100}%`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          }
        });

        cards.forEach((card, i) => {
          if (i !== cards.length - 1) {
            tl.to(card, {
              yPercent: -150,
              opacity: 0,
              scale: 0.95,
              duration: 1,
              ease: "power2.inOut"
            });
          }
        });
      }
    }
  }, { scope: frameworksRef });

  return (
    <section id="frameworks" className="py-20 md:py-32 bg-white overflow-hidden relative z-30">
      <div className="max-w-[1400px] mx-auto px-6 bg-white">
        <div className="text-center mb-12 md:mb-16 animate-fade-up">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">Frameworks</span>
          <h2 className="text-3xl md:text-5xl font-heading font-normal text-greta-dark tracking-tight">Metodologías propias</h2>
        </div>

        <div ref={frameworksRef} className="max-w-[1200px] mx-auto h-[600px] relative overflow-hidden bg-white">
          {frameworkItems.map((item, index) => (
            <div
              key={index}
              className="framework-card absolute inset-0 w-full h-full bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 flex flex-col md:flex-row"
              style={{ zIndex: 30 - index }}
            >
              <div className="md:w-1/2 h-56 md:h-full relative overflow-hidden group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-white/10"></div>
              </div>

              <div className="md:w-1/2 p-6 md:p-16 flex flex-col justify-center bg-white relative h-full">
                <span className="absolute top-8 right-8 text-5xl md:text-8xl font-bold text-gray-50 -z-10 select-none font-heading">0{index + 1}</span>
                <h3 className="text-2xl md:text-4xl font-heading font-normal text-greta-dark mb-4 md:mb-6 tracking-tight leading-tight">{item.title}</h3>
                <p className="text-gray-500 mb-8 md:mb-10 text-base md:text-lg font-light leading-relaxed line-clamp-4 md:line-clamp-none">
                  {item.description}
                </p>
                <div>
                  <button className="w-[217px] h-[36px] flex items-center bg-white border border-gray-200 rounded-full hover:shadow-md hover:border-greta-green/30 transition-all group pl-1 pr-4 justify-between">
                    <span className="bg-[linear-gradient(45deg,#4CB9B9,#00FF75)] text-white rounded-full w-7 h-7 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                      <ArrowUpRight size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-greta-dark text-[16px] font-medium group-hover:text-greta-green transition-colors">Contáctanos Ahora</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrameworksSection;
