import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from './components/Layout';
import Learn from './pages/Learn';

const Today = lazy(() => import('./pages/Today'));
const LessonPage = lazy(() => import('./pages/Lesson'));

const Practice = lazy(() => import('./pages/Practice'));
const Drill = lazy(() => import('./pages/Drill'));
const Reading = lazy(() => import('./pages/Reading'));
const Review = lazy(() => import('./pages/Review'));
const Warmup = lazy(() => import('./pages/Warmup'));
const Mock = lazy(() => import('./pages/Mock'));
const MockRun = lazy(() => import('./pages/MockRun'));
const MockResults = lazy(() => import('./pages/MockResults'));
const Stats = lazy(() => import('./pages/Stats'));
const More = lazy(() => import('./pages/More'));
const GraphPage = lazy(() => import('./pages/GraphPage'));

const wrap = (el: React.ReactNode) => <Suspense fallback={<p className="p-4 text-muted-foreground">Loading…</p>}>{el}</Suspense>;

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Learn /> },
      { path: 'learn/:lessonId', element: wrap(<LessonPage />) },
      { path: 'today', element: wrap(<Today />) },
      { path: 'practice', element: wrap(<Practice />) },
      { path: 'drill', element: wrap(<Drill />) },
      { path: 'reading', element: wrap(<Reading />) },
      { path: 'review', element: wrap(<Review />) },
      { path: 'warmup', element: wrap(<Warmup />) },
      { path: 'mock', element: wrap(<Mock />) },
      { path: 'mock/run', element: wrap(<MockRun />) },
      { path: 'mock/results/:id', element: wrap(<MockResults />) },
      { path: 'stats', element: wrap(<Stats />) },
      { path: 'more', element: wrap(<More />) },
      { path: 'graph', element: wrap(<GraphPage />) },
      { path: '*', element: <p>Page not found.</p> },
    ],
  },
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
