import React from 'react';
import { Feather } from 'lucide-react';
import type { VerseBoxData } from '../types/tajweed';

interface VerseBoxProps {
  verse: VerseBoxData;
}

export const VerseBox: React.FC<VerseBoxProps> = ({ verse }) => {
  return (
    <div
      className="bento-card border-dashed border-[var(--gold)] p-4 sm:p-5 mt-4"
      id={verse.id}
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Feather className="w-4 h-4 text-[var(--gold)] shrink-0" />
        <b className="text-[var(--gold)]">{verse.title}</b>
        <span className="text-xs text-[var(--muted)]">{verse.source}</span>
      </div>
      <p className="text-sm text-[var(--muted)] mt-1.5">{verse.summary}</p>
      <p className="font-display text-lg sm:text-2xl leading-[2.05] text-center mt-3.5 py-3.5 px-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] text-[var(--fg)]">
        {verse.lines.map((line, idx) => {
          const isLast = idx === verse.lines.length - 1;
          if (verse.smallLastLine && isLast) {
            return (
              <span key={idx} className="block text-[0.88em]">
                {line}
              </span>
            );
          }
          return (
            <React.Fragment key={idx}>
              {line}
              {!isLast && <br />}
            </React.Fragment>
          );
        })}
      </p>
    </div>
  );
};
