import React from 'react';
import type { ExampleTableData, RuleVariant } from '../types/tajweed';

interface ExampleTableProps {
  data: ExampleTableData;
  variant: RuleVariant;
  solo?: boolean;
}

export const ExampleTable: React.FC<ExampleTableProps> = ({
  data,
  variant,
  solo,
}) => {
  return (
    <div className={solo ? 'mt-4' : ''}>
      {data.title && (
        <h4 className="text-sm font-bold mb-2 text-[var(--fg)]">{data.title}</h4>
      )}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {data.headers.map((header, idx) => (
                <th key={idx} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {data.hasLetterColumn && row.letter && (
                  <td
                    className={`font-display text-2xl font-bold w-12 whitespace-nowrap t-${variant}`}
                  >
                    {row.letter}
                  </td>
                )}
                {row.cells.map((cell, cellIdx) => {
                  const isPairedLetter =
                    data.pairedLetterColumns && cellIdx % 2 === 0;

                  if (isPairedLetter) {
                    return (
                      <td
                        key={cellIdx}
                        className={`font-display text-2xl font-bold w-12 whitespace-nowrap t-${variant}`}
                      >
                        {cell.examples[0]?.text}
                      </td>
                    );
                  }

                  if (cell.examples.length > 1) {
                    return (
                      <td key={cellIdx}>
                        <div className="flex flex-wrap gap-2">
                          {cell.examples.map((ex, exIdx) => (
                            <span
                              key={exIdx}
                              className="font-display text-xl px-2.5 py-0.5 rounded-lg border border-[var(--line)] bg-[var(--bg)]"
                            >
                              {ex.text}
                              {ex.ref && (
                                <small className="block font-sans text-[11px] text-[var(--muted)]">
                                  {ex.ref}
                                </small>
                              )}
                            </span>
                          ))}
                        </div>
                      </td>
                    );
                  }

                  const single = cell.examples[0];
                  return (
                    <td key={cellIdx}>
                      {single && (
                        <>
                          <span className="q">{single.text}</span>
                          {single.ref && (
                            <span className="block text-[11px] text-[var(--muted)]">
                              {single.ref}
                            </span>
                          )}
                        </>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
