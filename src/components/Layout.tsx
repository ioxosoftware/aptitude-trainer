import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useStore } from '../store/useStore';

const NAV = [
  { to: '/', label: 'Learn', icon: '📘' },
  { to: '/today', label: 'Plan', icon: '☀' },
  { to: '/practice', label: 'Practice', icon: '✎' },
  { to: '/stats', label: 'Stats', icon: '▤' },
  { to: '/more', label: 'More', icon: '☰' },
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

export function Layout() {
  useApplyTheme();
  const { pathname } = useLocation();
  const inExam = pathname.startsWith('/mock/run');
  return (
    <div className="mx-auto min-h-dvh max-w-5xl">
      {!inExam && (
        <header className="hidden items-center justify-between px-4 py-3 md:flex">
          <span className="text-lg font-bold">⚡ Aptitude Trainer</span>
          <nav className="flex gap-1" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive: a }) => { const isActive = a || (n.to === '/' && pathname.startsWith('/learn')); return (
                  `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-blue-700 text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`);
                }}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        </header>
      )}
      <main className={`px-4 pt-4 ${inExam ? 'pb-6' : 'pb-28 md:pb-8'}`}>
        <Outlet />
      </main>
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
                  className={({ isActive: a }) => { const isActive = a || (n.to === '/' && pathname.startsWith('/learn')); return (
                    `flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-medium ${
                      isActive ? 'text-blue-700 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'
                    }`);
                  }}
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
