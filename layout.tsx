import { notFound } from 'next/navigation';
import { getQuiz } from '../../../lib/store';
import PlayClient from './play-client';

export const dynamic = 'force-dynamic';

export default async function PlayPage({ params }: { params: { id: string } }) {
  const quiz = await getQuiz(params.id);

  if (!quiz) notFound();

  return <PlayClient quiz={quiz} />;
}
