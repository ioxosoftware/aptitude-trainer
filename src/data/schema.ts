import { z } from 'zod';
import { MATH_TOPICS, READING_SKILLS } from './types';

const choices = z.tuple([z.string().min(1), z.string().min(1), z.string().min(1), z.string().min(1)]);
const answer = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]);

export const verifySpecSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('evaluate'), expr: z.string(), vars: z.record(z.string(), z.number()).optional() }),
  z.object({ kind: z.literal('solveLinear'), equation: z.string(), variable: z.string().optional() }),
  z.object({ kind: z.literal('inequality'), inequality: z.string(), variable: z.string().optional() }),
  z.object({
    kind: z.literal('system'),
    eqs: z.tuple([z.string(), z.string()]),
    ask: z.enum(['x', 'y', 'pair', 'sum']),
  }),
  z.object({ kind: z.literal('quadraticRoots'), a: z.number(), b: z.number(), c: z.number() }),
  z.object({ kind: z.literal('series'), terms: z.array(z.number()).min(4) }),
  z.object({
    kind: z.literal('compose'),
    f: z.string(),
    g: z.string(),
    at: z.number(),
    order: z.enum(['f(g(x))', 'g(f(x))']),
  }),
  z.object({ kind: z.literal('inverse'), f: z.string(), at: z.number() }),
  z.object({ kind: z.literal('equivalent'), expr: z.string() }),
]);

export const mathQuestionSchema = z.object({
  id: z.string().regex(/^[a-z]+(-[a-z]+)?-\d{3}$/),
  section: z.literal('math'),
  topic: z.enum(MATH_TOPICS),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  prompt: z.string().min(5),
  choices,
  answer,
  solution: z.string().min(10),
  speedTip: z.string().optional(),
  verify: verifySpecSchema.optional(),
}).strict();

export const readingQuestionSchema = z.object({
  id: z.string().min(3),
  section: z.literal('reading'),
  skill: z.enum(READING_SKILLS),
  prompt: z.string().min(5),
  choices,
  answer,
  explanation: z.string().min(10),
  evidence: z.string().min(5),
}).strict();

export const passageSchema = z.object({
  id: z.string().regex(/^p\d{2}$/),
  title: z.string().min(3),
  text: z.string().min(200),
  wordCount: z.number().int().positive(),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  questions: z.array(readingQuestionSchema).min(4),
}).strict();

export const mathFileSchema = z.array(mathQuestionSchema);
