import { NextRequest, NextResponse } from 'next/server';
import { getQuiz, saveSubmission } from '../../../lib/store';
import type { Submission } from '../../../lib/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const quizId = String(body.quizId ?? '');
    const participantName = String(body.participantName ?? '').trim().slice(0, 80);
    const answers = Array.isArray(body.answers) ? body.answers.map(Number) : [];

    if (!quizId || !participantName) {
      return NextResponse.json({ error: 'Quiz-ID und Name sind erforderlich.' }, { status: 400 });
    }

    const quiz = await getQuiz(quizId);
    if (!quiz) {
      return NextResponse.json({ error: 'Quiz nicht gefunden.' }, { status: 404 });
    }

    const score = quiz.questions.reduce((total, question, index) => {
      return total + (answers[index] === question.correctIndex ? 1 : 0);
    }, 0);

    const submission: Submission = {
      quizId,
      participantName,
      answers,
      score,
      submittedAt: new Date().toISOString()
    };

    await saveSubmission(submission);

    return NextResponse.json({ score, total: quiz.questions.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unbekannter Fehler.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
