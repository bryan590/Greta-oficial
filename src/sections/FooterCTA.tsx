import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FooterCTA: React.FC = () => {
  return (
    <section className="py-32 px-6 text-center max-w-4xl mx-auto bg-white">
      <div className="animate-fade-up">
        <h2 className="text-4xl md:text-6xl font-heading font-normal text-greta-dark mb-8 tracking-tight">
          Hagamos que su próximo <br />paso cuente
        </h2>
        <p className="text-gray-500 mb-12 text-lg md:text-xl font-light max-w-2xl mx-auto">
          Donde sea que se encuentre su organización, podemos acompañarla a avanzar con claridad, seguridad y propósito.
        </p>
        <div className="flex justify-center scale-110">
          <button className="w-[217px] h-[36px] flex items-center bg-white border border-gray-200 rounded-full hover:shadow-md hover:border-greta-green/30 transition-all group pl-1 pr-4 justify-between">
            <span className="bg-[linear-gradient(45deg,#4CB9B9,#00FF75)] text-white rounded-full w-7 h-7 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </span>
            <span className="text-greta-dark text-[16px] font-medium group-hover:text-greta-green transition-colors">Empecemos ahora</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;
