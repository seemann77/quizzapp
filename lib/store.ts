import { getSupabaseAdmin } from './supabase-admin';
import type { Quiz, Submission } from './types';

export async function saveQuiz(quiz: Quiz): Promise<void> {
  const supabaseAdmin = getSupabaseAdmin();
  const { error } = await supabaseAdmin.from('quizzes').insert({
    id: quiz.id,
    title: quiz.title,
    questions: quiz.questions,
    created_at: quiz.createdAt
  });

  if (error) throw new Error(`Quiz konnte nicht gespeichert werden: ${error.message}`);
}

export async function getQuiz(id: string): Promise<Quiz | null> {
  const supabaseAdmin = getSupabaseAdmin();
  const { data, error } = await supabaseAdmin
    .from('quizzes')
    .select('id,title,questions,created_at')
    .eq('id', id)
    .single();

  if (error) return null;

  return {
    id: data.id,
    title: data.title,
    questions: data.questions,
    createdAt: data.created_at
  };
}

export async function saveSubmission(submission: Submission): Promise<void> {
  const supabaseAdmin = getSupabaseAdmin();
  const { error } = await supabaseAdmin.from('submissions').insert({
    quiz_id: submission.quizId,
    participant_name: submission.participantName,
    answers: submission.answers,
    score: submission.score,
    submitted_at: submission.submittedAt
  });

  if (error) throw new Error(`Antwort konnte nicht gespeichert werden: ${error.message}`);
}

export async function getSubmissions(quizId: string): Promise<Submission[]> {
  const supabaseAdmin = getSupabaseAdmin();
  const { data, error } = await supabaseAdmin
    .from('submissions')
    .select('id,quiz_id,participant_name,answers,score,submitted_at')
    .eq('quiz_id', quizId)
    .order('score', { ascending: false })
    .order('submitted_at', { ascending: true });

  if (error || !data) return [];

  return data.map((item) => ({
    id: item.id,
    quizId: item.quiz_id,
    participantName: item.participant_name,
    answers: item.answers,
    score: item.score,
    submittedAt: item.submitted_at
  }));
}
