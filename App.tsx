import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, Briefcase, Layers, Facebook, Instagram, Twitter, Linkedin, Youtube, Zap, Shield, BarChart3, Users, Globe, Play, CheckCircle2, PieChart, FileText } from 'lucide-react';

import Header from './components/Header';
import Button from './components/Button';
import Team from './components/Team';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const mainRef = useRef<HTMLDivElement>(null);
  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const frameworksRef = useRef<HTMLDivElement>(null);
  const productsSectionRef = useRef<HTMLDivElement>(null);
  const productsSliderContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // General Fade Up Animation
    const sections = gsap.utils.toArray<HTMLElement>('.animate-fade-up');
    sections.forEach((section) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      });
    });

    // Hero Image Reveal
    gsap.from(".hero-image", {
      scale: 0.95,
      opacity: 0,
      duration: 1.2,
      delay: 0.2,
      ease: "power3.out"
    });

    // Services Vertical Slider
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

    // Frameworks Stack Animation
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
          // Animate all except the last one out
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

    // Products Vertical Slider with Gap
    // Products Vertical Slider with Gap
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
  }, { scope: mainRef });

  // Define Logo Components for reuse in the loop
  const logos = [
    <div className="flex items-center gap-2 w-48 justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 group">
      <div className="w-8 h-8 bg-gray-600 group-hover:bg-[#585858] transform -skew-x-12 transition-colors"></div>
      <span className="text-2xl font-bold text-gray-600 group-hover:text-[#585858] transition-colors font-heading">PetroTal</span>
    </div>,
    <div className="flex items-center gap-1 w-48 justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 group">
      <Globe size={32} className="text-gray-600 group-hover:text-[#00558F] transition-colors" strokeWidth={1.5} />
      <span className="text-2xl font-bold text-gray-600 group-hover:text-[#00558F] tracking-widest uppercase transition-colors font-heading">Ransa</span>
    </div>,
    <div className="w-48 flex flex-col items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 group">
      <span className="text-3xl font-serif italic font-bold text-gray-600 group-hover:text-black transition-colors">Alfaparf</span>
      <span className="text-[0.6rem] uppercase tracking-widest text-gray-400 self-end mr-4 font-sans">Milano</span>
    </div>,
    <div className="flex items-end w-48 justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 group">
      <span className="text-4xl font-black text-gray-600 group-hover:text-[#231F20] leading-none transition-colors font-heading">nexa</span>
      <div className="w-3 h-3 bg-[#ff5757] rounded-full mb-1 ml-1"></div>
    </div>
  ];

  // Create set of 12 (3 sets of 4)
  const twelveLogos = [...logos, ...logos, ...logos];

  const serviceItems = [
    {
      title: "IT Blackbook",
      description: "Con IT Blackbook diseñamos estrategias tecnológicas que conectan infraestructura, procesos y objetivos de negocio. Desde CIO as a Service hasta Beyond IT, co-creamos hojas de ruta claras para priorizar, ordenar y evolucionar la tecnología como un habilitador del crecimiento."
    },
    {
      title: "Security Blackbook",
      description: "Acompañamos a su organización a construir una seguridad práctica, accesible y adaptada a su realidad. Con CISO as a Service y estrategias basadas en riesgo, integramos controles, cultura y continuidad para impulsar confianza y resiliencia."
    },
    {
      title: "Greta Playbook",
      description: "Guiamos proyectos tecnológicos y procesos de transformación con claridad y estructura. Desde PMO y metodologías ágiles hasta gestión del cambio, aportamos ritmo, foco y colaboración para que cada iniciativa genere valor desde el primer día."
    }
  ];

  const frameworkItems = [
    {
      title: "IT Framework",
      description: "Modelo creado a partir de ITIL, APQC y COBIT. Permite estructurar, priorizar y fortalecer la operación de TI para tomar decisiones claras y enfocadas en el valor.",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: "Project Framework",
      description: "Inspirado en PMI-PMBOK, Design Thinking, Canvas de Producto, Scrum y Prince2, ofrece una hoja de ruta flexible y colaborativa que mantiene cada iniciativa por el buen camino.",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: "Lisa Security Framework",
      description: "Basado en ISO 27002 y NIST. Une controles, cultura y continuidad en un enfoque práctico que reduce riesgos y genera confianza duradera.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    }
  ];

  return (
    <div ref={mainRef} className="bg-white text-greta-text min-h-screen font-sans antialiased selection:bg-greta-green selection:text-white overflow-x-hidden">
      <Header />

      {/* HERO SECTION */}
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
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Greta Team Collaboration"
              className="w-full h-full object-cover grayscale opacity-90 group-hover:opacity-75 transition-all duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-white text-lg font-medium tracking-widest uppercase bg-black/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20 font-heading">Ver Cultura</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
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

        {/* Scrollable Container */}
        <div ref={servicesContainerRef} className="max-w-[1280px] mx-auto h-[600px] overflow-hidden relative rounded-[2rem] shadow-sm py-[41px]">
          <div className="services-slider h-[300%]">
            {serviceItems.map((item, index) => (
              <div key={index} className="service-item h-1/3 w-full flex items-center justify-center px-6 md:px-16">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center w-full">
                  {/* Left Content */}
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

                  {/* Right Visual */}
                  <div className="order-1 md:order-2 flex justify-center relative">
                    {/* Connecting Line */}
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

      {/* FRAMEWORKS SECTION (STACKED CARDS) */}
      <section id="frameworks" className="py-20 md:py-32 bg-white overflow-hidden relative z-30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-12 md:mb-16 animate-fade-up">
            <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">Frameworks</span>
            <h2 className="text-3xl md:text-5xl font-heading font-normal text-greta-dark tracking-tight">Metodologías propias</h2>
          </div>

          <div ref={frameworksRef} className="max-w-[1200px] mx-auto h-[600px] relative overflow-hidden">
            {frameworkItems.map((item, index) => (
              <div
                key={index}
                className="framework-card absolute inset-0 w-full h-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row"
                style={{ zIndex: 30 - index }}
              >
                {/* Image Side */}
                <div className="md:w-1/2 h-56 md:h-full relative overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-white/10"></div>
                </div>

                {/* Content Side */}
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

      {/* PRODUCTS SECTION */}
      <section id="products" ref={productsSectionRef} className="py-24 md:py-32 bg-white flex flex-col relative z-40">
        <div className="max-w-[1200px] mx-auto w-full flex flex-col">
          {/* Header Area */}
          <div className="text-center mb-16 flex-shrink-0 animate-fade-up px-6 relative z-10">
            <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 block">Productos</span>
            <h2 className="text-4xl md:text-5xl font-heading font-normal text-greta-dark mb-6 tracking-tight">Nuestros Productos</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Creamos herramientas digitales que transforman la forma de trabajar de los equipos.
            </p>
          </div>

          {/* Slider Container Pinned Window - Increased height and added padding */}
          <div ref={productsSliderContainerRef} className="w-full h-[592px] overflow-hidden relative px-6 py-[30px]">
            <div className="products-slider w-full flex flex-col gap-[60px]">

              {/* SLIDE 1: PRISMA */}
              <div className="product-slide h-[532px] w-full flex-shrink-0 flex items-center justify-center">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-24 items-center w-full h-full">
                  {/* Content Left */}
                  <div className="order-2 lg:order-1 w-full flex flex-col justify-center h-[55%] lg:h-full">
                    <div className="flex items-center gap-3 mb-4 lg:mb-8">
                      <div className="text-3xl lg:text-4xl font-heading font-normal text-[#5C88DA] tracking-tighter flex items-center">
                        <span className="text-4xl lg:text-5xl mr-1">▲</span> PRISMA
                      </div>
                    </div>

                    <ul className="space-y-3 lg:space-y-6 mb-6 lg:mb-10">
                      {[
                        'Gestión jurídica centralizada y flexible, sin depender de terceros.',
                        'Tome decisiones seguras y basadas en datos con información en tiempo real.',
                        'Anticipe los riesgos mediante un sistema matricial estructurado e inteligente.'
                      ].map((text, i) => (
                        <li key={i} className="flex gap-4 text-gray-600 text-sm lg:text-base font-light items-start">
                          <div className="mt-1 p-0.5 rounded-full bg-blue-50 text-[#5C88DA] flex-shrink-0">
                            <CheckCircle2 size={16} />
                          </div>
                          <span className="leading-snug pt-0.5">{text}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex">
                      <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-greta-dark hover:text-[#5C88DA] transition-colors border-b border-gray-200 pb-1 hover:border-[#5C88DA]">
                        Conoce más <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Image Right */}
                  <div className="order-1 lg:order-2 bg-[#5C88DA] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-12 pt-12 lg:pt-16 relative overflow-hidden h-[45%] lg:h-full w-full flex justify-center items-end shadow-2xl shadow-blue-100">
                    <div className="text-white text-center absolute top-6 lg:top-10 left-0 w-full px-8 z-10">
                      <p className="text-sm lg:text-lg font-medium opacity-90">Software para abogados desarrollado por abogados.</p>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                    {/* Dashboard Mockup */}
                    <div className="bg-[#F8FAFC] rounded-t-2xl w-full h-[85%] shadow-[0_-20px_60px_rgba(0,0,0,0.2)] p-4 lg:p-6 overflow-hidden relative transform translate-y-6 hover:translate-y-2 transition-transform duration-700 ease-out">
                      <div className="flex justify-between items-center mb-4 lg:mb-6 border-b border-gray-200 pb-4">
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#5C88DA]"><Users size={16} /></div>
                          <div className="space-y-1">
                            <div className="w-16 lg:w-24 h-2 bg-gray-200 rounded-full"></div>
                            <div className="w-10 lg:w-16 h-2 bg-gray-100 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-12 gap-6 h-full">
                        <div className="hidden md:block col-span-3 space-y-3">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className={`h-10 rounded-lg w-full ${i === 1 ? 'bg-blue-50 border-l-4 border-[#5C88DA]' : 'bg-transparent'}`}></div>
                          ))}
                        </div>
                        <div className="col-span-12 md:col-span-9 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-3 lg:p-4 rounded-xl shadow-sm border border-slate-100 h-20 lg:h-24 flex flex-col justify-between">
                              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"><div className="w-[70%] h-full bg-green-400"></div></div>
                            </div>
                            <div className="bg-white p-3 lg:p-4 rounded-xl shadow-sm border border-slate-100 h-20 lg:h-24 flex flex-col justify-between">
                              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"><div className="w-[40%] h-full bg-purple-400"></div></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SLIDE 2: REGULUS */}
              <div className="product-slide h-[532px] w-full flex-shrink-0 flex items-center justify-center">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-24 items-center w-full h-full">
                  {/* Image Left */}
                  <div className="order-1 bg-[#FFA500] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-12 pt-12 lg:pt-16 relative overflow-hidden h-[45%] lg:h-full w-full flex justify-center items-end shadow-2xl shadow-orange-100">
                    <div className="text-white text-center absolute top-6 lg:top-10 left-0 w-full px-8 z-10">
                      <p className="text-sm lg:text-lg font-medium opacity-90">Gestión de auditorías simplificada.</p>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                    {/* Dashboard Mockup */}
                    <div className="bg-[#FFFBF0] rounded-t-2xl w-full h-[85%] shadow-[0_-20px_60px_rgba(0,0,0,0.2)] p-4 lg:p-6 overflow-hidden relative transform translate-y-6 hover:translate-y-2 transition-transform duration-700 ease-out">
                      <div className="flex justify-between items-center mb-4 lg:mb-6 border-b border-orange-100 pb-4">
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500"><PieChart size={16} /></div>
                          <div className="space-y-1">
                            <div className="w-16 lg:w-24 h-2 bg-gray-200 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3 lg:space-y-4">
                        <div className="bg-white p-3 lg:p-4 rounded-xl border border-orange-50 shadow-sm flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full border-2 border-orange-200"></div>
                            <div className="w-24 lg:w-40 h-2 bg-gray-100 rounded-full"></div>
                          </div>
                          <div className="px-2 py-1 bg-green-100 text-green-600 text-xs rounded-md">Pass</div>
                        </div>
                        <div className="bg-white p-3 lg:p-4 rounded-xl border border-orange-50 shadow-sm flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full border-2 border-orange-200"></div>
                            <div className="w-16 lg:w-32 h-2 bg-gray-100 rounded-full"></div>
                          </div>
                          <div className="px-2 py-1 bg-yellow-100 text-yellow-600 text-xs rounded-md">Review</div>
                        </div>
                        <div className="bg-white p-3 lg:p-4 rounded-xl border border-orange-50 shadow-sm flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full border-2 border-orange-200"></div>
                            <div className="w-24 lg:w-48 h-2 bg-gray-100 rounded-full"></div>
                          </div>
                          <div className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-md">Fail</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Right */}
                  <div className="order-2 w-full flex flex-col justify-center h-[55%] lg:h-full">
                    <div className="flex items-center gap-3 mb-4 lg:mb-8">
                      <div className="text-3xl lg:text-4xl font-heading font-normal text-[#FFA500] tracking-tighter flex items-center">
                        <span className="text-base text-orange-300 mr-2 uppercase tracking-widest font-bold">●</span> Regulus.
                      </div>
                    </div>

                    <ul className="space-y-3 lg:space-y-6 mb-6 lg:mb-10">
                      {[
                        'Regulus gestiona las auditorías y evaluaciones de principio a fin: configura controles y preguntas.',
                        'Asigna revisores, organiza las pruebas y mantiene todo estructurado y transparente.',
                        'Diseñado para que el cumplimiento normativo sea sencillo, coherente y colaborativo.'
                      ].map((text, i) => (
                        <li key={i} className="flex gap-4 text-gray-600 text-sm lg:text-base font-light items-start">
                          <div className="mt-1 p-0.5 rounded-full bg-orange-50 text-[#FFA500] flex-shrink-0">
                            <CheckCircle2 size={16} />
                          </div>
                          <span className="leading-snug pt-0.5">{text}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex">
                      <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-greta-dark hover:text-[#FFA500] transition-colors border-b border-gray-200 pb-1 hover:border-[#FFA500]">
                        Conoce más <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* SLIDE 3: GRETA ACADEMY */}
              <div className="product-slide h-[532px] w-full flex-shrink-0 flex items-center justify-center">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-24 items-center w-full h-full">
                  {/* Content Left */}
                  <div className="order-2 lg:order-1 w-full flex flex-col justify-center h-[55%] lg:h-full">
                    <div className="flex items-center gap-3 mb-4 lg:mb-8">
                      <div className="text-3xl lg:text-4xl font-heading font-normal text-gray-800 tracking-tighter flex items-center">
                        Greta Academy
                      </div>
                    </div>

                    <p className="text-gray-500 mb-4 lg:mb-8 text-base lg:text-lg font-light leading-relaxed">
                      Plataforma educativa para formar a los líderes tecnológicos del mañana con metodologías ágiles y pensamiento estratégico.
                    </p>

                    <ul className="space-y-3 lg:space-y-6 mb-6 lg:mb-10">
                      {[
                        'Cursos especializados en gestión de proyectos TI y liderazgo.',
                        'Certificaciones reconocidas y mentoría personalizada.',
                        'Acceso a una comunidad global de expertos en tecnología.'
                      ].map((text, i) => (
                        <li key={i} className="flex gap-4 text-gray-600 text-sm lg:text-base font-light items-start">
                          <div className="mt-1 p-0.5 rounded-full bg-gray-100 text-gray-600 flex-shrink-0">
                            <CheckCircle2 size={16} />
                          </div>
                          <span className="leading-snug pt-0.5">{text}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex">
                      <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-greta-dark hover:text-gray-500 transition-colors border-b border-gray-200 pb-1 hover:border-gray-500">
                        Conoce más <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Image Right */}
                  <div className="order-1 lg:order-2 bg-gray-200 rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-12 relative overflow-hidden h-[45%] lg:h-full w-full flex justify-center items-center shadow-2xl shadow-gray-200">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText size={80} className="text-gray-300" />
                    </div>
                    {/* Abstract Shapes */}
                    <div className="w-24 lg:w-32 h-24 lg:h-32 bg-white/30 rounded-full absolute top-12 right-12 blur-2xl"></div>
                    <div className="w-32 lg:w-48 h-32 lg:h-48 bg-gray-300/30 rounded-full absolute bottom-8 left-8 blur-2xl"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <Team />

      {/* LOGOS / ACHIEVEMENTS (INFINITE SCROLL) */}
      <section className="py-24 bg-white text-center border-t border-gray-100 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 animate-fade-up mb-20">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 block">Logros</span>
          <h2 className="text-3xl md:text-5xl font-heading font-normal text-greta-dark tracking-tight leading-snug">
            Soluciones innovadoras que <br />redefinen el potencial tecnológico
          </h2>
        </div>

        <div className="relative w-full overflow-hidden">
          {/* Gradients to fade edges */}
          <div className="absolute top-0 left-0 h-full w-24 md:w-48 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 h-full w-24 md:w-48 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
            {/* First Set of 12 */}
            <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
              {twelveLogos.map((logo, i) => (
                <div key={`set1-${i}`} className="flex-shrink-0">{logo}</div>
              ))}
            </div>
            {/* Duplicate Set of 12 for seamless loop */}
            <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
              {twelveLogos.map((logo, i) => (
                <div key={`set2-${i}`} className="flex-shrink-0">{logo}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto bg-white">
        <div className="animate-fade-up">
          <h2 className="text-4xl md:text-6xl font-heading font-normal text-greta-dark mb-8 tracking-tight">Hagamos que su próximo <br />paso cuente</h2>
          <p className="text-gray-500 mb-12 text-lg md:text-xl font-light max-w-2xl mx-auto">Donde sea que se encuentre su organización, podemos acompañarla a avanzar con claridad, seguridad y propósito.</p>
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

      {/* MAIN FOOTER */}
      <footer className="py-16 px-6 border-t border-gray-100 bg-white">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-heading font-normal text-greta-green tracking-tight">Greta</span>
              <span className="text-greta-green text-lg align-top relative -top-2">*</span>
            </div>
            <p className="text-xs text-gray-400 max-w-xs">Laboratorio de ideas y consultoría estratégica tecnológica.</p>
          </div>

          <div className="flex flex-wrap gap-8 md:gap-12 text-sm font-medium text-gray-600">
            {['Services', 'Cases', 'Blog', 'Contact', 'About'].map((item) => (
              <a key={item} href="#" className="hover:text-greta-green transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-greta-green transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex gap-6">
            {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="text-gray-400 hover:text-greta-dark hover:scale-110 transition-all">
                <Icon size={20} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-6">
          <p>© 2024 Greta. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy policy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms of service</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Cookie settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;