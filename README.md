# KI Quiz App

Next.js MVP für KI-generierte Quizze mit QR-Code-Teilnahme und Supabase-Speicherung.

## 1. Supabase Tabellen anlegen

In Supabase: SQL Editor öffnen und den Inhalt aus `SUPABASE_SETUP.sql` ausführen.

## 2. Environment Variables in Vercel setzen

- `OPENAI_API_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## 3. Deployment

Alle Dateien dieses Ordners direkt ins Root eines neuen GitHub-Repositories hochladen.
Dann neues Vercel-Projekt aus diesem Repository erstellen.

Vercel Einstellungen:

- Framework Preset: Next.js
- Build Command: leer oder `npm run build`
- Output Directory: leer
- Root Directory: leer

## Lokal starten

```bash
npm install
cp .env.example .env.local
npm run dev
```
