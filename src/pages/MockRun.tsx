import { useCallback, useEffect, useRef, useState } from 'react';
import { AlarmClockIcon, ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, FlagIcon } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { getPassage, getQuestion } from '../data/bank';
import { choiceFromKey, useKeys } from '../hooks/useKeys';
import { useNow } from '../hooks/useNow';
import { formatClock } from '../lib/dates';
import { MOCK, paceDelta } from '../lib/mock';
import { finalizeMock, readingIds, sectionLimit } from '../lib/mockSession';
import { useStore } from '../store/useStore';
import { ChoiceList } from '../components/ChoiceList';
import { MathText } from '../components/MathText';
import { Navigator } from '../components/Navigator';
import { PassageView } from '../components/PassageView';
import { Button, Card } from '../components/ui';

const WARN_AT = [10 * 60_000, 5 * 60_000];

export default function MockRun() {
  const session = useStore((s) => s.activeMock);
  const update = useStore((s) => s.updateActiveMock);
  const finishMock = useStore((s) => s.finishMock);
  const navigate = useNavigate();
  const now = useNow(500);
  const [current, setCurrent] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const warned = useRef(new Set<string>());
  const enteredAt = useRef(Date.now());
  const finishedId = useRef<string | null>(null);

  const phase = session?.phase;
  const ids = !session ? [] : phase === 'math' ? session.mathIds : phase === 'reading' ? readingIds(session) : [];
  const id = ids[current];

  const flush = useCallback(() => {
    const t = Date.now();
    const delta = t - enteredAt.current;
    enteredAt.current = t;
    if (!id) return;
    update((m) => ({ ...m, timeSpent: { ...m.timeSpent, [id]: (m.timeSpent[id] ?? 0) + delta } }));
  }, [id, update]);

  const go = useCallback(
    (i: number) => {
      if (i < 0 || i >= ids.length || i === current) return;
      flush();
      setCurrent(i);
      setShowGrid(false);
      window.scrollTo({ top: 0 });
    },
    [ids.length, current, flush],
  );

  const submitSection = useCallback(() => {
    if (!session) return;
    flush();
    setConfirming(false);
    setCurrent(0);
    const t = Date.now();
    if (session.phase === 'math') {
      update((m) => ({ ...m, phase: 'break', mathEndedAt: t, phaseStartedAt: t }));
    } else if (session.phase === 'reading') {
      const latest = useStore.getState().activeMock!;
      const { record, attempts } = finalizeMock({ ...latest, phase: 'done', readingEndedAt: t }, getQuestion, t);
      finishedId.current = record.id;
      finishMock(record, attempts);
      navigate(`/mock/results/${record.id}`, { replace: true });
    }
  }, [session, flush, update, finishMock, navigate]);

  const startReading = useCallback(() => {
    const t = Date.now();
    enteredAt.current = t;
    update((m) => ({ ...m, phase: 'reading', phaseStartedAt: t }));
  }, [update]);

  const limit = phase === 'math' || phase === 'reading' ? sectionLimit(phase) : MOCK.breakMs;
  const elapsed = session ? now - session.phaseStartedAt : 0;
  const left = limit - elapsed;

  // auto-submit / auto-advance at zero, and 10/5-minute warnings
  useEffect(() => {
    if (!session) return;
    if (left <= 0) {
      if (session.phase === 'break') startReading();
      else submitSection();
      return;
    }
    if (session.phase === 'break') return;
    for (const w of WARN_AT) {
      const key = `${session.phase}-${w}`;
      if (left <= w && !warned.current.has(key)) {
        warned.current.add(key);
        setWarning(`${w / 60_000} minutes left in this section`);
        setTimeout(() => setWarning(null), 6000);
      }
    }
  }, [left, session, submitSection, startReading]);

  useKeys((e) => {
    if (!session || !id || confirming) return;
    const c = choiceFromKey(e.key);
    if (c !== null) update((m) => ({ ...m, answers: { ...m.answers, [id]: c } }));
    else if (e.key === 'ArrowRight') go(current + 1);
    else if (e.key === 'ArrowLeft') go(current - 1);
    else if (e.key.toLowerCase() === 'f') toggleFlag();
  }, phase === 'math' || phase === 'reading');

  if (!session) return <Navigate to={finishedId.current ? `/mock/results/${finishedId.current}` : '/mock'} replace />;

  function toggleFlag() {
    update((m) => ({ ...m, flagged: m.flagged.includes(id) ? m.flagged.filter((f) => f !== id) : [...m.flagged, id] }));
  }

  if (session.phase === 'break') {
    return (
      <div className="mx-auto max-w-md space-y-4 pt-8 text-center">
        <h1 className="text-2xl font-bold">Math section complete</h1>
        <p className="text-muted-foreground">Take a short break: stand up, drink water, breathe. Reading starts automatically when the break ends.</p>
        <p className="font-mono text-5xl font-bold tabular-nums" aria-label="break time left">{formatClock(left)}</p>
        <Button className="w-full" onClick={startReading}>Start reading section now</Button>
        <p className="text-xs text-muted-foreground">You can't go back to math once reading starts.</p>
      </div>
    );
  }

  const q = getQuestion(id);
  if (!q) return <p>Question missing.</p>;
  const answered = ids.filter((x) => session.answers[x] != null).length;
  const behind = paceDelta(answered, ids.length, elapsed, limit);
  const passage = q.section === 'reading' ? getPassage(session.readingBlocks.find((b) => b.questionIds.includes(id))!.passageId) : undefined;
  const isFlagged = session.flagged.includes(id);
  const sectionName = session.phase === 'math' ? 'Algebra & Functions' : 'Reading Comprehension';

  return (
    <div className="space-y-3">
      <div className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-2 border-b border-border bg-background/90 px-4 py-2 backdrop-blur">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{sectionName}</p>
          <p className={`text-xs ${behind > 0 ? 'text-warning' : 'text-success'}`} data-testid="pace">
            {behind > 0 ? `Behind by ${behind} question${behind > 1 ? 's' : ''}` : 'On pace'} · {answered}/{ids.length} answered
          </p>
        </div>
        <span
          className={`font-mono text-2xl font-bold tabular-nums ${left <= 5 * 60_000 ? 'text-error' : left <= 10 * 60_000 ? 'text-warning' : ''}`}
          data-testid="countdown"
          aria-label="time left"
        >
          {formatClock(left)}
        </span>
      </div>

      {warning && (
        <div role="alert" className="rounded-xl bg-warning/10 p-3 text-center font-semibold text-warning dark:text-warning">
          <AlarmClockIcon className="mr-1.5 inline size-4 align-[-3px]" aria-hidden />{warning}
        </div>
      )}

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-6">
      <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Button variant="secondary" className="lg:hidden" onClick={() => setShowGrid((s) => !s)} aria-expanded={showGrid}>
          Q {current + 1} of {ids.length} <ChevronDownIcon aria-hidden />
        </Button>
        <span className="hidden text-lg font-semibold lg:inline">Question {current + 1} of {ids.length}</span>
        <Button variant={isFlagged ? 'primary' : 'secondary'} onClick={toggleFlag} aria-pressed={isFlagged}>
          <FlagIcon className={isFlagged ? 'fill-current' : ''} aria-hidden /> {isFlagged ? 'Flagged' : 'Flag'}
        </Button>
      </div>
      {showGrid && (
        <Card className="lg:hidden">
          <Navigator ids={ids} current={current} answers={session.answers} flagged={session.flagged} onJump={go} />
        </Card>
      )}

      <div className={passage ? 'grid gap-3 md:grid-cols-2' : 'lg:mx-auto lg:max-w-3xl'}>
        {passage && (
          <Card className="max-h-[40vh] overflow-y-auto md:sticky md:top-20 md:max-h-[calc(100vh-7rem)]">
            <PassageView passage={passage} />
          </Card>
        )}
        <Card>
          <div className="mb-4 text-lg leading-relaxed" data-testid="prompt">
            <MathText text={q.prompt} />
          </div>
          <ChoiceList
            choices={q.choices}
            selected={session.answers[id] ?? null}
            onSelect={(i) => update((m) => ({ ...m, answers: { ...m.answers, [id]: i } }))}
          />
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={() => go(current - 1)} disabled={current === 0}><ArrowLeftIcon aria-hidden /> Prev</Button>
        {current < ids.length - 1 ? (
          <Button onClick={() => go(current + 1)}>Next <ArrowRightIcon aria-hidden /></Button>
        ) : (
          <Button onClick={() => setConfirming(true)}>Finish section</Button>
        )}
      </div>
      <Button variant="ghost" className="w-full" onClick={() => setConfirming(true)}>Submit {session.phase} section…</Button>
      </div>
      <aside className="hidden space-y-3 lg:sticky lg:top-20 lg:block">
        <Card>
          <h2 className="mb-3 text-sm font-bold tracking-wide text-muted-foreground uppercase dark:text-muted-foreground">Questions</h2>
          <Navigator ids={ids} current={current} answers={session.answers} flagged={session.flagged} onJump={go} columns="grid-cols-6" />
          <p className="mt-3 text-xs text-muted-foreground">Filled = answered · flag = flagged</p>
        </Card>
        <p className="text-xs text-muted-foreground">
          Keys: <kbd className="font-mono">1–4</kbd>/<kbd className="font-mono">A–D</kbd> answer · <kbd className="font-mono">F</kbd> flag · <kbd className="font-mono">← →</kbd> move
        </p>
      </aside>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <Card className="w-full max-w-sm">
            <h2 id="confirm-title" className="text-lg font-bold">Submit this section?</h2>
            <p className="mt-2 text-sm">
              {ids.length - answered > 0 ? `${ids.length - answered} unanswered — there's no penalty for guessing, so fill them in. ` : 'All questions answered. '}
              {session.flagged.length > 0 && `${session.flagged.length} flagged. `}
              {session.phase === 'math' ? "You can't come back to math after this." : 'This ends the exam.'}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirming(false)}>Keep working</Button>
              <Button onClick={submitSection}>Submit</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
