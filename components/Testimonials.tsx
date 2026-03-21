
import React from 'react';

const TESTIMONIALS = [
  {
    text: "La mejor experiencia de relajación en General Belgrano. El masaje descontracturante me cambió la semana por completo. Súper profesionales.",
    author: "María L.",
    role: "Cliente Fiel"
  },
  {
    text: "Atención impecable. El ambiente es pura paz y sales renovada. Mis manos nunca lucieron tan bien como con su servicio de manicuría.",
    author: "Ana P.",
    role: "Cliente Habitual"
  },
  {
    text: "Belu y su equipo son un sol. Se nota el amor y la dedicación en cada detalle, desde el aroma del local hasta la técnica de masaje.",
    author: "Carina G.",
    role: "Visitante Mensual"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-[#a6844a] font-bold tracking-[0.2em] uppercase text-xs block mb-3">Experiencias</span>
          <h2 className="text-4xl md:text-5xl text-[#2d2a26] mb-6 font-bold italic font-serif">Lo que dicen nuestras clientas</h2>
          <div className="w-16 h-1 bg-[#b89a67]/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-6 p-8 rounded-3xl border border-spa-primary/20 hover:border-[#a6844a]/40 transition-colors duration-500">
              <div className="text-[#a6844a]">
                <svg className="w-10 h-10 opacity-30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46472 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56929 13 6.017 13H4.017V21H6.017Z" />
                </svg>
              </div>
              <p className="text-lg text-[#2d2a26]/80 font-medium italic leading-relaxed">"{t.text}"</p>
              <div>
                <p className="text-base font-bold text-[#2d2a26] uppercase tracking-widest">{t.author}</p>
                <p className="text-[10px] text-[#a6844a] font-bold uppercase tracking-[0.2em] mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
