import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KI Quiz App',
  description: 'Erstelle KI-Quizze und lasse Teilnehmer per QR-Code mitmachen.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
