import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { NextRequest } from 'next/server';
import { UserData } from '../../../../types';

// WICHTIG: Zwingt Next.js, die Seite bei jedem Aufruf neu zu berechnen (kein Cache)
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { data }: { data: UserData } = await req.json();

    // Prompt Definition
    const prompt = `
      Erstelle einen Trainingsplan für:
      Ziel: ${data.goal}, Dauer: ${data.duration} Wochen.
      Daten: ${data.weight}kg, ${data.height}cm, ${data.age}J, ${data.gender}.
      Erfahrung: ${data.experience}, Ort: ${data.location}.
      
      Antworte direkt im Markdown Format.
      Beginne sofort mit: "## Dein Plan".
    `;

    // KI Aufruf
    const result = await streamText({
      model: google('gemini-3-flash-preview'),
      prompt: prompt,
      temperature: 0.7,
    });

    // WICHTIG: Wir nutzen toTextStreamResponse für maximale Kompatibilität
    return result.toTextStreamResponse({
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform', // Verhindert Buffering
      },
    });

  } catch (error: any) {
    console.error("Server Error:", error);
    return new Response(error.message, { status: 500 });
  }
}