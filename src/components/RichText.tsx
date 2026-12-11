import React from 'react';
import type { RichTextSegment } from '../types/tajweed';

interface RichTextProps {
  segments: RichTextSegment[];
}

export const RichText: React.FC<RichTextProps> = ({ segments }) => {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'break') {
          return <br key={idx} />;
        }
        if (seg.type === 'bold') {
          return <b key={idx}>{seg.content}</b>;
        }
        if (seg.type === 'quran') {
          return (
            <span key={idx} className="q">
              {seg.content}
            </span>
          );
        }
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      })}
    </>
  );
};
