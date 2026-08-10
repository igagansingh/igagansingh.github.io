export type CodeKind = 'request' | 'response' | 'json' | 'log' | 'bash';

export interface CodeBlock {
  kind: CodeKind;
  label?: string;
  code: string;
}

export interface Stat {
  value: string;
  label: string;
}

export type NoteTone = 'blue' | 'cyan' | 'green' | 'amber' | 'violet' | 'rose';

export interface Note {
  title: string;
  body: string;
  tone?: NoteTone;
}

export interface DeckLink {
  href: string;
  label: string;
}

export interface CoverSlide {
  kind: 'cover';
  kicker: string;
  title: string;
  subtitle: string;
  stats: Stat[];
  hint: string;
  links?: DeckLink[];
}

export interface StepSlide {
  kind: 'step';
  step: number;
  kicker: string;
  title: string;
  body: string[];
  blocks: CodeBlock[];
}

export interface FindingSlide {
  kind: 'finding';
  tag: string;
  tone: 'amber' | 'violet' | 'cyan' | 'rose';
  title: string;
  body: string[];
  blocks?: CodeBlock[];
}

export interface PlainSlide {
  kind: 'plain';
  kicker?: string;
  title: string;
  body?: string[];
  blocks?: CodeBlock[];
  notes?: Note[];
  links?: DeckLink[];
}

export type Slide = CoverSlide | StepSlide | FindingSlide | PlainSlide;

export interface Deck {
  id: string;
  title: string;
  slides: Slide[];
}
