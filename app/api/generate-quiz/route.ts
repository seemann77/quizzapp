import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { randomUUID } from 'crypto';
import { saveQuiz } from '../../../lib/store';
import type { Question, Quiz } from '../../../lib/types';

export const runtime = 'nodejs';

function fallbackQuestions(topic: string, count: number): Question[] {
  return Array.from({ length: count }, (_, index) => ({
    question: `Beispielfrage ${index + 1} zu: ${topic}`,
    options: ['Antwort A', 'Antwort B', 'Antwort C', 'Antwort D'],
    correctIndex: 0
  }));
}

function normalizeQuestions(input: unknown, count: number, topic: string): Question[] {
  if (!Array.isArray(input)) return fallbackQuestions(topic, count);

  const questions = input
    .map((item) => {
      const candidate = item as Partial<Question>;
      const options = Array.isArray(candidate.options) ? candidate.options.map(String).slice(0, 4) : [];
      const correctIndex = Number(candidate.correctIndex);

      if (!candidate.question || options.length !== 4 || !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
        return null;
      }

      return {
        question: String(candidate.question),
        options,
        correctIndex
      } satisfies Question;
    })
    .filter((item): item is Question => item !== null)
    .slice(0, count);

  return questions.length > 0 ? questions : fallbackQuestions(topic, count);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const topic = String(body.topic ?? '').trim();
    const count = Math.min(Math.max(Number(body.count ?? 5), 3), 10);

    if (!topic) {
      return NextResponse.json({ error: 'Bitte gib einen Prompt ein.' }, { status: 400 });
    }

    let title = topic.slice(0, 80);
    let questions: Question[] = fallbackQuestions(topic, count);

    if (process.env.OPENAI_API_KEY) {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'Du erstellst valide JSON-Quizze auf Deutsch. Antworte ausschließlich als JSON-Objekt mit title und questions. Jede Frage hat question, options mit exakt 4 Strings und correctIndex von 0 bis 3.'
          },
          {
            role: 'user',
            content: `Erstelle ein Multiple-Choice-Quiz mit genau ${count} Fragen. Prompt: ${topic}`
          }
        ]
      });

      const raw = completion.choices[0]?.message?.content ?? '{}';
      const parsed = JSON.parse(raw) as { title?: unknown; questions?: unknown };
      title = typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : title;
      questions = normalizeQuestions(parsed.questions, count, topic);
    }

    const quiz: Quiz = {
      id: randomUUID(),
      title,
      questions,
      createdAt: new Date().toISOString()
    };

    await saveQuiz(quiz);

    return NextResponse.json({ quiz });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unbekannter Fehler.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
