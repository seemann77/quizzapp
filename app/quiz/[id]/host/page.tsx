import { notFound } from 'next/navigation';
import { getQuiz, getSubmissions } from '../../../../lib/store';
import HostClient from './host-client';

export const dynamic = 'force-dynamic';

export default async function HostPage({ params }: { params: { id: string } }) {
  const quiz = await getQuiz(params.id);

  if (!quiz) notFound();

  const submissions = await getSubmissions(params.id);

  return <HostClient quiz={quiz} submissions={submissions} />;
}
