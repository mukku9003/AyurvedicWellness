
export type DoshaType = 'Vata' | 'Pitta' | 'Kapha';

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  location: string;
  sleepHabit: 'early_bird' | 'night_owl';
  diet: 'vegetarian' | 'non-veg' | 'eggitarian';
  constitution?: {
    vata: number;
    pitta: number;
    kapha: number;
    dominant: string;
  };
}

export interface DailyLog {
  id: string;
  date: string;
  sleepScore: number;
  hydration: number;
  mood: string;
  symptoms: string[];
}

export interface Meal {
  id: string;
  name: string;
  time: string;
  calories: number;
  type: 'Light' | 'Medium' | 'Heavy';
  classification: 'Sattvic' | 'Balanced' | 'Tamasic';
}
