
import React, { useState, useRef, useEffect } from 'react';
import { getAIRecommendation } from '../services/geminiService';
import { Icons } from '../constants';
import { Message } from '../types';

const AIConcierge: React.FC = () => {
  const welcomeMessage = `¡Bienvenido a Bienestar y luz - Estética integral! 🌿✨

Belleza y calma en un solo lugar. 

Ofrecemos una experiencia única que incluye:
- Masajes terapéuticos
- Tratamientos corporales y faciales
- Okido-yoga y masaje
- Belleza de manos y pies
- Podología

Nos encontramos en Galeria Avenida San Martín, General Belgrano, Buenos Aires 7223.

¿En qué puedo asesorarte hoy para tu bienestar?`;

  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: welcomeMessage }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const response = await getAIRecommendation(input);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
  };

  return (
    <section id="ia-concierge" className="py-24 bg-spa-primary/20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-accent-gold font-bold tracking-widest uppercase text-sm block mb-2">Atención Personalizada</span>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold font-serif italic">Tu Conserje de Bienestar</h2>
          <p className="text-spa-dark/80 text-lg max-w-xl mx-auto font-medium">
            Descubre el tratamiento ideal según tus necesidades. Belleza y calma diseñadas para ti.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[650px] border border-spa-primary/30">
          <div className="bg-spa-dark p-5 flex items-center justify-between text-white">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center shadow-inner">
                <Icons.Robot />
              </div>
              <div>
                <p className="font-bold uppercase tracking-widest text-[10px] text-accent-gold/80">Asistente Virtual</p>
                <p className="text-base font-bold tracking-wide">Bienestar y luz</p>
              </div>
            </div>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#faf9f6]"
          >
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] p-5 rounded-3xl whitespace-pre-wrap shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#8b6b35] text-white rounded-tr-none font-medium' 
                    : 'bg-white text-[#2d2a26] border border-spa-primary/40 rounded-tl-none font-medium'
                }`}>
                  <p className="text-base md:text-lg leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-5 rounded-3xl shadow-sm border border-spa-primary/20 rounded-tl-none">
                  <div className="flex space-x-2">
                    <div className="w-2.5 h-2.5 bg-accent-gold/60 rounded-full animate-bounce" />
                    <div className="w-2.5 h-2.5 bg-accent-gold/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2.5 h-2.5 bg-accent-gold/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 bg-white border-t border-spa-primary/30">
            <div className="flex items-center space-x-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escribe aquí tu consulta..."
                className="flex-1 bg-white border border-spa-primary/30 rounded-full px-6 py-4 text-base font-medium focus:ring-2 focus:ring-accent-gold/30 outline-none text-[#2d2a26] placeholder-[#2d2a26]/40 shadow-inner"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping || !input.trim()}
                className="bg-[#2d2a26] text-white p-4 rounded-full hover:bg-accent-gold transition-all duration-300 disabled:opacity-30 shadow-md active:scale-95"
              >
                <Icons.Send />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConcierge;
