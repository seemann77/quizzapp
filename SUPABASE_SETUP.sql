create table if not exists public.quizzes (
  id uuid primary key,
  title text not null,
  questions jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  participant_name text not null,
  answers jsonb not null,
  score integer not null,
  submitted_at timestamptz not null default now()
);

alter table public.quizzes enable row level security;
alter table public.submissions enable row level security;

-- Die App nutzt serverseitig den Supabase Service Role Key.
-- Deshalb sind für diese MVP-Version keine öffentlichen RLS-Policies nötig.
