
import React from 'react';
import { Icons } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-spa-lime border-b border-spa-dark/10 shadow-sm backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group shrink-0">
            <span className="transform transition-transform duration-500 group-hover:rotate-12 scale-90 md:scale-100">
              <Icons.Leaf />
            </span>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold text-spa-dark tracking-[0.2em] uppercase leading-none">
                Bienestar y luz
              </span>
              <span className="text-[9px] text-spa-dark/60 font-bold tracking-[0.3em] uppercase mt-1">
                Estética Integra
              </span>
            </div>
          </a>

          {/* Nav Links - Solamente el botón de Contacto */}
          <div className="hidden md:flex items-center">
            <a 
              href="https://api.whatsapp.com/send?phone=542241466758" 
              target="_blank"
              className="px-8 py-2.5 bg-spa-dark text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-spa-accent transition-all transform hover:scale-105"
            >
              Contacto
            </a>
          </div>

          {/* Mobile Badge */}
          <div className="md:hidden">
            <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-spa-dark text-white px-4 py-1.5 rounded-full shadow-sm">
              Abierto
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
