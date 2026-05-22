'use client';

import { FormEvent, useState } from 'react';
import type { Quiz } from '../../../lib/types';

export default function PlayClient({ quiz }: { quiz: Quiz }) {
  const [participantName, setParticipantName] = useState('');
  const [answers, setAnswers] = useState<number[]>(Array(quiz.questions.length).fill(-1));
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [error, setError] = useState('');

  function selectAnswer(questionIndex: number, optionIndex: number) {
    setAnswers((current) => current.map((value, index) => (index === questionIndex ? optionIndex : value)));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (answers.some((answer) => answer < 0)) {
        throw new Error('Bitte beantworte alle Fragen.');
      }

      const response = await fetch('/api/submit-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizId: quiz.id, participantName, answers })
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? 'Antwort konnte nicht gespeichert werden.');
      }

      setResult({ score: payload.score, total: payload.total });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unbekannter Fehler.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <section className="card stack">
        <div>
          <h1>{quiz.title}</h1>
          <p>Gib deinen Namen ein und beantworte die Fragen.</p>
        </div>

        {result ? (
          <div className="card stack">
            <h2>Abgegeben</h2>
            <p className="success">Du hast {result.score} von {result.total} Punkten erreicht.</p>
          </div>
        ) : (
          <form className="stack" onSubmit={submit}>
            <div>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                value={participantName}
                onChange={(event) => setParticipantName(event.target.value)}
                placeholder="Dein Name"
                required
              />
            </div>

            {quiz.questions.map((question, questionIndex) => (
              <div className="card stack" key={questionIndex}>
                <h3>{questionIndex + 1}. {question.question}</h3>
                <div className="stack">
                  {question.options.map((option, optionIndex) => (
                    <div
                      className={`option ${answers[questionIndex] === optionIndex ? 'selected' : ''}`}
                      key={optionIndex}
                      onClick={() => selectAnswer(questionIndex, optionIndex)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') selectAnswer(questionIndex, optionIndex);
                      }}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {error ? <p className="error">{error}</p> : null}
            <button type="submit" disabled={loading || !participantName.trim()}>
              {loading ? 'Wird gespeichert ...' : 'Antworten abgeben'}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
