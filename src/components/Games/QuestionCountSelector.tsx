import React from 'react';
import { Hash, Minus, Plus } from 'lucide-react';
import { toArabicDigits, toWesternDigits } from '../../utils/arabicPlural';

interface QuestionCountSelectorProps {
  maxCount: number;
  value: number;
  onChange: (count: number) => void;
  unitLabel?: string;
  presets?: number[];
}

export const QuestionCountSelector: React.FC<QuestionCountSelectorProps> = ({
  maxCount,
  value,
  onChange,
  unitLabel = 'سؤال',
  presets = [5, 10, 15, 20],
}) => {
  const safeMax = Math.max(1, maxCount);
  const clamp = (n: number) => Math.min(safeMax, Math.max(1, Math.round(n)));

  const validPresets = presets.filter((p) => p >= 1 && p < safeMax);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = toWesternDigits(e.target.value).replace(/\D/g, '');
    if (!normalized) return;
    const parsed = parseInt(normalized, 10);
    if (Number.isNaN(parsed)) return;
    onChange(clamp(parsed));
  };

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="question-count-input"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--fg)]"
        >
          <Hash className="w-4 h-4 text-[var(--accent)]" />
          <span>اختر عدد الأسئلة ({unitLabel})</span>
        </label>
        <span className="text-xs text-[var(--muted)]">
          المتاح: ١ – {toArabicDigits(safeMax)} {unitLabel}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Preset Pills + All */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="اختيارات سريعة لعدد الأسئلة">
          {validPresets.map((preset) => {
            const active = value === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onChange(preset)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer min-h-[44px] min-w-[44px] ${
                  active
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]'
                    : 'bg-[var(--surface)] border-[var(--line)] text-[var(--fg)] hover:border-[var(--accent)]'
                }`}
              >
                {toArabicDigits(preset)}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onChange(safeMax)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer min-h-[44px] ${
              value === safeMax
                ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]'
                : 'bg-[var(--surface)] border-[var(--line)] text-[var(--fg)] hover:border-[var(--accent)]'
            }`}
          >
            الكل ({toArabicDigits(safeMax)})
          </button>
        </div>

        {/* Custom Stepper */}
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => onChange(clamp(value - 1))}
            disabled={value <= 1}
            aria-label="إنقاص العدد"
            className="w-11 h-11 rounded-lg grid place-items-center text-[var(--fg)] hover:bg-[var(--bg)] disabled:opacity-40 cursor-pointer disabled:cursor-default"
          >
            <Minus className="w-4 h-4" />
          </button>

          <input
            id="question-count-input"
            type="text"
            inputMode="numeric"
            value={toArabicDigits(value)}
            onChange={handleInputChange}
            aria-label="تحديد عدد الأسئلة يدويًا"
            className="w-12 text-center bg-transparent text-sm font-bold text-[var(--fg)] focus:outline-none"
          />

          <button
            type="button"
            onClick={() => onChange(clamp(value + 1))}
            disabled={value >= safeMax}
            aria-label="زيادة العدد"
            className="w-11 h-11 rounded-lg grid place-items-center text-[var(--fg)] hover:bg-[var(--bg)] disabled:opacity-40 cursor-pointer disabled:cursor-default"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
