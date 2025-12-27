'use client';

import { useState } from 'react';
import { useCompletion } from '@ai-sdk/react';
import TrainerForm from '@/components/TrainerForm';
import PlanDisplay from '@/components/PlanDisplay';
import { UserData } from '../../types';
import { Activity } from 'lucide-react';

export default function Home() {
  // 1. Der Standard Hook (den wir reparieren wollen)
  const { complete, completion, isLoading } = useCompletion({
    api: '/api/generate',
  });

  // 2. Ein eigener manueller State für den Test
  const [manualText, setManualText] = useState("");
  const [isManualLoading, setIsManualLoading] = useState(false);

  // Diese Funktion umgeht den Hook und holt die Daten "zu Fuß"
  const handleManualSubmit = async (data: UserData) => {
    setIsManualLoading(true);
    setManualText(""); // Reset
    
    try {
      console.log("🚀 Manueller Start...");
      const response = await fetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ data }),
      });

      if (!response.body) throw new Error("Kein Body in der Antwort");

      // Wir lesen den Stream "zu Fuß"
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunkValue = decoder.decode(value, { stream: true });
        
        // Hier speichern wir jedes Stück Text, das reinkommt sofort ab
        if (chunkValue) {
          console.log("Stück empfangen:", chunkValue); 
          setManualText((prev) => prev + chunkValue);
        }
      }
      console.log("🏁 Stream fertig.");

    } catch (err) {
      console.error("Manueller Fehler:", err);
      setManualText("Fehler: " + err);
    } finally {
      setIsManualLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-slate-200">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-4">
            AI <span className="text-lime-400">Personal Trainer</span>
          </h1>
          <p className="text-slate-400">Debug Modus</p>
        </header>

        <div className="flex flex-col items-center gap-8">
          
          {/* Das Formular nutzt jetzt unsere manuelle Funktion */}
          <TrainerForm onSubmit={handleManualSubmit} isLoading={isLoading || isManualLoading} />
          
          {/* Ladeanzeige */}
          {(isLoading || isManualLoading) && (
            <div className="text-lime-400 animate-pulse border border-lime-500/30 p-4 rounded">
               ... Lade Daten (bitte warten) ...
            </div>
          )}

          {/* Anzeige-Bereich: Entweder vom Hook ODER Manuell */}
          <div className="w-full max-w-4xl bg-slate-900/50 p-6 rounded-xl border border-slate-800 min-h-[200px]">
            <h2 className="text-xl font-bold mb-4 text-lime-400 border-b border-slate-700 pb-2">Ergebnis:</h2>
            
            {/* Hier wird der Text angezeigt */}
            <PlanDisplay content={completion || manualText || "Noch kein Plan."} />
            
            {/* Debug Rohdaten Anzeige (falls PlanDisplay kaputt ist) */}
            <div className="mt-8 pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-500 uppercase mb-2">Rohdaten (Live):</p>
                <pre className="text-xs text-green-300 font-mono whitespace-pre-wrap bg-black p-4 rounded">
                    {manualText || completion || "Warte auf Input..."}
                </pre>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}