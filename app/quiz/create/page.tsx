'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateQuizPage() {
  const router = useRouter();
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, count })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? 'Quiz konnte nicht erstellt werden.');
      }

      router.push(`/quiz/${payload.quiz.id}/host`);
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
          <h1>Quiz erstellen</h1>
          <p>Beschreibe Thema, Zielgruppe und Schwierigkeitsgrad. Die KI erstellt Multiple-Choice-Fragen.</p>
        </div>

        <form className="stack" onSubmit={onSubmit}>
          <div>
            <label htmlFor="topic">Prompt</label>
            <textarea
              id="topic"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Beispiel: Erstelle ein Quiz über das Sonnensystem für Klasse 6."
              required
            />
          </div>

          <div>
            <label htmlFor="count">Anzahl Fragen</label>
            <select id="count" value={count} onChange={(event) => setCount(Number(event.target.value))}>
              {[3, 5, 8, 10].map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </div>

          {error ? <p className="error">{error}</p> : null}

          <button type="submit" disabled={loading || !topic.trim()}>
            {loading ? 'Quiz wird erstellt ...' : 'Quiz erstellen'}
          </button>
        </form>
      </section>
    </main>
  );
}
