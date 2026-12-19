import { useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { Input } from '@/components/ui/input';
import { ArrowUpRightIcon } from 'lucide-react';
import { makeBackup, parseBackup } from '../lib/backup';
import { dayKey } from '../lib/dates';
import { snapshot, useStore } from '../store/useStore';
import type { Theme } from '../store/types';
import { Button, Card, PageTitle } from '../components/ui';

const RESOURCES = [
  { href: 'https://uteta.org/aptitude-testing-information', title: 'UETA aptitude testing information', note: 'Official Utah test info and study page' },
  { href: 'https://electricaltrainingalliance.org/SamplePage', title: 'ETA sample test', note: 'Official sample questions from the Electrical Training Alliance' },
  { href: 'https://www.khanacademy.org', title: 'Khan Academy — Algebra 1 & 2', note: 'Free video lessons for any topic you keep missing' },
  { href: 'https://www.studygs.net/test-anxiety-strategies/', title: 'Test anxiety strategies', note: 'Calm-down techniques for test day' },
];

export default function More() {
  const settings = useStore((s) => s.settings);
  const setSettings = useStore((s) => s.setSettings);
  const replaceAll = useStore((s) => s.replaceAll);
  const resetAll = useStore((s) => s.resetAll);
  const fileRef = useRef<HTMLInputElement>(null);
  const { theme = 'system', setTheme } = useTheme();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function exportJson() {
    const blob = new Blob([makeBackup(snapshot())], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aptitude-trainer-${dayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg({ ok: true, text: 'Backup downloaded.' });
  }

  async function importJson(file: File) {
    try {
      const state = parseBackup(await file.text());
      if (!confirm(`Replace your current progress with this backup (${state.attempts.length} answers, ${state.mocks.length} mocks)?`)) return;
      replaceAll(state);
      setMsg({ ok: true, text: 'Progress restored from backup.' });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
  }

  return (
    <div className="space-y-4">
      <PageTitle>Settings & resources</PageTitle>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-6">
      <div className="space-y-4">
      <Card>
        <h2 className="mb-3 font-bold">Settings</h2>
        <div className="space-y-4">
          <label className="block text-sm font-semibold">
            Test date
            <Input
              type="date"
              value={settings.testDate ?? ''}
              onChange={(e) => setSettings({ testDate: e.target.value || undefined })}
              className="mt-1.5 h-11 md:h-9"
            />
            <span className="font-normal text-muted-foreground">Set it when the scheduling email arrives. The plan adjusts for the final week.</span>
          </label>
          <label className="block text-sm font-semibold">
            Daily study minutes: {settings.dailyMinutes}
            <input type="range" min={15} max={120} step={5} value={settings.dailyMinutes} onChange={(e) => setSettings({ dailyMinutes: Number(e.target.value) })} className="mt-2 block w-full accent-foreground" />
          </label>
          <fieldset>
            <legend className="text-sm font-semibold">Theme</legend>
            <div className="mt-1 grid grid-cols-3 gap-2">
              {(['system', 'light', 'dark'] as Theme[]).map((t) => (
                <Button
                  key={t}
                  variant={theme === t ? 'primary' : 'secondary'}
                  onClick={() => {
                    setTheme(t);
                    setSettings({ theme: t });
                  }}
                  aria-pressed={theme === t}
                >
                  {t[0].toUpperCase() + t.slice(1)}
                </Button>
              ))}
            </div>
          </fieldset>
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 font-bold">Backup</h2>
        <p className="mb-3 text-sm text-muted-foreground">Progress lives only on this device. Export a backup now and then, or to move to another device.</p>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={exportJson}>Export JSON</Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>Import JSON</Button>
        </div>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" data-testid="import-file" onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
        {msg && <p role="status" className={`mt-2 text-sm ${msg.ok ? 'text-success' : 'text-error'}`}>{msg.text}</p>}
      </Card>

      <Card>
        <h2 className="mb-2 font-bold text-error">Danger zone</h2>
        <Button variant="danger" className="w-full" onClick={() => confirm('Erase ALL progress on this device? Export a backup first if unsure.') && resetAll()}>
          Erase all progress
        </Button>
      </Card>
      </div>
      <div className="space-y-4">
      <Card>
        <h2 className="mb-2 font-bold">Resources</h2>
        <ul className="space-y-2">
          {RESOURCES.map((r) => (
            <li key={r.href}>
              <a href={r.href} target="_blank" rel="noreferrer" className="block rounded-xl p-2 ring-1 ring-border hover:bg-muted">
                <span className="font-semibold text-foreground">{r.title} <ArrowUpRightIcon className="inline size-4" aria-hidden /></span>
                <span className="block text-sm text-muted-foreground">{r.note}</span>
              </a>
            </li>
          ))}
        </ul>
        <h3 className="mt-4 mb-1 font-semibold">Test-day reminders</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>No penalty for guessing — never leave a question blank.</li>
          <li>Math: ~84 seconds per question. If you're stuck at 2 minutes, guess, flag and move on.</li>
          <li>Reading: answer only from the passage — not from what you already know.</li>
          <li>Plug answer choices back in when solving equations; it's often faster.</li>
        </ul>
      </Card>

      </div>
      </div>
    </div>
  );
}
