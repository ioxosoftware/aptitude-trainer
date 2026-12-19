import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { allSectionKeys, LESSONS, lessonById, loadLesson } from '../content/lessons';
import { unitById } from '../content/units';
import { TOPIC_LABELS, type MathTopic } from '../data/types';
import { sectionKey, type Lesson } from '../lib/lessons/parse';
import { useStore } from '../store/useStore';
import { LessonBlocks } from '../components/LessonBlocks';
import { MathText } from '../components/MathText';
import { ProgressBar } from '../components/Progress';
import { Button, Card, LinkButton } from '../components/ui';

function ReadToggle({ read, onToggle, compact }: { read: boolean; onToggle: () => void; compact?: boolean }) {
  if (compact)
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={read}
        aria-label={read ? 'Marked as read. Tap to unmark' : 'Mark as read'}
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-lg font-bold ${
          read ? 'border-green-600 bg-green-600 text-white' : 'border-slate-300 text-transparent hover:border-green-600 dark:border-slate-600'
        }`}
      >
        ✓
      </button>
    );
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={read}
      className={`mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold transition ${
        read ? 'bg-green-50 text-green-800 ring-1 ring-green-600 dark:bg-green-950 dark:text-green-200' : 'bg-blue-700 text-white hover:bg-blue-800'
      }`}
    >
      {read ? '✓ Read — tap to unmark' : 'Mark section as read'}
    </button>
  );
}

export default function LessonPage() {
  const { lessonId = '' } = useParams();
  const { hash } = useLocation();
  const lesson = lessonById(lessonId);
  const read = useStore((s) => s.readSections);
  const setRead = useStore((s) => s.setSectionRead);
  const setLast = useStore((s) => s.setLastLesson);
  const [full, setFull] = useState<Lesson | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let live = true;
    setFull(null);
    setLoadError(false);
    if (lesson) loadLesson(lesson).then((l) => live && setFull(l), () => live && setLoadError(true));
    return () => {
      live = false;
    };
  }, [lesson]);

  useEffect(() => {
    if (lesson) setLast(lesson.id);
  }, [lesson, setLast]);

  useEffect(() => {
    if (!full) return;
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0 });
  }, [hash, full]);

  if (!lesson) return <p>Lesson not found. <Link to="/" className="underline">Back to the course</Link></p>;

  const idx = LESSONS.indexOf(lesson);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const unit = unitById(lesson.unit);
  const keys = allSectionKeys(lesson);
  const doneCount = keys.filter((k) => read[k]).length;
  const allDone = doneCount === keys.length;

  function toggle(sectionId: string, advance: boolean) {
    const k = sectionKey(lesson!.id, sectionId);
    const nowRead = !read[k];
    setRead([k], nowRead);
    if (nowRead && advance) {
      const i = lesson!.sections.findIndex((s) => s.id === sectionId);
      const nextUnread = lesson!.sections.slice(i + 1).find((s) => !read[sectionKey(lesson!.id, s.id)]);
      const target = nextUnread ? document.getElementById(nextUnread.id) : document.getElementById('lesson-end');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const practiceTo =
    lesson.practice === 'reading' ? '/reading' : lesson.practice ? `/drill?topic=${lesson.practice}&difficulty=any&count=10` : null;
  const practiceLabel = lesson.practice === 'reading' ? 'a reading passage' : lesson.practice ? TOPIC_LABELS[lesson.practice as MathTopic] : '';

  return (
    <article className="mx-auto max-w-2xl space-y-4">
      <header>
        <Link to="/" className="text-sm font-medium text-blue-700 dark:text-blue-300">‹ {unit?.title ?? 'Course'}</Link>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">{lesson.title}</h1>
        <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
          {lesson.minutes} min · {doneCount} of {keys.length} sections read
        </p>
        <ProgressBar value={doneCount / keys.length} label="Lesson progress" />
      </header>

      <Card>
        <h2 className="mb-2 text-sm font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">In this lesson</h2>
        <ol className="space-y-1">
          {lesson.sections.map((s) => {
            const r = !!read[sectionKey(lesson.id, s.id)];
            return (
              <li key={s.id} className="flex items-center gap-2">
                <ReadToggle compact read={r} onToggle={() => toggle(s.id, false)} />
                <a href={`#${s.id}`} className={`flex-1 py-2 ${r ? 'text-slate-500 dark:text-slate-400' : ''}`}>
                  <MathText text={s.title} />
                </a>
              </li>
            );
          })}
        </ol>
        {full && full.intro.length > 0 && (
          <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
            <LessonBlocks blocks={full.intro} />
          </div>
        )}
      </Card>

      {loadError && <Card>Couldn't load this lesson. Check your connection and reload.</Card>}
      {!full && !loadError && <p className="p-4 text-slate-500">Loading lesson…</p>}
      {full?.sections.map((s, i) => {
        const r = !!read[sectionKey(lesson.id, s.id)];
        return (
          <section key={s.id} id={s.id} className="scroll-mt-4" aria-labelledby={`h-${s.id}`}>
            <Card className={r ? 'ring-green-600/40 dark:ring-green-700/50' : ''}>
              <div className="mb-3 flex items-start gap-3">
                <h2 id={`h-${s.id}`} className="flex-1 text-xl font-bold leading-snug">
                  <span className="mr-2 text-slate-500 dark:text-slate-400">{i + 1}.</span>
                  <MathText text={s.title} />
                </h2>
                <ReadToggle compact read={r} onToggle={() => toggle(s.id, false)} />
              </div>
              <LessonBlocks blocks={s.blocks} />
              <ReadToggle read={r} onToggle={() => toggle(s.id, true)} />
            </Card>
          </section>
        );
      })}

      <div id="lesson-end" className="scroll-mt-4 space-y-3">
        <Card className="space-y-3">
          {allDone ? (
            <p className="text-center font-semibold text-green-700 dark:text-green-400">✓ Lesson complete</p>
          ) : (
            <Button variant="secondary" className="w-full" onClick={() => setRead(keys, true)}>Mark whole lesson as read</Button>
          )}
          {practiceTo && <LinkButton to={practiceTo} className="w-full">Practice this topic: {practiceLabel}</LinkButton>}
          {allDone && (
            <button type="button" className="w-full text-sm text-slate-600 underline dark:text-slate-400" onClick={() => setRead(keys, false)}>
              Reset this lesson to unread
            </button>
          )}
        </Card>
        <nav className="grid grid-cols-2 gap-2" aria-label="Lesson navigation">
          {prev ? (
            <Link to={`/learn/${prev.id}`} className="rounded-xl p-3 text-sm ring-1 ring-slate-300 dark:ring-slate-700">
              <span className="block text-xs text-slate-500 dark:text-slate-400">‹ Previous</span>
              {prev.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/learn/${next.id}`} className="rounded-xl p-3 text-right text-sm ring-1 ring-slate-300 dark:ring-slate-700">
              <span className="block text-xs text-slate-500 dark:text-slate-400">Next ›</span>
              {next.title}
            </Link>
          ) : <span />}
        </nav>
      </div>
    </article>
  );
}
