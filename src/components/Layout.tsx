import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { LESSONS, TOTAL_SECTIONS } from '../content/lessons';
import { sectionKey } from '../lib/lessons/parse';
import { daysUntil } from '../lib/stats';
import { ProgressBar } from './Progress';

const NAV = [
  { to: '/', label: 'Learn', icon: '📘', hint: 'Course lessons' },
  { to: '/today', label: 'Plan', icon: '☀', hint: "Today's plan" },
  { to: '/practice', label: 'Practice', icon: '✎', hint: 'Drills & mock exams' },
  { to: '/stats', label: 'Stats', icon: '▤', hint: 'Progress & accuracy' },
  { to: '/more', label: 'More', icon: '☰', hint: 'Settings & resources' },
];

export function useApplyTheme() {
  const theme = useStore((s) => s.settings.theme);
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => document.documentElement.classList.toggle('dark', theme === 'dark' || (theme === 'system' && mq.matches));
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
}

/** The Learn tab is also active on /learn/* lesson pages. */
const isOn = (to: string, active: boolean, pathname: string) => active || (to === '/' && pathname.startsWith('/learn'));

function SidebarProgress() {
  const read = useStore((s) => s.readSections);
  const testDate = useStore((s) => s.settings.testDate);
  const done = LESSONS.reduce((n, l) => n + l.sections.filter((s) => read[sectionKey(l.id, s.id)]).length, 0);
  const left = daysUntil(testDate);
  return (
    <div className="space-y-3 rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-900">
      <div>
        <p className="mb-1 flex justify-between font-medium">
          <span>Course</span>
          <span className="text-slate-600 dark:text-slate-400">{Math.round((done / Math.max(1, TOTAL_SECTIONS)) * 100)}%</span>
        </p>
        <ProgressBar value={done / Math.max(1, TOTAL_SECTIONS)} label="Course progress" />
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{done} of {TOTAL_SECTIONS} sections read</p>
      </div>
      <p className="border-t border-slate-200 pt-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
        {left === null ? (
          <NavLink to="/more" className="underline">Set your test date</NavLink>
        ) : left >= 0 ? (
          <><strong className="text-lg">{left}</strong> day{left === 1 ? '' : 's'} to the test</>
        ) : (
          'Test date has passed'
        )}
      </p>
    </div>
  );
}

export function Layout() {
  useApplyTheme();
  const { pathname } = useLocation();
  const inExam = pathname.startsWith('/mock/run');
  return (
    <div className="min-h-dvh lg:flex">
      {!inExam && (
        <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-6 border-r border-slate-200 bg-white px-4 py-5 lg:flex xl:w-64 dark:border-slate-800 dark:bg-slate-950">
          <span className="px-2 text-lg font-bold">⚡ Aptitude Trainer</span>
          <nav aria-label="Main">
            <ul className="space-y-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 font-medium transition ${
                        isOn(n.to, isActive, pathname)
                          ? 'bg-blue-700 text-white'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`
                    }
                  >
                    <span aria-hidden className="w-5 text-center">{n.icon}</span>
                    <span className="flex-1">{n.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto">
            <SidebarProgress />
          </div>
        </aside>
      )}

      <div className="min-w-0 flex-1">
        {!inExam && (
          <header className="mx-auto hidden max-w-5xl items-center justify-between px-4 py-3 md:flex lg:hidden">
            <span className="text-lg font-bold">⚡ Aptitude Trainer</span>
            <nav className="flex gap-1" aria-label="Main">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium ${isOn(n.to, isActive, pathname) ? 'bg-blue-700 text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </header>
        )}
        <main className={`mx-auto max-w-6xl px-4 pt-4 lg:px-8 lg:pt-8 ${inExam ? 'pb-6' : 'pb-28 md:pb-8'}`}>
          <Outlet />
        </main>
      </div>

      {!inExam && (
        <nav
          aria-label="Main"
          className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-950/95"
        >
          <ul className="grid grid-cols-5">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-medium ${
                      isOn(n.to, isActive, pathname) ? 'text-blue-700 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'
                    }`
                  }
                >
                  <span aria-hidden className="text-xl leading-none">{n.icon}</span>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
