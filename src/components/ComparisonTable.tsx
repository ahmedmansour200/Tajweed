import React, { useEffect, useRef, useState } from 'react';
import type { ComparisonRowData } from '../types/tajweed';

interface ComparisonTableProps {
  rows: ComparisonRowData[];
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ rows }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => setHasOverflow(el.scrollWidth > el.clientWidth + 2);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [rows]);

  return (
    <div className="mt-3">
      {hasOverflow && (
        <div className="text-[11px] font-semibold text-[var(--accent)] mb-1.5 sm:hidden">
          اسحب الجدول أفقيًا ←
        </div>
      )}
      <div ref={scrollRef} className="table-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">الحكم</th>
            <th scope="col">الحروف</th>
            <th scope="col">الغنة</th>
            <th scope="col">الخلاصة</th>
            <th scope="col">مثال</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              <td>
                <span
                  className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs sm:text-sm font-bold t-${row.variant}`}
                >
                  {row.ruleName}
                </span>
              </td>
              <td>{row.letters}</td>
              <td>{row.ghunnah}</td>
              <td>{row.summary}</td>
              <td>
                <span className="q">{row.example}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};
