'use client';

import { useState } from 'react';
import { UserData } from '../../types';
import { ChevronRight, ChevronLeft, Dumbbell, Activity } from 'lucide-react';

interface TrainerFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

const initialData: UserData = {
  duration: 12,
  goal: 'Muskelaufbau',
  weight: 75,
  height: 180,
  age: 25,
  gender: 'männlich',
  bodyFat: 15,
  experience: 'Anfänger',
  location: 'Gym',
  timeBudget: '3x 60 Min pro Woche',
  dietPreference: 'Allesesser',
  injuries: '',
};

export default function TrainerForm({ onSubmit, isLoading }: TrainerFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserData>(initialData);

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'number' ? Number(value) : value;

setFormData(prev => ({ ...prev, [name as keyof UserData]: finalValue }));
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(formData);
  }

  // Helper für Input Styling (Shadcn-like)
  const inputClass = "w-full bg-slate-900 border border-slate-700 rounded-md p-3 text-slate-100 focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all placeholder:text-slate-500";
  const labelClass = "block text-sm font-medium text-slate-400 mb-1";

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-950 border border-slate-800 rounded-xl shadow-2xl overflow-hidden">
      {/* Header Steps */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setStep(1)}
          className={`flex-1 p-4 text-center font-semibold transition-colors ${step === 1 ? 'bg-slate-900 text-lime-400 border-b-2 border-lime-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          1. Deine Stats
        </button>
        <button
          onClick={() => setStep(2)}
          className={`flex-1 p-4 text-center font-semibold transition-colors ${step === 2 ? 'bg-slate-900 text-lime-400 border-b-2 border-lime-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          2. Ziele & Kontext
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Gewicht (kg)</label>
                <input type="number" name="weight" value={formData.weight} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Größe (cm)</label>
                <input type="number" name="height" value={formData.height} onChange={handleChange} className={inputClass} />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
               <div>
                <label className={labelClass}>Alter</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>KFA (%)</label>
                <input type="number" name="bodyFat" value={formData.bodyFat} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Geschlecht</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className={inputClass}>
                  <option value="männlich">Männlich</option>
                  <option value="weiblich">Weiblich</option>
                  <option value="divers">Divers</option>
                </select>
              </div>
            </div>

            <div>
               <label className={labelClass}>Trainingserfahrung</label>
               <select name="experience" value={formData.experience} onChange={handleChange} className={inputClass}>
                  <option value="Anfänger">Anfänger (0-1 Jahre)</option>
                  <option value="Fortgeschritten">Fortgeschritten (1-3 Jahre)</option>
                  <option value="Profi">Profi (3+ Jahre)</option>
                </select>
            </div>
          </div>
        )}

        {step === 2 && (
           <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <div>
                <label className={labelClass}>Hauptziel</label>
                <select name="goal" value={formData.goal} onChange={handleChange} className={inputClass}>
                  <option value="Muskelaufbau">Muskelaufbau (Hypertrophie)</option>
                  <option value="Fettabbau">Fettabbau (Definition)</option>
                  <option value="Kraftaufbau">Kraftaufbau (Powerlifting)</option>
                  <option value="Athletik">Athletik & Kondition</option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Dauer (Wochen)</label>
                <input type="number" name="duration" value={formData.duration} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Ort</label>
                <select name="location" value={formData.location} onChange={handleChange} className={inputClass}>
                  <option value="Gym">Fitnessstudio</option>
                  <option value="Home">Zuhause (Bodyweight/Kurzhanteln)</option>
                  <option value="Outdoor">Outdoor / Calisthenics</option>
                </select>
              </div>
            </div>

            <div>
                <label className={labelClass}>Zeitbudget pro Woche</label>
                <input type="text" name="timeBudget" placeholder="z.B. 3x 45min" value={formData.timeBudget} onChange={handleChange} className={inputClass} />
            </div>

            <div>
                <label className={labelClass}>Ernährung & Einschränkungen</label>
                <textarea 
                  name="injuries" 
                  rows={3}
                  placeholder="Z.B. Veganer, Knieprobleme rechts, keine Supplemente..." 
                  value={formData.injuries} 
                  onChange={handleChange} 
                  className={inputClass} 
                />
            </div>
           </div>
        )}

        <div className="flex justify-between pt-4">
          {step === 2 ? (
            <>
              <button 
                type="button" 
                onClick={() => setStep(1)} 
                className="flex items-center text-slate-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Zurück
              </button>
              <button 
                type="submit" 
                disabled={isLoading}
                className="bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold py-3 px-8 rounded-md flex items-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(132,204,22,0.3)] hover:shadow-[0_0_30px_rgba(132,204,22,0.5)]"
              >
                {isLoading ? <Activity className="w-5 h-5 mr-2 animate-spin" /> : <Dumbbell className="w-5 h-5 mr-2" />}
                {isLoading ? 'Analysiere...' : 'Plan erstellen'}
              </button>
            </>
          ) : (
             <button 
                type="button" 
                onClick={() => setStep(2)} 
                className="ml-auto bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-6 rounded-md flex items-center transition-colors"
              >
                Weiter <ChevronRight className="w-4 h-4 ml-1" />
              </button>
          )}
        </div>
      </form>
    </div>
  );
}