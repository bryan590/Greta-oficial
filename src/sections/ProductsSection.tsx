import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { products } from '../data/products';

const ProductsSection: React.FC = () => {
  const productsSectionRef = useRef<HTMLDivElement>(null);
  const productsSliderContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (productsSliderContainerRef.current) {
      const slider = productsSliderContainerRef.current.querySelector('.products-slider') as HTMLElement;

      if (slider) {
        gsap.to(slider, {
          y: () => -(slider.scrollHeight - (productsSliderContainerRef.current!.offsetHeight - 60)),
          ease: "none",
          scrollTrigger: {
            trigger: productsSliderContainerRef.current,
            pin: true,
            scrub: 1,
            start: "center center",
            end: () => `+=${slider.scrollHeight}`,
            invalidateOnRefresh: true,
          }
        });
      }
    }
  }, { scope: productsSectionRef });

  return (
    <section id="products" ref={productsSectionRef} className="py-24 md:py-32 bg-white overflow-hidden relative z-40">
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="text-center mb-16 flex-shrink-0 animate-fade-up px-6 relative z-10">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 block">Productos</span>
          <h2 className="text-4xl md:text-5xl font-heading font-normal text-greta-dark mb-6 tracking-tight">Nuestros Productos</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Creamos herramientas digitales que transforman la forma de trabajar de los equipos.
          </p>
        </div>

        <div ref={productsSliderContainerRef} className="w-full h-[592px] overflow-hidden relative px-6 py-[30px]">
          <div className="products-slider w-full flex flex-col gap-[60px]">
            {products.map((product, index) => (
              <div key={product.id} className="product-slide h-[532px] w-full flex-shrink-0 flex items-center justify-center">
                <div className={`flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-24 items-center w-full h-full ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                  {index % 2 === 0 && (
                    <div className="order-2 lg:order-1 w-full flex flex-col justify-center h-[55%] lg:h-full">
                      <div className="flex items-center gap-3 mb-4 lg:mb-8">
                        {product.logo ? (
                          <img className="h-16 lg:h-16" src={product.logo} alt={product.name} />
                        ) : (
                          <div className="text-3xl lg:text-4xl font-heading font-normal tracking-tighter" style={{ color: product.color }}>
                            {product.name}
                          </div>
                        )}
                      </div>

                      {product.description && (
                        <p className="text-gray-500 mb-4 lg:mb-8 text-base lg:text-lg font-light leading-relaxed">
                          {product.description}
                        </p>
                      )}

                      <ul className="space-y-3 lg:space-y-6 mb-6 lg:mb-10">
                        {product.features.map((text, i) => (
                          <li key={i} className="flex gap-4 text-gray-600 text-sm lg:text-base font-light items-start">
                            <div className="mt-1 p-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: `${product.color}20`, color: product.color }}>
                              <CheckCircle2 size={16} />
                            </div>
                            <span className="leading-snug pt-0.5">{text}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex">
                        <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-greta-dark transition-colors border-b border-gray-200 pb-1 hover:border-current" style={{ color: product.color }}>
                          Conoce más <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}

                  {product.image ? (
                    <img
                      className={`${index % 2 === 0 ? 'order-1 lg:order-2' : 'order-1'} rounded-[2rem] lg:rounded-[2.5rem] relative overflow-hidden h-[45%] lg:h-full w-full flex justify-center items-end shadow-2xl`}
                      style={{ backgroundColor: product.color, boxShadow: `0 25px 50px -12px ${product.color}40` }}
                      src={product.image}
                      alt={product.name}
                    />
                  ) : (
                    <div
                      className={`${index % 2 === 0 ? 'order-1 lg:order-2' : 'order-1'} rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-12 relative overflow-hidden h-[45%] lg:h-full w-full flex justify-center items-center shadow-2xl`}
                      style={{ backgroundColor: '#E5E7EB' }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FileText size={80} className="text-gray-300" />
                      </div>
                      <div className="w-24 lg:w-32 h-24 lg:h-32 bg-white/30 rounded-full absolute top-12 right-12 blur-2xl"></div>
                      <div className="w-32 lg:w-48 h-32 lg:h-48 bg-gray-300/30 rounded-full absolute bottom-8 left-8 blur-2xl"></div>
                    </div>
                  )}

                  {index % 2 === 1 && (
                    <div className="order-2 w-full flex flex-col justify-center h-[55%] lg:h-full">
                      <div className="flex items-center gap-3 mb-4 lg:mb-8">
                        {product.logo ? (
                          <img src={product.logo} alt={product.name} />
                        ) : (
                          <div className="text-3xl lg:text-4xl font-heading font-normal tracking-tighter" style={{ color: product.color }}>
                            {product.name}
                          </div>
                        )}
                      </div>

                      {product.description && (
                        <p className="text-gray-500 mb-4 lg:mb-8 text-base lg:text-lg font-light leading-relaxed">
                          {product.description}
                        </p>
                      )}

                      <ul className="space-y-3 lg:space-y-6 mb-6 lg:mb-10">
                        {product.features.map((text, i) => (
                          <li key={i} className="flex gap-4 text-gray-600 text-sm lg:text-base font-light items-start">
                            <div className="mt-1 p-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: `${product.color}20`, color: product.color }}>
                              <CheckCircle2 size={16} />
                            </div>
                            <span className="leading-snug pt-0.5">{text}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex">
                        <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-greta-dark transition-colors border-b border-gray-200 pb-1 hover:border-current" style={{ color: product.color }}>
                          Conoce más <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
