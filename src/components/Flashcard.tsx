'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface FlashcardProps {
  question: string;
  answer: string;
}

export default function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group h-64 w-full cursor-pointer [perspective:1000px]"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={cn(
          "relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d]",
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        )}
      >
        {/* Front */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-white p-6 text-center text-slate-800 [backface-visibility:hidden]">
          <h3 className="text-xl font-bold">Question</h3>
          <p className="mt-4 text-lg">{question}</p>
          <div className="absolute bottom-4 text-xs text-slate-400">Click to flip</div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-slate-800 p-6 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <h3 className="text-xl font-bold text-blue-400">Answer</h3>
          <p className="mt-4 text-lg">{answer}</p>
          <div className="absolute bottom-4 text-xs text-slate-400">Click to flip</div>
        </div>
      </div>
    </div>
  );
}
