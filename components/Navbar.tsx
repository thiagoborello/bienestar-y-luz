
import React from 'react';
import logo from '@/assets/images/logo.png';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-spa-lime border-b border-spa-dark/10 shadow-sm backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group shrink-0">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-md transform transition-transform duration-500 group-hover:scale-110 overflow-hidden p-1">
              <img 
                src={logo} 
                alt="Bienestar y luz Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold text-white tracking-[0.2em] uppercase leading-none font-serif">
                Bienestar y luz
              </span>
              <span className="text-[9px] text-white/80 font-bold tracking-[0.3em] uppercase mt-1">
                Estética Integral
              </span>
            </div>
          </a>

          {/* Nav Links - Solamente el botón de Contacto */}
          <div className="hidden md:flex items-center">
            <a 
              href="https://api.whatsapp.com/send?phone=542241466758" 
              target="_blank"
              className="px-8 py-2.5 bg-white text-spa-dark text-[10px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-spa-dark hover:text-white transition-all transform hover:scale-105"
            >
              Contacto
            </a>
          </div>

          {/* Mobile Badge */}
          <div className="md:hidden">
            <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-white text-spa-dark px-4 py-1.5 rounded-full shadow-sm">
              Abierto
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
