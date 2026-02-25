
import React from 'react';
import { Treatment } from '../types';

interface TreatmentCardProps {
  treatment: Treatment;
  onBook: (id: string) => void;
}

const TreatmentCard: React.FC<TreatmentCardProps> = ({ treatment, onBook }) => {
  const formatPrice = (price: number) => {
    return price >= 1000 ? price.toLocaleString('es-AR') : price;
  };

  return (
    <div className="group bg-white rounded-[2.5rem] p-6 md:p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(166,132,74,0.15)] transition-all duration-700 border border-spa-primary/30 flex flex-col h-full relative">
      {/* Aura decorativa */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-spa-accent/5 rounded-full blur-[60px] group-hover:bg-spa-gold/10 transition-colors duration-700" />
      
      <div className="mb-6">
        <span className="inline-block bg-spa-primary/20 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.2em] text-spa-accent uppercase">
          {treatment.category}
        </span>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-bold text-spa-dark leading-tight group-hover:text-spa-accent transition-colors duration-300 font-serif">
          {treatment.name}
        </h3>
      </div>

      <p className="text-spa-dark/70 text-base font-medium mb-10 leading-relaxed italic">
        {treatment.description}
      </p>

      <div className="mt-auto pt-8 border-t border-spa-primary/30 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="flex items-center text-[10px] font-black text-spa-dark/40 uppercase tracking-[0.2em] mb-1">
            <svg className="w-4 h-4 mr-2.5 text-spa-accent/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {treatment.duration} min
          </div>
          <div className="text-xl font-bold text-spa-accent font-sans">
            ${formatPrice(treatment.price)}
          </div>
        </div>
        <button 
          onClick={() => onBook(treatment.id)}
          className="group/btn relative px-8 py-3 bg-spa-dark text-white text-[10px] font-black uppercase tracking-[0.25em] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-spa-dark/10"
        >
          <span className="relative z-10">Reservar</span>
          <div className="absolute inset-0 bg-spa-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
};

export default TreatmentCard;
