/**
 * Lesson files are a small Markdown dialect (see src/content/README.md):
 *   frontmatter (--- key: value ---), intro text, then `## ` headings that each start a
 *   markable section. Blocks: paragraphs, - lists, 1. lists, | tables |, $$ display math $$,
 *   > tips, :::example Title … :::, :::try Prompt … answer: … :::, :::graph Title … ::: (one graph line per line)
 */
import type { VerifySpec } from '../../data/types';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'math'; tex: string }
  | { type: 'tip'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'example'; title: string; blocks: Block[] }
  | { type: 'graph'; title: string; lines: string[]; window?: string }
  | { type: 'try'; prompt: string; answer: string; verify?: VerifySpec; /** shown with the question */ body: Block[]; /** explanation shown after reveal */ blocks: Block[] };

export interface LessonMeta {
  id: string;
  title: string;
  unit: string;
  order: number;
  minutes: number;
  practice?: string; // math topic id, or "reading"
}

export interface Section {
  id: string; // slug of the heading, unique within the lesson
  title: string;
  blocks: Block[];
}

export interface Lesson extends LessonMeta {
  intro: Block[];
  sections: Section[];
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/\$([^$]*)\$/g, (_, m: string) => ' ' + m.replace(/\\[a-z]+/g, ' ') + ' ') // keep letters/digits from math
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) throw new Error('missing frontmatter');
  const meta: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: raw.slice(m[0].length) };
}

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));

/** Parse a list of lines into blocks. */
export function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let i = 0;
  const isBlank = (l: string) => l.trim() === '';
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (isBlank(line)) {
      i++;
      continue;
    }
    if (t.startsWith(':::')) {
      const head = t.slice(3).trim();
      const kind = head.split(/\s+/)[0];
      const title = head.slice(kind.length).trim();
      const inner: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') inner.push(lines[i++]);
      if (i >= lines.length) throw new Error(`unclosed :::${kind} block`);
      i++;
      if (kind === 'example') blocks.push({ type: 'example', title, blocks: parseBlocks(inner) });
      else if (kind === 'graph') {
        const lines = inner.map((l) => l.trim()).filter(Boolean);
        const win = lines.find((l) => l.startsWith('window:'));
        blocks.push({ type: 'graph', title, lines: lines.filter((l) => !l.startsWith('window:')), window: win });
      }
      else if (kind === 'try') {
        let answer = '';
        let verify: VerifySpec | undefined;
        const before: string[] = [];
        const rest: string[] = [];
        for (const l of inner) {
          const am = l.match(/^\s*answer:\s*(.*)$/);
          const vm = l.match(/^\s*verify:\s*(\{.*\})\s*$/);
          if (am && !answer) answer = am[1];
          else if (vm) verify = JSON.parse(vm[1]) as VerifySpec;
          else (answer ? rest : before).push(l);
        }
        if (!answer) throw new Error(`:::try "${title}" has no answer: line`);
        blocks.push({ type: 'try', prompt: title, answer, verify, body: parseBlocks(before), blocks: parseBlocks(rest) });
      } else throw new Error(`unknown block :::${kind}`);
      continue;
    }
    if (t.startsWith('$$')) {
      const tex: string[] = [];
      let rest = t.slice(2);
      if (rest.endsWith('$$') && rest.length >= 2) {
        blocks.push({ type: 'math', tex: rest.slice(0, -2).trim() });
        i++;
        continue;
      }
      tex.push(rest);
      i++;
      while (i < lines.length && !lines[i].trim().endsWith('$$')) tex.push(lines[i++]);
      if (i >= lines.length) throw new Error('unclosed $$ block');
      rest = lines[i].trim();
      tex.push(rest.slice(0, -2));
      i++;
      blocks.push({ type: 'math', tex: tex.join('\n').trim() });
      continue;
    }
    if (t.startsWith('>')) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) parts.push(lines[i++].trim().replace(/^>\s?/, ''));
      blocks.push({ type: 'tip', text: parts.join(' ') });
      continue;
    }
    if (t.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(splitRow(lines[i++]));
      const [head, sep, ...body] = rows;
      if (!sep || !sep.every((c) => /^:?-+:?$/.test(c))) throw new Error('table needs a | --- | separator row');
      blocks.push({ type: 'table', head, rows: body });
      continue;
    }
    const ul = /^[-*]\s+/;
    const ol = /^\d+[.)]\s+/;
    if (ul.test(t) || ol.test(t)) {
      const re = ul.test(t) ? ul : ol;
      const items: string[] = [];
      while (i < lines.length && !isBlank(lines[i])) {
        const l = lines[i].trim();
        if (re.test(l)) items.push(l.replace(re, ''));
        else if (items.length) items[items.length - 1] += ' ' + l; // continuation line
        i++;
      }
      blocks.push({ type: re === ul ? 'ul' : 'ol', items });
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && !isBlank(lines[i]) && !/^(:::|\$\$|>|\||[-*]\s|\d+[.)]\s)/.test(lines[i].trim())) para.push(lines[i++].trim());
    if (!para.length) {
      // a line that looks like a block start but did not match any block: treat as text
      para.push(lines[i++].trim());
    }
    blocks.push({ type: 'p', text: para.join(' ') });
  }
  return blocks;
}

export function parseLesson(raw: string): Lesson {
  const { meta, body } = parseFrontmatter(raw);
  for (const k of ['id', 'title', 'unit', 'order', 'minutes']) if (!meta[k]) throw new Error(`frontmatter missing "${k}"`);
  const lines = body.split(/\r?\n/);
  const intro: string[] = [];
  const sections: { title: string; lines: string[] }[] = [];
  for (const line of lines) {
    const h = line.match(/^##\s+(.+)$/);
    if (h) sections.push({ title: h[1].trim(), lines: [] });
    else if (sections.length) sections[sections.length - 1].lines.push(line);
    else intro.push(line);
  }
  const seen = new Set<string>();
  return {
    id: meta.id,
    title: meta.title,
    unit: meta.unit,
    order: Number(meta.order),
    minutes: Number(meta.minutes),
    practice: meta.practice || undefined,
    intro: parseBlocks(intro),
    sections: sections.map((s) => {
      let id = slugify(s.title) || 'section';
      while (seen.has(id)) id += '-2';
      seen.add(id);
      return { id, title: s.title, blocks: parseBlocks(s.lines) };
    }),
  };
}

export const sectionKey = (lessonId: string, sectionId: string) => `${lessonId}#${sectionId}`;
