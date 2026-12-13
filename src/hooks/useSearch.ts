import { useEffect, useMemo, useState } from 'react';
import type { ChapterBlock, ChapterContent, RichTextSegment, SearchResult } from '../types/tajweed';
import { toWesternDigits } from '../utils/arabicPlural';

function segmentsToText(segments?: RichTextSegment[]): string {
  if (!segments) return '';
  return segments.map((s) => s.content).join(' ');
}

function normalizeArabic(text: string): string {
  return toWesternDigits(text)
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .trim();
}

interface SearchableEntry {
  chapterId: string;
  chapterTitle: string;
  chapterNumber: number;
  matchTitle: string;
  rawText: string;
  normalized: string;
  sectionId?: string;
}

function buildSearchIndex(chapters: ChapterContent[]): SearchableEntry[] {
  const entries: SearchableEntry[] = [];

  for (const chapter of chapters) {
    const base = {
      chapterId: chapter.meta.id,
      chapterTitle: chapter.meta.title,
      chapterNumber: chapter.meta.number,
    };

    const chTitleText = `${chapter.meta.numLabel} ${chapter.meta.title} ${segmentsToText(chapter.lead)}`;
    entries.push({
      ...base,
      matchTitle: chapter.meta.title,
      rawText: chTitleText,
      normalized: normalizeArabic(chTitleText),
    });

    const addBlock = (block: ChapterBlock) => {
      if (block.type === 'rule') {
        const text = [
          block.rule.title,
          block.rule.tagline,
          ...block.rule.definitions.map((d) => `${d.term} ${segmentsToText(d.segments)}`),
          ...(block.rule.subCards?.map((s) => `${s.title} ${segmentsToText(s.segments)}`) ?? []),
          ...(block.rule.tables?.flatMap((t) =>
            t.rows.flatMap((r) => r.cells.flatMap((c) => c.examples.map((e) => e.text)))
          ) ?? []),
        ].join(' ');
        entries.push({
          ...base,
          matchTitle: block.rule.title,
          rawText: text,
          normalized: normalizeArabic(text),
          sectionId: block.rule.id,
        });
      } else if (block.type === 'definitions') {
        for (const item of block.items) {
          const text = `${item.title} ${item.paragraphs.map(segmentsToText).join(' ')}`;
          entries.push({
            ...base,
            matchTitle: item.title,
            rawText: text,
            normalized: normalizeArabic(text),
          });
        }
      } else if (block.type === 'table') {
        const text = `${block.title ?? ''} ${block.table.rows
          .flatMap((r) => r.cells.flatMap((c) => c.examples.map((e) => e.text)))
          .join(' ')}`;
        entries.push({
          ...base,
          matchTitle: block.title ?? 'جدول',
          rawText: text,
          normalized: normalizeArabic(text),
        });
      }
    };

    chapter.blocks.forEach(addBlock);
  }

  return entries;
}

let cachedIndex: SearchableEntry[] | null = null;
let indexPromise: Promise<SearchableEntry[]> | null = null;

async function ensureSearchIndex(): Promise<SearchableEntry[]> {
  if (cachedIndex) return cachedIndex;
  if (!indexPromise) {
    indexPromise = import('../data/chapters').then((mod) => {
      cachedIndex = buildSearchIndex(mod.ALL_CHAPTERS);
      return cachedIndex;
    });
  }
  return indexPromise;
}

export function useSearch(enabled = true) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchableEntry[] | null>(() => cachedIndex);

  useEffect(() => {
    if (!enabled || index) return;
    let active = true;
    ensureSearchIndex().then((built) => {
      if (active) setIndex(built);
    });
    return () => {
      active = false;
    };
  }, [enabled, index]);

  const results = useMemo<SearchResult[]>(() => {
    if (!index) return [];
    const norm = normalizeArabic(query);
    if (norm.length < 2) return [];

    const matched: SearchResult[] = [];
    const seenKeys = new Set<string>();

    for (const entry of index) {
      if (entry.normalized.includes(norm)) {
        const key = `${entry.chapterId}:${entry.matchTitle}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);

        const snippet =
          entry.rawText.length > 95
            ? `${entry.rawText.slice(0, 95).trim()}...`
            : entry.rawText;

        matched.push({
          chapterId: entry.chapterId,
          chapterTitle: entry.chapterTitle,
          chapterNumber: entry.chapterNumber,
          matchTitle: entry.matchTitle,
          snippet,
          sectionId: entry.sectionId,
        });
      }
      if (matched.length >= 10) break;
    }

    return matched;
  }, [index, query]);

  return { query, setQuery, results, isIndexing: enabled && !index };
}
