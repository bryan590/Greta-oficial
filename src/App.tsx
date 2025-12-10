import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Header from './components/Header';
import Team from './components/Team';

import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import FrameworksSection from './sections/FrameworksSection';
import ProductsSection from './sections/ProductsSection';
import LogosSection from './sections/LogosSection';
import FooterCTA from './sections/FooterCTA';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const mainRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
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

    gsap.from(".hero-image", {
      scale: 0.95,
      opacity: 0,
      duration: 1.2,
      delay: 0.2,
      ease: "power3.out"
    });
  }, { scope: mainRef });

  return (
    <div ref={mainRef} className="bg-white text-greta-text min-h-screen font-sans antialiased selection:bg-greta-green selection:text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <ServicesSection />
      <FrameworksSection />
      <ProductsSection />
      <Team />
      <LogosSection />
      <FooterCTA />
      <Footer />
    </div>
  );
};

export default App;
