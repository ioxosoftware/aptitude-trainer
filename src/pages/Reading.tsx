import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPassage, PASSAGES } from '../data/bank';
import { pickPassage } from '../lib/drill';
import { useStore } from '../store/useStore';
import { QuestionSession } from '../components/QuestionSession';

export default function Reading() {
  const [params] = useSearchParams();
  const [passage] = useState(() => getPassage(params.get('p') ?? '') ?? pickPassage(PASSAGES, useStore.getState().attempts));
  if (!passage) return <p>No passages yet.</p>;
  return <QuestionSession ids={passage.questions.map((q) => q.id)} mode="drill" title={passage.title} />;
}
