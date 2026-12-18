import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MATH } from '../data/bank';
import { MATH_TOPICS, TOPIC_LABELS, type MathTopic } from '../data/types';
import { pickDrill } from '../lib/drill';
import { useStore } from '../store/useStore';
import { QuestionSession } from '../components/QuestionSession';

export default function Drill() {
  const [params] = useSearchParams();
  const rawTopic = params.get('topic') ?? 'mixed';
  const topic: MathTopic | 'mixed' = (MATH_TOPICS as readonly string[]).includes(rawTopic) ? (rawTopic as MathTopic) : 'mixed';
  const d = params.get('difficulty');
  const difficulty = d === '1' || d === '2' || d === '3' ? (Number(d) as 1 | 2 | 3) : 'any';
  const count = Number(params.get('count')) === 20 ? 20 : 10;
  // Freeze the selection for this session (not re-picked as attempts change).
  const [ids] = useState(() => pickDrill(MATH, { topic, difficulty, count }, useStore.getState().attempts).map((q) => q.id));
  const title = topic === 'mixed' ? 'Mixed drill' : TOPIC_LABELS[topic];
  return <QuestionSession key={params.toString()} ids={ids} mode="drill" title={title} />;
}
