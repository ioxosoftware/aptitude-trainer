import { useMemo } from 'react';
import { ArrowRightIcon, CalendarClockIcon, ChevronRightIcon, ClockIcon, FlameIcon } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { Link } from 'react-router-dom';
import { getQuestion } from '../data/bank';
import { nextUnreadLesson } from '../content/lessons';
import { dayKey } from '../lib/dates';
import { dueCards } from '../lib/leitner';
import { todaysPlan, type PlanItem } from '../lib/plan';
import { daysUntil, minutesStudiedOn, statsBySkill, statsByTopic, studyStreak, weakestTopics } from '../lib/stats';
import { useStore } from '../store/useStore';
import { Card, LinkButton, PageTitle } from '../components/ui';

function linkFor(item: PlanItem): string | null {
  switch (item.kind) {
    case 'lesson': return `/learn/${item.lessonId}`;
    case 'warmup': return '/warmup';
    case 'drill': return `/drill?topic=${item.topic}&difficulty=any&count=${item.count}`;
    case 'reading': return '/reading';
    case 'review': return '/review';
    case 'mock': return '/mock';
    default: return null;
  }
}

export default function Today() {
  const attempts = useStore((s) => s.attempts);
  const reviews = useStore((s) => s.reviews);
  const mocks = useStore((s) => s.mocks);
  const settings = useStore((s) => s.settings);
  const active = useStore((s) => s.activeMock);
  const readSections = useStore((s) => s.readSections);
  const now = useMemo(() => new Date(), []);

  const plan = useMemo(() => {
    const topics = statsByTopic(attempts, getQuestion);
    const skills = Object.values(statsBySkill(attempts, getQuestion));
    const rAttempts = skills.reduce((s, x) => s + x.attempts, 0);
    const rCorrect = skills.reduce((s, x) => s + x.correct, 0);
    const mathVals = Object.values(topics).filter((t) => t.attempts > 0);
    const mathAcc = mathVals.reduce((s, x) => s + x.correct, 0) / Math.max(1, mathVals.reduce((s, x) => s + x.attempts, 0));
    const readingIsWeak = rAttempts < 6 || rCorrect / rAttempts < Math.min(0.75, mathAcc);
    return todaysPlan({
      now,
      testDate: settings.testDate,
      dailyMinutes: settings.dailyMinutes,
      weakTopics: weakestTopics(topics, 2),
      readingIsWeak,
      reviewsDue: dueCards(reviews, now).length,
      lastMockAt: mocks.at(-1)?.at,
      studyDays: new Set(attempts.map((a) => dayKey(a.at))).size,
      nextLesson: (() => { const l = nextUnreadLesson(readSections); return l && { id: l.id, title: l.title, minutes: l.minutes }; })(),
    });
  }, [attempts, reviews, mocks, settings, now, readSections]);

  const left = daysUntil(settings.testDate, now);
  const streak = studyStreak(attempts, now);
  const minutesToday = Math.round(minutesStudiedOn(attempts, dayKey(now)));

  return (
    <div className="space-y-4">
      <PageTitle sub={now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}>Today's plan</PageTitle>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-6">
      <aside className="space-y-4 lg:col-start-2 lg:row-start-1">
      <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
        <StatCard label="Test in" icon={CalendarClockIcon} value={<span data-testid="days-left">{left ?? '—'}</span>} hint={left === null ? 'Set the date under More' : 'days'} />
        <StatCard label="Streak" icon={FlameIcon} value={streak} hint="days in a row" />
        <StatCard label="Today" icon={ClockIcon} value={<>{minutesToday}<span className="text-base font-normal text-muted-foreground">/{settings.dailyMinutes}</span></>} hint="minutes studied" />
      </div>

      </aside>
      <div className="space-y-4 lg:col-start-1 lg:row-start-1">
      {active && (
        <LinkButton to="/mock/run" className="w-full bg-warning text-background hover:bg-warning/90">Resume mock exam in progress <ArrowRightIcon aria-hidden /></LinkButton>
      )}

      <Card>
        <h2 className="mb-3 text-lg font-bold">Do these in order</h2>
        <ol className="space-y-2">
          {plan.map((item, i) => {
            const to = linkFor(item);
            const body = (
              <>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-foreground">{i + 1}</span>
                <span className="flex-1">{item.label}</span>
                {item.minutes > 0 && <span className="text-xs text-muted-foreground">~{item.minutes} min</span>}
                {to && <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground" />}
              </>
            );
            return (
              <li key={i}>
                {to ? (
                  <Link to={to} className="flex min-h-14 items-center gap-3 rounded-xl px-2 ring-1 ring-border hover:bg-muted">{body}</Link>
                ) : (
                  <div className="flex min-h-14 items-center gap-3 px-2">{body}</div>
                )}
              </li>
            );
          })}
        </ol>
      </Card>
      </div>
      </div>
      {attempts.length === 0 && (
        <Card className="text-sm">
          <p className="font-semibold">Welcome, Rene</p>
          <p className="mt-1 text-muted-foreground">
            The test has two parts: 33 algebra questions in 46 minutes (no calculator) and 36 reading questions in 51 minutes. Start with the lessons in the Learn tab. The plan always puts your next unread lesson first, then practice. When your test-date email arrives, set it under More.
          </p>
        </Card>
      )}
    </div>
  );
}
