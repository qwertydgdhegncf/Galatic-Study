import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { text } = await request.json();

        if (!text || text.trim().length === 0) {
            return NextResponse.json(
                { error: 'Please provide some text to generate flashcards.' },
                { status: 400 }
            );
        }

        // Mock response for now. In a real app, this would call Gemini.
        // Simulating a delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const mockCards = [
            {
                question: 'What is the capital of France?',
                answer: 'Paris',
            },
            {
                question: 'Who wrote "Romeo and Juliet"?',
                answer: 'William Shakespeare',
            },
            {
                question: 'What is the chemical symbol for Gold?',
                answer: 'Au',
            },
            {
                question: 'What is the largest planet in our solar system?',
                answer: 'Jupiter',
            },
            {
                question: 'In which year did World War II end?',
                answer: '1945',
            },
        ];

        // Simple logic to just return mock cards regardless of input for the demo
        // Or we could try to split the text if it looks structured

        return NextResponse.json({ flashcards: mockCards });
    } catch (error) {
        console.error('Error generating flashcards:', error);
        return NextResponse.json(
            { error: 'Failed to generate flashcards.' },
            { status: 500 }
        );
    }
}
