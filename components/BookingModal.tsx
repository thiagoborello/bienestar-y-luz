
import React from 'react';
import { Icons, TREATMENTS } from '../constants';

interface BookingModalProps {
  treatmentId: string | null;
  onClose: () => void;
}

const therapists = [
  { name: 'Belu', phone: '542241466758', link: 'https://api.whatsapp.com/send?phone=542241466758' },
  { name: 'Abi', phone: '542243417637', link: 'https://api.whatsapp.com/send?phone=542243417637' },
  { name: 'Irma', phone: '542215317875', link: 'https://api.whatsapp.com/send?phone=542215317875' },
];

const BookingModal: React.FC<BookingModalProps> = ({ treatmentId, onClose }) => {
  const treatment = TREATMENTS.find(t => t.id === treatmentId);

  if (!treatment) return null;

  const formatPrice = (price: number) => {
    return price.toLocaleString('es-AR');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-spa-dark/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] flex flex-col">
        {/* Styled Header without Image */}
        <div className="relative bg-[#2d2a26] p-8 pb-12 shrink-0">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/40 hover:text-white transition-all p-2"
          >
            <Icons.Close />
          </button>
          
          <div className="flex flex-col items-center text-center">
            <span className="bg-[#a6844a] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em] mb-6 shadow-lg shadow-[#a6844a]/20">
              {treatment?.category}
            </span>
            <h3 className="text-3xl md:text-4xl text-white font-bold mb-3 tracking-tight font-serif italic">{treatment?.name}</h3>
            <div className="flex items-center space-x-3 text-[#a6844a] font-bold text-sm uppercase tracking-widest">
              <span>{treatment?.duration} minutos</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#a6844a]/30" />
              <span>${formatPrice(treatment?.price)}</span>
            </div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
            <div className="w-1.5 h-1.5 bg-[#a6844a] rounded-full animate-pulse" />
          </div>
        </div>

        <div className="p-8 pt-12 overflow-y-auto">
          <div className="text-center mb-8">
            <h4 className="text-xl font-bold text-spa-dark mb-2 font-serif">Reserva tu cita</h4>
            <p className="text-spa-dark/60 text-sm italic">Selecciona a una profesional para coordinar por WhatsApp</p>
          </div>
          
          <div className="space-y-4">
            {therapists.map((therapist) => (
              <a
                key={therapist.name}
                href={`${therapist.link}&text=Hola ${therapist.name}, me gustaría reservar el tratamiento: ${treatment.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 bg-spa-primary/10 border border-spa-primary/30 rounded-2xl hover:bg-accent-gold/5 hover:border-accent-gold transition-all duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-gold/10 rounded-full flex items-center justify-center text-accent-gold font-bold text-lg group-hover:bg-accent-gold group-hover:text-white transition-colors duration-300">
                    {therapist.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-spa-dark group-hover:text-accent-gold transition-colors">{therapist.name}</p>
                    <p className="text-[10px] uppercase tracking-widest text-spa-dark/40 font-bold">Terapeuta Especialista</p>
                  </div>
                </div>
                <div className="bg-[#25D366] text-white p-2.5 rounded-full shadow-md group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.633 1.434h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-spa-primary/30 text-center">
            <p className="text-[10px] text-spa-dark/40 uppercase tracking-[0.2em] font-bold italic">Bienestar y luz • Calma en cada detalle</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
