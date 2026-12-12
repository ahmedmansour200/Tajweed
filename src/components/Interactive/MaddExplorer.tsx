import React, { useState } from 'react';
import { AudioWaveform } from 'lucide-react';
import { MADD_EXPLORER_ITEMS } from '../../data/lettersProfile';

export const MaddExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(MADD_EXPLORER_ITEMS[0].id);
  const active =
    MADD_EXPLORER_ITEMS.find((item) => item.id === selectedId) ??
    MADD_EXPLORER_ITEMS[0];

  return (
    <div className="bento-card p-5 sm:p-6 mt-6" id="madd-explorer">
      <div className="flex items-center gap-2">
        <AudioWaveform className="w-5 h-5 text-[var(--madd)]" />
        <h3 className="text-lg font-bold text-[var(--fg)]">دليل المدود السريع</h3>
      </div>
      <p className="text-sm text-[var(--muted)] mt-0.5">
        اضغط أي نوع من أنواع المدود لمعرفة سببه وحكمه ومقداره بالحركات والأمثلة.
      </p>

      <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="أنواع المدود">
        {MADD_EXPLORER_ITEMS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`px-3.5 min-h-[44px] py-2 rounded-full text-xs sm:text-sm font-semibold border-2 cursor-pointer transition-transform hover:-translate-y-0.5 t-${item.variant} ${
                isSelected ? 'border-[var(--fg)] shadow-sm' : 'border-transparent'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 p-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] space-y-2.5"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold t-${active.variant}`}
          >
            {active.name}
          </span>
          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-bold t-izhar">
            الحكم: {active.ruling}
          </span>
          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-bold t-madd">
            المقدار: {active.harakat}
          </span>
        </div>

        <p className="text-sm sm:text-base">
          <b>التصنيف:</b> {active.category} · <b>السبب:</b> {active.cause}
        </p>
        <p className="text-sm sm:text-base">{active.definition}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          {active.examples.map((ex, idx) => (
            <span
              key={idx}
              className="font-display text-xl px-3 py-1 rounded-xl border border-[var(--line)] bg-[var(--surface)]"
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

        {active.notes && (
          <div className="p-3 rounded-xl bg-[var(--accent-soft)] text-sm">
            <b className="text-[var(--accent)]">ملاحظة:</b> {active.notes}
          </div>
        )}
      </div>
    </div>
  );
};
