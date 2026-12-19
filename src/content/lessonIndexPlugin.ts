import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Plugin } from 'vite';
import { parseLesson } from '../lib/lessons/parse';

const ID = 'virtual:lesson-index';
const RESOLVED = '\0' + ID;

function mdFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? mdFiles(p) : p.endsWith('.md') ? [p] : [];
  });
}

/**
 * Build-time index of the course: titles, minutes and section ids/titles, without lesson bodies.
 * Lets the course overview render without downloading every lesson.
 */
export function lessonIndex(root: string): Plugin {
  const dir = join(root, 'src/content/lessons');
  return {
    name: 'lesson-index',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return;
      const files = mdFiles(dir);
      this.addWatchFile(dir);
      const index = files.map((f) => {
        this.addWatchFile(f);
        const { intro: _intro, sections, ...meta } = parseLesson(readFileSync(f, 'utf8'));
        return { ...meta, path: './lessons/' + relative(dir, f).split('\\').join('/'), sections: sections.map((s) => ({ id: s.id, title: s.title })) };
      });
      return `export default ${JSON.stringify(index)};`;
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(dir)) {
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) server.moduleGraph.invalidateModule(mod);
      }
    },
  };
}
