'use client';

import { useState } from 'react';
import { Sparkles, BookOpen, RotateCcw, Loader2 } from 'lucide-react';
import Flashcard from '@/components/Flashcard';

interface Card {
  question: string;
  answer: string;
}

export default function Home() {
  const [text, setText] = useState('');
  const [flashcards, setFlashcards] = useState<Card[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  const handleGenerate = async () => {
    if (!text && !demoMode) return;

    setIsLoading(true);
    try {
      // If demo mode is on, we can just fetch without text or send a flag
      // But for simplicity, we'll just send whatever text or empty
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate');
      }

      const data = await response.json();
      setFlashcards(data.flashcards);
    } catch (error) {
      console.error(error);
      alert('Error generating flashcards. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadDemo = () => {
    const isDemo = !demoMode;
    setDemoMode(isDemo);
    if (isDemo) {
      setText('Demo text actively ignored by mock API, but showing the concept.');
      // Optionally auto-generate
      // handleGenerate(); 
      // Let's just set some cards directly for instant gratification in demo mode?
      // Or stick to the requirement: "Demo Mode toggle that loads pre-made cards"
      // The API returns mock cards anyway, so calling it works.

      // Let's manually trigger generation for smooth UX
      // But we can't call async in sync efficiently without effect.
      // Let's just rely on user clicking Generate or make it auto.
      // Requirement says "loads pre-made cards", implies instant.
      setFlashcards([
        { question: 'What is QuickStudy?', answer: 'A tool to generate flashcards from text.' },
        { question: 'How does it work?', answer: 'Paste text, click Generate, and learn!' },
        { question: 'Tech Stack?', answer: 'Next.js, Tailwind, Lucide React.' },
      ]);
    } else {
      setText('');
      setFlashcards([]);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold tracking-tight">QuickStudy</h1>
          </div>
          <button
            onClick={loadDemo}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${demoMode
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                : 'bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-400'
              }`}
          >
            <RotateCcw className="h-4 w-4" />
            {demoMode ? 'Exit Demo' : 'Demo Mode'}
          </button>
        </header>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          {/* Input Section */}
          <section className="flex flex-col gap-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
              <label htmlFor="input-text" className="mb-2 block text-sm font-medium text-slate-500">
                Paste your notes or text here
              </label>
              <textarea
                id="input-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter text to generate flashcards..."
                className="h-64 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950"
                disabled={demoMode}
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading || (!text && !demoMode)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
                {isLoading ? 'Generating...' : 'Generate Flashcards'}
              </button>
            </div>
          </section>

          {/* Flashcards Display */}
          <section>
            {flashcards.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {flashcards.map((card, index) => (
                  <Flashcard key={index} question={card.question} answer={card.answer} />
                ))}
              </div>
            ) : (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center text-slate-400 dark:border-slate-800">
                <BookOpen className="mb-4 h-12 w-12 opacity-20" />
                <p>Generated flashcards will appear here.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
