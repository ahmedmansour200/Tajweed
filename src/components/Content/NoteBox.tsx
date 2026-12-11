import React from 'react';
import type { NoteBoxData } from '../../types/tajweed';
import { RichText } from '../RichText';

interface NoteBoxProps {
  note: NoteBoxData;
}

export const NoteBox: React.FC<NoteBoxProps> = ({ note }) => {
  return (
    <div className="rounded-xl bg-[var(--accent-soft)] p-3.5 sm:p-4 mt-4 text-sm sm:text-base leading-relaxed [&_b]:text-[var(--accent)]">
      <RichText segments={note.segments} />
    </div>
  );
};
