import React, { useEffect, useState } from 'react';
import { AlertTriangle, Compass } from 'lucide-react';
import { LETTERS_PROFILES } from '../../data/lettersProfile';
import { ARABIC_LETTERS_ORDER } from '../../data/noonMeemData';
import type { LetterExplorerMode, RuleVariant } from '../../types/tajweed';

interface LetterExplorerProps {
  defaultMode?: LetterExplorerMode;
}

const MODE_LABELS: { id: LetterExplorerMode; label: string }[] = [
  { id: 'noon', label: 'النون الساكنة' },
  { id: 'meem', label: 'الميم الساكنة' },
  { id: 'lam', label: 'لام التعريف (ال)' },
  { id: 'makhraj', label: 'المخرج والصفات' },
];

function getStrengthVariant(strength: string): RuleVariant {
  if (strength === 'أقوى الحروف' || strength === 'قوية') return 'idgham';
  if (strength === 'متوسطة') return 'izhar';
  if (strength === 'ضعيفة') return 'ikhfa';
  return 'iqlab';
}

export const LetterExplorer: React.FC<LetterExplorerProps> = ({
  defaultMode = 'noon',
}) => {
  const [mode, setMode] = useState<LetterExplorerMode>(defaultMode);
  const [selectedLetter, setSelectedLetter] = useState<string>('ب');

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const profile = LETTERS_PROFILES[selectedLetter] ?? LETTERS_PROFILES['ب'];

  const getButtonVariant = (letter: string): RuleVariant => {
    const p = LETTERS_PROFILES[letter];
    if (mode === 'noon') return p.noon.variant;
    if (mode === 'meem') return p.meem.variant;
    if (mode === 'lam') return p.lam.variant;
    return getStrengthVariant(p.sifat.strength);
  };

  const activeVariant = getButtonVariant(profile.letter);

  return (
    <div className="bento-card p-5 sm:p-6 mt-6" id="letter-explorer">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[var(--accent)]" />
            <h3 className="text-lg font-bold text-[var(--fg)]">
              مستكشف الحروف التفاعلي (٢٨ حرفًا)
            </h3>
          </div>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            اختر المبحث ثم اضغط أي حرف لعرض حكمه أو مخرجه وصفاته من «غاية المريد».
          </p>
        </div>

        <div
          className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-1 gap-1.5"
          role="group"
          aria-label="اختر مبحث الاستكشاف"
        >
          {MODE_LABELS.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(item.id)}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[44px] text-center ${
                  active
                    ? 'bg-[var(--accent)] text-white dark:text-[#0B0F14]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(52px,1fr))] gap-2 mt-4"
        role="group"
        aria-label="حروف الهجاء الثمانية والعشرون"
      >
        {ARABIC_LETTERS_ORDER.map((letter) => {
          const variant = getButtonVariant(letter);
          const isSelected = selectedLetter === letter;
          return (
            <button
              key={letter}
              type="button"
              aria-pressed={isSelected}
              aria-label={`حرف ${letter}`}
              onClick={() => setSelectedLetter(letter)}
              className={`font-display text-2xl sm:text-[26px] font-bold h-11 sm:h-[52px] min-w-[42px] rounded-xl border-2 cursor-pointer transition-transform hover:-translate-y-0.5 t-${variant} ${
                isSelected ? 'border-[var(--fg)] shadow-sm' : 'border-transparent'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 p-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] flex flex-wrap items-center gap-4"
        aria-live="polite"
      >
        <div
          className={`font-display text-4xl font-bold w-14 h-14 sm:w-16 sm:h-16 rounded-xl grid place-items-center shrink-0 t-${activeVariant}`}
          aria-hidden="true"
        >
          {profile.letter}
        </div>

        {mode === 'noon' && (
          <div className="flex-1 min-w-[220px] space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold t-${profile.noon.variant}`}
              >
                {profile.noon.ruleName}
              </span>
              <span className="inline-flex items-baseline gap-2 px-3 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                <span className="q">{profile.noon.example.text}</span>
                {profile.noon.example.ref && (
                  <small className="text-[11px] text-[var(--muted)]">
                    {profile.noon.example.ref}
                  </small>
                )}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--fg)]">
              {profile.noon.explanation}
            </p>
          </div>
        )}

        {mode === 'meem' && (
          <>
            <div className="flex-1 min-w-[220px] space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold t-${profile.meem.variant}`}
                >
                  {profile.meem.ruleName}
                </span>
                <span className="inline-flex items-baseline gap-2 px-3 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                  <span className="q">{profile.meem.example.text}</span>
                  {profile.meem.example.ref && (
                    <small className="text-[11px] text-[var(--muted)]">
                      {profile.meem.example.ref}
                    </small>
                  )}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[var(--fg)]">
                {profile.meem.explanation}
              </p>
            </div>
            {profile.meem.warning && (
              <div
                className="w-full p-3 rounded-xl border text-sm font-medium flex items-start gap-2"
                style={{
                  backgroundColor: 'var(--warn-bg)',
                  color: 'var(--warn-fg)',
                  borderColor: 'var(--warn-border)',
                }}
                role="note"
              >
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{profile.meem.warning}</span>
              </div>
            )}
          </>
        )}

        {mode === 'lam' && (
          <div className="flex-1 min-w-[220px] space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold t-${profile.lam.variant}`}
              >
                لام {profile.lam.type}
              </span>
              <span className="inline-flex items-baseline gap-2 px-3 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                <span className="q">{profile.lam.example.text}</span>
                {profile.lam.example.ref && (
                  <small className="text-[11px] text-[var(--muted)]">
                    {profile.lam.example.ref}
                  </small>
                )}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--fg)]">
              {profile.lam.explanation}
            </p>
          </div>
        )}

        {mode === 'makhraj' && (
          <div className="flex-1 min-w-[220px] space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold t-${activeVariant}`}
              >
                {profile.name} · {profile.sifat.strength}
              </span>
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold t-izhar">
                {profile.sifat.tafkheem}
              </span>
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold t-ikhfa">
                لقبه: {profile.makhraj.laqab}
              </span>
            </div>
            <p className="text-sm sm:text-base">
              <b>المخرج العام:</b> {profile.makhraj.general} · <b>المخرج الخاص:</b>{' '}
              {profile.makhraj.specific}.
            </p>
            <p className="text-sm sm:text-base">
              <b>الصفات التي لها ضد:</b> {profile.sifat.withOpposite.join('، ')}.
              {profile.sifat.withoutOpposite.length > 0 && (
                <>
                  {' '}
                  · <b>الصفات التي لا ضد لها:</b>{' '}
                  {profile.sifat.withoutOpposite.join('، ')}.
                </>
              )}
            </p>
            {profile.sifat.tafkheemNote && (
              <div
                className="p-2.5 rounded-xl border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--warn-bg)',
                  color: 'var(--warn-fg)',
                  borderColor: 'var(--warn-border)',
                }}
                role="note"
              >
                {profile.sifat.tafkheemNote}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
