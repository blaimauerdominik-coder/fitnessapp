export interface UserData {
  // Step 1: Personenbezogen
  duration: number; // Wochen
  goal: string;
  weight: number;
  height: number;
  age: number;
  gender: 'männlich' | 'weiblich' | 'divers';
  bodyFat?: number; // Optional
  experience: 'Anfänger' | 'Fortgeschritten' | 'Profi';
  
  // Step 2: Rahmenbedingungen
  location: 'Gym' | 'Home' | 'Outdoor';
  timeBudget: string; // z.B. "3x 60min"
  dietPreference: string; // z.B. "Vegan", "Alles"
  injuries: string;
}