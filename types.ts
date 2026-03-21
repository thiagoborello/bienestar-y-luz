
export interface Treatment {
  id: string;
  name: string;
  description: string;
  duration: number; // en minutos
  price: number;
  category: 'Relajante' | 'Corporal' | 'Facial' | 'Ritual' | 'Pack';
}

export interface BookingState {
  treatmentId: string | null;
  date: string;
  time: string;
  name: string;
  email: string;
}

// Added Message interface to fix the import error in AIConcierge.tsx
export interface Message {
  role: 'user' | 'model';
  text: string;
}