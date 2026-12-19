import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useKeys } from '../hooks/useKeys';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ChevronLeftIcon, CircleCheckIcon } from 'lucide-react';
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
 read ? 'border-success bg-success text-background' : 'border-border text-transparent hover:border-success'
        }`}
      >
        <CheckIcon className="size-[60%]" strokeWidth={3} aria-hidden />
      </button>
    );
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={read}
      className={`mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold transition ${
 read ? 'bg-success/10 text-success ring-1 ring-success' : 'bg-primary text-primary-foreground hover:bg-primary/90'
      }`}
    >
      {read ? <><CheckIcon aria-hidden /> Read — tap to unmark</> : 'Mark section as read'}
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
  const [activeId, setActiveId] = useState<string | null>(null);
  const navigate = useNavigate();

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

  // Scroll-spy: which section is currently being read (drives the desktop contents highlight and the M shortcut).
  useEffect(() => {
    if (!full) return;
    const els = full.sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    els.forEach((e) => obs.observe(e));
    setActiveId(els[0]?.id ?? null);
    return () => obs.disconnect();
  }, [full]);

  useKeys((e) => {
    if (!lesson || !full) return;
    const ids = full.sections.map((s) => s.id);
    const i = activeId ? ids.indexOf(activeId) : -1;
    const k = e.key.toLowerCase();
    if (k === 'j' || k === 'k') {
      const target = ids[Math.max(0, Math.min(ids.length - 1, i + (k === 'j' ? 1 : -1)))];
      setActiveId(target); // update now; the scroll-spy catches up when the smooth scroll lands
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (k === 'm' && activeId) {
      const wasRead = !!read[sectionKey(lesson.id, activeId)];
      toggle(activeId, true);
      if (!wasRead) {
        const nextUnread = ids.slice(i + 1).find((id) => !read[sectionKey(lesson.id, id)]);
        if (nextUnread) setActiveId(nextUnread);
      }
    } else if (e.key === ']' && next) navigate(`/learn/${next.id}`);
    else if (e.key === '[' && prev) navigate(`/learn/${prev.id}`);
  });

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

  const desktopToc = (
    <aside className="hidden lg:block">
      <div className="sticky top-8 max-h-[calc(100dvh-4rem)] space-y-4 overflow-y-auto pb-4">
        <div>
          <Link to="/" className="text-sm font-medium text-foreground"><ChevronLeftIcon className="inline size-4 align-[-3px]" aria-hidden />{unit?.title ?? 'Course'}</Link>
          <p className="mt-2 mb-1 text-xs font-medium text-muted-foreground">{doneCount} of {keys.length} sections read</p>
          <ProgressBar value={doneCount / keys.length} label="Lesson progress" />
        </div>
        <nav aria-label="Lesson contents">
          <ol className="space-y-0.5">
            {lesson.sections.map((s, i) => {
              const r = !!read[sectionKey(lesson.id, s.id)];
              const active = s.id === activeId;
              return (
                <li key={s.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggle(s.id, false)}
                    aria-pressed={r}
                    aria-label={`${r ? 'Unmark' : 'Mark'} "${s.title.replace(/\$/g, '')}" as read`}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
 r ? 'border-success bg-success text-background' : 'border-border text-transparent hover:border-success'
                    }`}
                  >
                    <CheckIcon className="size-[60%]" strokeWidth={3} aria-hidden />
                  </button>
                  <a
                    href={`#${s.id}`}
                    aria-current={active ? 'location' : undefined}
                    className={`flex-1 rounded-md px-2 py-1.5 text-sm leading-snug ${
 active ? 'bg-accent font-semibold text-foreground' : r ? 'text-muted-foreground' : 'text-foreground/80'
                    } hover:bg-muted `}
                  >
                    <span className="mr-1 text-muted-foreground">{i + 1}.</span>
                    <MathText text={s.title} />
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="rounded-xl bg-muted p-3 text-xs text-muted-foreground dark:text-muted-foreground">
          <p className="mb-1 font-semibold text-foreground/80">Keyboard</p>
          <p><kbd className="font-mono">J</kbd> / <kbd className="font-mono">K</kbd> next / previous section</p>
          <p><kbd className="font-mono">M</kbd> mark current section read</p>
          <p><kbd className="font-mono">[</kbd> / <kbd className="font-mono">]</kbd> previous / next lesson</p>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[16rem_minmax(0,44rem)] xl:justify-center">
    {desktopToc}
    <article className="mx-auto max-w-2xl space-y-4 lg:mx-0 lg:max-w-none">
      <header>
        <Link to="/" className="text-sm font-medium text-foreground lg:hidden"><ChevronLeftIcon className="inline size-4 align-[-3px]" aria-hidden />{unit?.title ?? 'Course'}</Link>
        <h1 className="mt-1 text-2xl font-bold tracking-tight lg:text-3xl">{lesson.title}</h1>
        <p className="mb-2 text-sm text-muted-foreground">
          {lesson.minutes} min · {doneCount} of {keys.length} sections read
        </p>
        <div className="lg:hidden">
          <ProgressBar value={doneCount / keys.length} label="Lesson progress" />
        </div>
      </header>

      <Card className={full && full.intro.length ? '' : 'lg:hidden'}>
        <h2 className="mb-2 text-sm font-bold tracking-wide text-muted-foreground uppercase lg:hidden dark:text-muted-foreground">In this lesson</h2>
        <ol className="space-y-1 lg:hidden">
          {lesson.sections.map((s) => {
            const r = !!read[sectionKey(lesson.id, s.id)];
            return (
              <li key={s.id} className="flex items-center gap-2">
                <ReadToggle compact read={r} onToggle={() => toggle(s.id, false)} />
                <a href={`#${s.id}`} className={`flex-1 py-2 ${r ? 'text-muted-foreground' : ''}`}>
                  <MathText text={s.title} />
                </a>
              </li>
            );
          })}
        </ol>
        {full && full.intro.length > 0 && (
          <div className="mt-3 border-t border-border pt-3 lg:mt-0 lg:border-0 lg:pt-0">
            <LessonBlocks blocks={full.intro} />
          </div>
        )}
      </Card>

      {loadError && <Card>Couldn't load this lesson. Check your connection and reload.</Card>}
      {!full && !loadError && <p className="p-4 text-muted-foreground">Loading lesson…</p>}
      {full?.sections.map((s, i) => {
        const r = !!read[sectionKey(lesson.id, s.id)];
        return (
          <section key={s.id} id={s.id} className="scroll-mt-4" aria-labelledby={`h-${s.id}`}>
            <Card className={r ? 'ring-success/40' : ''}>
              <div className="mb-3 flex items-start gap-3">
                <h2 id={`h-${s.id}`} className="flex-1 text-xl font-bold leading-snug">
                  <span className="mr-2 text-muted-foreground">{i + 1}.</span>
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
            <p className="flex items-center justify-center gap-2 font-semibold text-success"><CircleCheckIcon className="size-5" aria-hidden /> Lesson complete</p>
          ) : (
            <Button variant="secondary" className="w-full" onClick={() => setRead(keys, true)}>Mark whole lesson as read</Button>
          )}
          {practiceTo && <LinkButton to={practiceTo} className="w-full">Practice this topic: {practiceLabel}</LinkButton>}
          {allDone && (
            <button type="button" className="w-full text-sm text-muted-foreground underline dark:text-muted-foreground" onClick={() => setRead(keys, false)}>
              Reset this lesson to unread
            </button>
          )}
        </Card>
        <nav className="grid grid-cols-2 gap-2" aria-label="Lesson navigation">
          {prev ? (
            <Link to={`/learn/${prev.id}`} className="rounded-xl p-3 text-sm ring-1 ring-border">
              <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeftIcon className="size-3.5" aria-hidden /> Previous</span>
              {prev.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/learn/${next.id}`} className="rounded-xl p-3 text-right text-sm ring-1 ring-border">
              <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">Next <ArrowRightIcon className="size-3.5" aria-hidden /></span>
              {next.title}
            </Link>
          ) : <span />}
        </nav>
      </div>
    </article>
    </div>
  );
}
