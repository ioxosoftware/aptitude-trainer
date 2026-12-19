export const MATH_TOPICS = [
  'expressions', 'linear', 'systems', 'polynomials', 'quadratics',
  'functions', 'function-ops', 'modeling', 'series', 'arithmetic',
] as const;
export type MathTopic = (typeof MATH_TOPICS)[number];

export const TOPIC_LABELS: Record<MathTopic, string> = {
  expressions: 'Expressions & exponents',
  linear: 'Linear equations & inequalities',
  systems: 'Systems of equations',
  polynomials: 'Polynomials & factoring',
  quadratics: 'Quadratic equations',
  functions: 'Relations & functions',
  'function-ops': 'Function operations',
  modeling: 'Modeling',
  series: 'Number series',
  arithmetic: 'No-calculator arithmetic',
};

export const READING_SKILLS = ['detail', 'main-idea', 'inference', 'vocab', 'purpose'] as const;
export type ReadingSkill = (typeof READING_SKILLS)[number];

export const SKILL_LABELS: Record<ReadingSkill, string> = {
  detail: 'Literal detail',
  'main-idea': 'Main idea / title',
  inference: 'Inference',
  vocab: 'Vocabulary in context',
  purpose: "Author's purpose / structure",
};

export type Choices = [string, string, string, string];
export type AnswerIndex = 0 | 1 | 2 | 3;

/** Machine-checkable description of how to compute the correct answer independently. */
export type VerifySpec =
  | { kind: 'evaluate'; expr: string; vars?: Record<string, number> }
  | { kind: 'solveLinear'; equation: string; variable?: string }
  | { kind: 'inequality'; inequality: string; variable?: string }
  | { kind: 'system'; eqs: [string, string]; ask: 'x' | 'y' | 'pair' | 'sum' }
  | { kind: 'quadraticRoots'; a: number; b: number; c: number }
  | { kind: 'series'; terms: number[] }
  | { kind: 'compose'; f: string; g: string; at: number; order: 'f(g(x))' | 'g(f(x))' }
  | { kind: 'inverse'; f: string; at: number }
  | { kind: 'equivalent'; expr: string };

export interface MathQuestion {
  id: string;
  section: 'math';
  topic: MathTopic;
  difficulty: 1 | 2 | 3;
  prompt: string;
  choices: Choices;
  answer: AnswerIndex;
  solution: string;
  speedTip?: string;
  verify?: VerifySpec;
}

export interface ReadingQuestion {
  id: string;
  section: 'reading';
  skill: ReadingSkill;
  prompt: string;
  choices: Choices;
  answer: AnswerIndex;
  explanation: string;
  evidence: string;
}

export interface Passage {
  id: string;
  title: string;
  text: string;
  wordCount: number;
  /** 3 = harder passage (denser text, more inference); omitted = standard */
  difficulty?: 1 | 2 | 3;
  questions: ReadingQuestion[];
}

export type Question = MathQuestion | ReadingQuestion;

export const ERROR_TYPES = ['setup', 'arithmetic', 'sign', 'factoring', 'misread', 'timing', 'guess'] as const;
export type ErrorType = (typeof ERROR_TYPES)[number];
export type AttemptMode = 'drill' | 'mock' | 'review' | 'warmup';

export interface Attempt {
  questionId: string;
  correct: boolean;
  chosen: number | null;
  ms: number;
  at: string;
  mode: AttemptMode;
  errorType?: ErrorType;
}
