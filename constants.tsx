
import React from 'react';
import { Treatment } from './types';

export const TREATMENTS: Treatment[] = [
  {
    id: '1',
    name: 'Masajes Relajantes',
    description: 'Ideal para disminuir el estrés y aliviar tensiones. Maniobras suaves y profundas que mejoran la circulación y relajan el sistema nervioso.',
    duration: 50,
    price: 25000,
    category: 'Relajante'
  },
  {
    id: '2',
    name: 'Masajes Descontracturantes',
    description: 'Alivia tensiones localizadas y dolores musculares con técnicas específicas en zonas de mayor rigidez como espalda, cuello y hombros.',
    duration: 50,
    price: 25000,
    category: 'Terapéutico'
  },
  {
    id: '3',
    name: 'Presoterapia',
    description: 'Drenaje linfático mecánico con gel descongestivo. Reduce retención de líquidos y mejora la sensación de piernas cansadas.',
    duration: 45,
    price: 25000,
    category: 'Terapéutico'
  },
  {
    id: '4',
    name: 'Placa Vibratoria',
    description: 'Estimula la musculatura y activa la circulación. Tonifica y complementa tratamientos corporales. ¡Gratis con la compra de packs!',
    duration: 15,
    price: 15000,
    category: 'Terapéutico'
  },
  {
    id: '5',
    name: 'Depilación Láser',
    description: 'Tecnología avanzada para la reducción permanente del vello. Segura y eficaz para una piel más suave y libre de foliculitis.',
    duration: 30,
    price: 35000,
    category: 'Terapéutico'
  },
  {
    id: '6',
    name: 'Maderoterapia Corporal',
    description: 'Tratamiento modelador y reafirmante con instrumentos de madera. Reduce celulitis y activa el sistema linfático.',
    duration: 30,
    price: 20000,
    category: 'Terapéutico'
  },
  {
    id: '7',
    name: 'HIFU Corporal',
    description: 'Ultrasonido focalizado de alta intensidad para reducir adiposidad y reafirmar tejidos sin dañar la superficie cutánea.',
    duration: 25,
    price: 20000,
    category: 'Terapéutico'
  },
  {
    id: '8',
    name: 'Crioradiofrecuencia Corporal',
    description: 'Shock térmico que combina frío y calor para tensar la piel y favorecer la lipólisis. Ideal para abdomen, piernas y glúteos.',
    duration: 30,
    price: 20000,
    category: 'Terapéutico'
  },
  {
    id: '9',
    name: 'Crioradiofrecuencia Facial',
    description: 'Rejuvenecedor facial que mejora la flacidez y redefine el contorno mediante la estimulación profunda de colágeno.',
    duration: 30,
    price: 20000,
    category: 'Facial'
  },
  {
    id: '10',
    name: 'Spa de Pies',
    description: 'Ritual de cuidado profundo: hidromasaje, exfoliación, eliminación de durezas e hidratación final para aliviar el cansancio.',
    duration: 45,
    price: 25000,
    category: 'Ritual'
  },
  {
    id: '11',
    name: 'Limpieza Facial Profunda',
    description: 'Higiene profunda con exfoliación, extracciones y máscara específica según biotipo para una piel sana y luminosa.',
    duration: 90,
    price: 25000,
    category: 'Facial'
  },
  {
    id: '12',
    name: 'Uñas Manos',
    description: 'Servicio de embellecimiento: limado, tratamiento de cutículas y esmaltado (tradicional o semipermanente) con hidratación.',
    duration: 50,
    price: 15000,
    category: 'Ritual'
  },
  {
    id: '13',
    name: 'Pack Remodelación Profunda',
    description: 'Intensivo de 10 Sesiones de HIFU + Tratamiento Corporal a elección (Maderoterapia, Presoterapia o Crioradiofrecuencia).',
    duration: 60,
    price: 95000,
    category: 'Terapéutico'
  },
  {
    id: '14',
    name: 'Circuito Spa Premium',
    description: 'La experiencia máxima: Masaje Relajante, Limpieza Facial Profunda y Spa de Pies completo. 3 horas de pura renovación.',
    duration: 180,
    price: 60000,
    category: 'Ritual'
  },
  {
    id: '15',
    name: 'Circuito Spa Bienestar',
    description: 'Combo ideal de Masaje Relajante y Limpieza Facial Profunda para resetear cuerpo y rostro en una misma sesión.',
    duration: 150,
    price: 45000,
    category: 'Ritual'
  },
  {
    id: '16',
    name: 'Pack Drenaje & Liviandad',
    description: '5 Sesiones de Presoterapia. Programa enfocado en activar el sistema linfático, reducir retención de líquidos y mejorar la circulación.',
    duration: 45,
    price: 85000,
    category: 'Terapéutico'
  },
  {
    id: '17',
    name: 'Pack Piernas Cansadas',
    description: 'Programa Intensivo de Drenaje y Liviandad. Incluye Presoterapia, gel descongestivo frío y masaje drenante en piernas.',
    duration: 90,
    price: 40000,
    category: 'Terapéutico'
  }
];

export const Icons = {
  Leaf: () => (
    <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 25 C56 40 56 55 50 70 C44 55 44 40 50 25 Z" fill="#b89a67" />
      <path d="M47 70 C32 70 20 62 25 50 C30 62 42 67 47 70 Z" fill="#8ca37a" />
      <path d="M53 70 C68 70 80 62 75 50 C70 62 58 67 53 70 Z" fill="#8ca37a" />
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
    </svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  // Added Robot icon for AIConcierge
  Robot: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
  // Added Send icon for AIConcierge
  Send: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  )
};