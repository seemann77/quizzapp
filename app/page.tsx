import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="container">
      <section className="card stack">
        <div>
          <h1>KI Quiz App</h1>
          <p>
            Erstelle mit einem Prompt ein Quiz und lasse Teilnehmer per QR-Code direkt im Browser mitspielen.
          </p>
        </div>
        <div className="row">
          <Link className="button" href="/quiz/create">Quiz erstellen</Link>
        </div>
      </section>
    </main>
  );
}
