/** Course units in the suggested study order. Lessons live in src/content/lessons/<unit>/*.md */
export interface Unit {
  id: string;
  title: string;
  blurb: string;
  section: 'start' | 'math' | 'reading';
}

export const UNITS: Unit[] = [
  { id: 'start', title: 'Start here', blurb: 'How the test works and how to take it smart.', section: 'start' },
  { id: 'arithmetic', title: 'Number skills without a calculator', blurb: 'Negatives, fractions, decimals, percents, exponents and roots by hand.', section: 'math' },
  { id: 'expressions', title: 'Expressions & exponents', blurb: 'Variables, evaluating, simplifying and the exponent rules.', section: 'math' },
  { id: 'linear', title: 'Linear equations & inequalities', blurb: 'Solving equations, word problems, proportions, inequalities and slope.', section: 'math' },
  { id: 'systems', title: 'Systems of equations', blurb: 'Two equations, two unknowns: substitution and elimination.', section: 'math' },
  { id: 'polynomials', title: 'Polynomials & factoring', blurb: 'Multiplying polynomials and factoring them back apart.', section: 'math' },
  { id: 'quadratics', title: 'Quadratic equations', blurb: 'Factoring, square roots, the quadratic formula and parabolas.', section: 'math' },
  { id: 'functions', title: 'Relations & functions', blurb: 'f(x) notation, tables, graphs, domain and range.', section: 'math' },
  { id: 'function-ops', title: 'Function operations', blurb: 'Combining functions, composition, inverses and transformations.', section: 'math' },
  { id: 'modeling', title: 'Modeling', blurb: 'Turning word problems into linear, quadratic and exponential models.', section: 'math' },
  { id: 'series', title: 'Number series', blurb: 'A toolkit for "what comes next?" pattern questions.', section: 'math' },
  { id: 'reading', title: 'Reading comprehension', blurb: 'A reading method and how to handle each question type.', section: 'reading' },
  { id: 'test-day', title: 'Test week & test day', blurb: 'The final week, the morning of, and keeping calm.', section: 'start' },
];

export const unitById = (id: string) => UNITS.find((u) => u.id === id);
