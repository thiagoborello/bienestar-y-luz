
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TreatmentCard from './components/TreatmentCard';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { TREATMENTS } from './constants';

const App: React.FC = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Relajante', 'Terapéutico', 'Facial', 'Ritual'];

  const filteredTreatments = activeCategory === 'Todos' 
    ? TREATMENTS 
    : TREATMENTS.filter(t => t.category === activeCategory);

  return (
    <div className="min-h-screen bg-spa-bg selection:bg-spa-accent/20">
      <Navbar />
      
      <main>
        <Hero />

        {/* Catalog Section */}
        <section id="tratamientos" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-spa-accent font-bold tracking-[0.3em] uppercase text-[10px] block mb-4">Nuestra Propuesta</span>
            <h2 className="text-4xl md:text-6xl font-bold text-spa-dark mb-6 font-serif italic">Menú de Experiencias</h2>
            <div className="w-20 h-1 bg-spa-gold/30 mx-auto rounded-full mb-12" />
            
            {/* Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 border ${
                    activeCategory === category
                      ? 'bg-spa-dark text-white border-spa-dark shadow-xl'
                      : 'bg-white/50 text-spa-dark/60 border-spa-primary hover:border-spa-accent/60 hover:text-spa-dark'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {filteredTreatments.map(treatment => (
              <TreatmentCard 
                key={treatment.id} 
                treatment={treatment} 
                onBook={(id) => setSelectedTreatment(id)}
              />
            ))}
          </div>

          {filteredTreatments.length === 0 && (
            <div className="text-center py-24">
              <p className="text-spa-dark/40 italic font-serif text-xl">Próximamente más servicios en esta categoría...</p>
            </div>
          )}
        </section>

        {/* Brand Philosophy Section */}
        <section id="bienestar" className="py-32 bg-white/40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-spa-accent/5 rounded-[4rem] transform -rotate-2 group-hover:rotate-0 transition-transform duration-1000" />
              <img 
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200" 
                alt="Bienestar y Luz" 
                className="relative rounded-[3rem] shadow-2xl h-[600px] w-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute top-12 -left-8 bg-spa-dark text-white p-8 rounded-2xl shadow-2xl hidden md:block border border-white/10">
                <p className="text-4xl font-serif italic mb-1">Paz</p>
                <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-gold">Interior</p>
              </div>
            </div>

            <div className="space-y-10">
              <div className="inline-block px-4 py-1 rounded-full bg-spa-accent/10 border border-spa-accent/20">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-spa-accent">Conocenos</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold text-spa-dark leading-[1.1] font-serif">
                Donde la <span className="italic">belleza</span> encuentra su <span className="text-spa-accent">calma</span>
              </h2>
              <p className="text-xl text-spa-dark/70 font-medium leading-relaxed font-serif italic">
                En "Bienestar y luz", cada tratamiento es un ritual de renovación. Fusionamos la estética integral con terapias de relajación profunda para que te sientas radiante por fuera y en paz por dentro.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-spa-dark uppercase tracking-widest text-xs mb-3">Estética Integra</h4>
                  <p className="text-sm text-spa-dark/60 leading-relaxed">Tratamientos faciales y corporales con tecnología de vanguardia.</p>
                </div>
                <div>
                  <h4 className="font-bold text-spa-dark uppercase tracking-widest text-xs mb-3">Terapias Manuales</h4>
                  <p className="text-sm text-spa-dark/60 leading-relaxed">Masajes diseñados para liberar tensiones y restaurar el equilibrio.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-spa-lime text-spa-dark pt-24 pb-12 border-t border-spa-dark/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
            <div className="md:col-span-5 space-y-8">
              <h2 className="text-4xl font-serif italic tracking-tight">Bienestar y luz</h2>
              <p className="text-spa-dark/70 text-lg max-w-sm">
                Tu refugio de estética y bienestar en el corazón de General Belgrano. Belleza, calma y profesionalismo en cada detalle.
              </p>
              <div className="flex space-x-6">
                <a href="https://www.instagram.com/bienestaryluz_/" target="_blank" className="text-spa-dark/60 hover:text-spa-accent transition-colors">
                  <span className="text-xs uppercase font-bold tracking-[0.2em]">Instagram</span>
                </a>
                <span className="text-spa-dark/10">•</span>
                <span className="text-xs uppercase font-bold tracking-[0.2em] text-spa-dark/60">Facebook</span>
              </div>
            </div>
            
            <div className="md:col-span-3 space-y-6">
              <h4 className="text-spa-dark/40 text-[10px] uppercase font-black tracking-[0.4em]">Ubicación</h4>
              <p className="text-spa-dark/80 leading-relaxed font-medium">
                Galeria Avenida San Martín<br/>
                General Belgrano, Buenos Aires<br/>
                CP 7223
              </p>
            </div>

            <div className="md:col-span-4 space-y-6">
              <h4 className="text-spa-dark/40 text-[10px] uppercase font-black tracking-[0.4em]">Reservas</h4>
              <p className="text-spa-dark/80 leading-relaxed font-medium">
                Atención personalizada de Lunes a Sábados.<br/>
                Coordiná tu cita directamente con nuestras especialistas.
              </p>
              <div className="pt-4">
                <div className="inline-block border-b border-spa-dark/10 pb-2">
                  <span className="text-xs font-bold uppercase tracking-widest">General Belgrano • Argentina</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-spa-dark/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] text-spa-dark/30 uppercase font-black tracking-[0.5em]">
              © 2024 Bienestar y luz • Estética integra
            </p>
            <div className="flex items-center space-x-2 text-[10px] text-spa-dark/30 uppercase font-black tracking-[0.2em]">
              <span>Hecho con amor</span>
              <span className="text-spa-accent">♥</span>
              <span>para tu bienestar</span>
            </div>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />

      <BookingModal 
        treatmentId={selectedTreatment} 
        onClose={() => setSelectedTreatment(null)}
      />
    </div>
  );
};

export default App;