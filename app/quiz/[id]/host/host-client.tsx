'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Quiz, Submission } from '../../../../lib/types';

export default function HostClient({ quiz, submissions }: { quiz: Quiz; submissions: Submission[] }) {
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const playUrl = useMemo(() => (origin ? `${origin}/play/${quiz.id}` : ''), [origin, quiz.id]);
  const qrUrl = playUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(playUrl)}`
    : '';

  return (
    <main className="container">
      <section className="card stack">
        <div>
          <h1>{quiz.title}</h1>
          <p>Teilnehmer scannen den QR-Code oder öffnen den Link.</p>
        </div>

        <div className="grid">
          <div className="card stack">
            <h2>Teilnahme</h2>
            {qrUrl ? <img className="qr" src={qrUrl} alt="QR-Code zur Teilnahme" /> : null}
            {playUrl ? <a className="button" href={playUrl} target="_blank" rel="noreferrer">Teilnehmer-Link öffnen</a> : null}
            {playUrl ? <p className="small muted">{playUrl}</p> : null}
          </div>

          <div className="card stack">
            <h2>Ergebnisse</h2>
            <p>Aktualisiere die Seite, um neue Abgaben zu sehen.</p>
            <button type="button" onClick={() => window.location.reload()}>Ergebnisse aktualisieren</button>
          </div>
        </div>

        <div className="card stack">
          <h2>Ranking</h2>
          {submissions.length === 0 ? (
            <p>Noch keine Abgaben.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Rang</th>
                  <th>Name</th>
                  <th>Punkte</th>
                  <th>Zeit</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission, index) => (
                  <tr key={`${submission.participantName}-${submission.submittedAt}`}>
                    <td>{index + 1}</td>
                    <td>{submission.participantName}</td>
                    <td>{submission.score} / {quiz.questions.length}</td>
                    <td>{new Date(submission.submittedAt).toLocaleString('de-DE')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </main>
  );
}
