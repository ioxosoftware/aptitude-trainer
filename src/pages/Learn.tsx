import { Link } from 'react-router-dom';
import { ChevronRightIcon, PartyPopperIcon } from 'lucide-react';
import { LESSONS, lessonById, lessonsInUnit, nextUnreadLesson, TOTAL_SECTIONS } from '../content/lessons';
import { UNITS } from '../content/units';
import { sectionKey } from '../lib/lessons/parse';
import type { LessonSummary } from '../content/lessons';
import { useStore } from '../store/useStore';
import { ProgressBar, StatusDot } from '../components/Progress';
import { Card, LinkButton, PageTitle } from '../components/ui';
import { Badge } from '@/components/ui/badge';

const readCount = (l: LessonSummary, read: Record<string, string>) => l.sections.filter((s) => read[sectionKey(l.id, s.id)]).length;

/** Headings may contain $math$; show it as plain text here so the overview doesn't need KaTeX. */
const plain = (t: string) => t.replace(/\$([^$]*)\$/g, (_, m: string) => m.replace(/\\[a-z]+/g, '').replace(/[{}]/g, ''));

export default function Learn() {
  const read = useStore((s) => s.readSections);
  const lastLessonId = useStore((s) => s.lastLessonId);
  const doneSections = LESSONS.reduce((n, l) => n + readCount(l, read), 0);
  const last = lastLessonId ? lessonById(lastLessonId) : undefined;
  // Resume the last lesson only if it was started (some, not all, sections read); otherwise the next unread in course order.
  const lastInProgress = last && readCount(last, read) > 0 && readCount(last, read) < last.sections.length;
  const current = lastInProgress ? last : nextUnreadLesson(read);
  const nextSection = current?.sections.find((s) => !read[sectionKey(current.id, s.id)]);
  const doneLessons = LESSONS.filter((l) => readCount(l, read) === l.sections.length).length;

  return (
    <div className="space-y-4">
      <PageTitle sub={`${doneLessons} of ${LESSONS.length} lessons done · ${doneSections} of ${TOTAL_SECTIONS} sections read`}>Course</PageTitle>
      <div className="lg:hidden">
        <ProgressBar value={TOTAL_SECTIONS ? doneSections / TOTAL_SECTIONS : 0} label="Course progress" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-6">
      <aside className="space-y-4 lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1">

      {current ? (
        <Card className="border-foreground/25 shadow-sm">
          <p className="text-xs font-bold tracking-wide text-foreground uppercase">{readCount(current, read) ? 'Continue' : 'Up next'}</p>
          <h2 className="mt-1 text-xl font-bold">{current.title}</h2>
          <p className="text-sm text-muted-foreground">
            {UNITS.find((u) => u.id === current.unit)?.title} · {current.minutes} min
            {nextSection && <> · next: {plain(nextSection.title)}</>}
          </p>
          <LinkButton to={`/learn/${current.id}${nextSection && readCount(current, read) ? `#${nextSection.id}` : ''}`} className="mt-3 w-full">
            {readCount(current, read) ? 'Continue reading' : 'Start lesson'}
          </LinkButton>
        </Card>
      ) : (
        <Card className="text-center">
          <p className="flex items-center justify-center gap-2 text-lg font-semibold"><PartyPopperIcon className="size-5" aria-hidden /> You've read the whole course.</p>
          <p className="text-sm text-muted-foreground">Keep sharp with drills and mock exams in Practice.</p>
        </Card>
      )}
        <Card className="hidden lg:block">
          <h2 className="mb-3 font-bold">Your progress</h2>
          <ProgressBar value={TOTAL_SECTIONS ? doneSections / TOTAL_SECTIONS : 0} label="Course progress" />
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div><dt className="text-muted-foreground">Lessons done</dt><dd className="text-2xl font-bold">{doneLessons}<span className="text-sm font-normal text-muted-foreground">/{LESSONS.length}</span></dd></div>
            <div><dt className="text-muted-foreground">Sections read</dt><dd className="text-2xl font-bold">{doneSections}<span className="text-sm font-normal text-muted-foreground">/{TOTAL_SECTIONS}</span></dd></div>
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">Work through the units in order; each builds on the last. The reading unit can be mixed in any time.</p>
        </Card>
      </aside>

      <ol className="space-y-3 lg:col-start-1 lg:row-start-1">
        {UNITS.map((u, ui) => {
          const lessons = lessonsInUnit(u.id);
          if (!lessons.length) return null;
          const total = lessons.reduce((n, l) => n + l.sections.length, 0);
          const done = lessons.reduce((n, l) => n + readCount(l, read), 0);
          const open = current?.unit === u.id || (done > 0 && done < total);
          return (
            <li key={u.id}>
              <details open={open} className="group rounded-2xl bg-card shadow-sm ring-1 ring-border">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 p-4">
                  <StatusDot read={done} total={total} />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-muted-foreground">Unit {ui + 1}</p>
                    <p className="font-bold leading-tight">{u.title}</p>
                    <p className="text-sm text-muted-foreground">{u.blurb}</p>
                  </div>
                  <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground transition group-open:rotate-90" />
                </summary>
                <ul className="border-t border-border px-2 pb-2">
                  {lessons.map((l) => (
                    <li key={l.id}>
                      <Link to={`/learn/${l.id}`} className="flex min-h-14 items-center gap-3 rounded-xl px-2 py-2 hover:bg-muted">
                        <StatusDot read={readCount(l, read)} total={l.sections.length} />
                        <span className="flex-1">{l.title}</span>
                        {l.id.endsWith('-review') && <Badge variant="outline">Review</Badge>}
                        <span className="text-xs text-muted-foreground">{l.minutes} min</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
      </div>
    </div>
  );
}
