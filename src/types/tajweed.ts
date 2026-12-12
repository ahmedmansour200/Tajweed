export type RuleVariant = 'izhar' | 'idgham' | 'iqlab' | 'ikhfa' | 'madd' | 'qalqalah';

export type ThemeMode = 'light' | 'dark';

export type ChapterCategory =
  | 'الكل'
  | 'المقدمات'
  | 'السواكن'
  | 'المدود'
  | 'المخارج والصفات'
  | 'الوقف والرسم';

export interface NavSection {
  id: string;
  label: string;
}

export interface ChapterMeta {
  id: string;
  number: number;
  numLabel: string;
  title: string;
  pages: string;
  shortTitle: string;
  category?: Exclude<ChapterCategory, 'الكل'>;
  topicTags?: string[];
}

export interface FlashcardItem {
  id: string;
  category: string;
  front: string;
  back: string;
  example?: string;
}

export interface QuranExample {
  text: string;
  ref?: string;
}

export interface RichTextSegment {
  type: 'text' | 'bold' | 'quran' | 'break';
  content: string;
}

export interface DefinitionRow {
  id?: string;
  term: string;
  segments: RichTextSegment[];
}

export interface SubCardData {
  title: string;
  variant?: RuleVariant;
  letters?: string[];
  segments?: RichTextSegment[];
}

export interface StepItemData {
  label: string;
  text: string;
}

export interface NoteBoxData {
  segments: RichTextSegment[];
}

export interface ExampleCell {
  examples: QuranExample[];
}

export interface ExampleTableRow {
  letter?: string;
  cells: ExampleCell[];
}

export interface ExampleTableData {
  title?: string;
  headers: string[];
  rows: ExampleTableRow[];
  hasLetterColumn?: boolean;
  pairedLetterColumns?: boolean;
}

export interface RuleCardData {
  id?: string;
  title: string;
  tagline: string;
  variant: RuleVariant;
  letters?: string[];
  lettersAfterSegments?: RichTextSegment[];
  definitions: DefinitionRow[];
  subCards?: SubCardData[];
  subCardsHeading?: string;
  steps?: {
    heading: string;
    items: StepItemData[];
  };
  notes?: NoteBoxData[];
  tables?: ExampleTableData[];
  extraChipsHeading?: string;
  extraChips?: QuranExample[];
  ghunnahLevels?: {
    heading: string;
    items: { rank: string; text: string }[];
    footnote: string;
  };
}

export interface VerseBoxData {
  id: string;
  title: string;
  source: string;
  summary: string;
  lines: string[];
  smallLastLine?: boolean;
}

export interface DefinitionCardData {
  title: string;
  paragraphs: RichTextSegment[][];
}

export interface ComparisonRowData {
  ruleName: string;
  variant: RuleVariant;
  letters: string;
  ghunnah: string;
  summary: string;
  example: string;
}

export type ChapterBlock =
  | { type: 'definitions'; items: DefinitionCardData[]; heading?: string }
  | { type: 'rule'; rule: RuleCardData; bottomSubCardsHeading?: string; bottomSubCards?: SubCardData[] }
  | { type: 'verse'; verse: VerseBoxData }
  | { type: 'note'; note: NoteBoxData }
  | { type: 'table'; title?: string; table: ExampleTableData }
  | { type: 'subcards'; heading?: string; items: SubCardData[] }
  | { type: 'comparison'; title?: string; rows: ComparisonRowData[] }
  | { type: 'letterExplorer'; defaultMode: LetterExplorerMode }
  | { type: 'maddExplorer' };

export interface TocItem {
  id: string;
  label: string;
}

export interface ChapterContent {
  meta: ChapterMeta;
  lead?: RichTextSegment[];
  toc: TocItem[];
  blocks: ChapterBlock[];
}

export type LetterExplorerMode = 'noon' | 'meem' | 'lam' | 'makhraj';

export interface LetterRuleEntry {
  letter: string;
  variant: RuleVariant;
  ruleName: string;
  explanation: string;
  example: QuranExample;
  warning?: string;
}

export interface LetterProfile {
  letter: string;
  name: string;
  noon: LetterRuleEntry;
  meem: LetterRuleEntry;
  lam: {
    type: 'قمرية' | 'شمسية';
    variant: RuleVariant;
    explanation: string;
    example: QuranExample;
  };
  makhraj: {
    general: string;
    specific: string;
    laqab: string;
  };
  sifat: {
    withOpposite: string[];
    withoutOpposite: string[];
    strength: 'أقوى الحروف' | 'قوية' | 'متوسطة' | 'ضعيفة' | 'أضعف الحروف';
    tafkheem: 'مفخم دائمًا' | 'مرقق دائمًا' | 'يدور بين التفخيم والترقيق';
    tafkheemNote?: string;
  };
}

export interface MaddExplorerItem {
  id: string;
  name: string;
  category: 'أصلي' | 'فرعي بسبب الهمز' | 'فرعي بسبب السكون';
  ruling: 'طبيعي' | 'واجب' | 'جائز' | 'لازم';
  variant: RuleVariant;
  harakat: string;
  cause: string;
  definition: string;
  examples: QuranExample[];
  notes?: string;
}

export interface SearchResult {
  chapterId: string;
  chapterTitle: string;
  chapterNumber: number;
  matchTitle: string;
  snippet: string;
  sectionId?: string;
}
