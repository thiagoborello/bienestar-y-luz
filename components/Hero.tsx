
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-spa-bg/40 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <div className="flex items-center justify-center space-x-4 mb-8">
          <div className="w-12 h-px bg-spa-accent/30" />
          <span className="text-spa-accent font-bold tracking-[0.4em] uppercase text-xs md:text-sm block">
            Estética integra
          </span>
          <div className="w-12 h-px bg-spa-accent/30" />
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-9xl text-spa-dark font-bold mb-6 leading-none font-serif tracking-tighter">
          Bienestar y luz
        </h1>
        
        <h2 className="text-2xl md:text-4xl italic font-serif text-spa-dark/80 mb-12 tracking-wide">
          Belleza y calma en un solo lugar
        </h2>
        
        <div className="inline-block bg-white/40 backdrop-blur-md p-8 md:p-10 rounded-[3rem] border border-spa-primary/40 shadow-xl max-w-3xl mx-auto transform transition-transform hover:scale-[1.01] duration-700">
          <p className="text-xl md:text-2xl text-spa-dark font-bold tracking-tight mb-4">
            Masajes terapéuticos • Corporales • Faciales
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-spa-accent">
            <p className="text-base md:text-lg text-spa-dark/70 font-medium">
              Okido-yoga • Manos y Pies • Podología
            </p>
            <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-spa-gold/30" />
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs md:text-sm uppercase tracking-widest font-bold">General Belgrano, Buenos Aires</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
