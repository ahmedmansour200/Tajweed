import React from 'react';
import type { RuleCardData, SubCardData } from '../types/tajweed';
import { ExampleTable } from './ExampleTable';
import { RichText } from './RichText';

interface RuleCardProps {
  rule: RuleCardData;
  bottomSubCardsHeading?: string;
  bottomSubCards?: SubCardData[];
}

export const RuleCard: React.FC<RuleCardProps> = ({
  rule,
  bottomSubCardsHeading,
  bottomSubCards,
}) => {
  const renderSubCards = (cards: SubCardData[], heading?: string) => (
    <div className="space-y-2.5">
      {heading && <p className="font-bold text-sm text-[var(--fg)]">{heading}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((sub, idx) => {
          const subVariant = sub.variant ?? rule.variant;
          return (
            <div
              key={idx}
              className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 min-w-0"
            >
              <h4
                className="text-sm font-bold mb-1.5"
                style={{ color: `var(--${subVariant})` }}
              >
                {sub.title}
              </h4>
              {sub.segments && (
                <p className="text-sm sm:text-base leading-relaxed">
                  <RichText segments={sub.segments} />
                </p>
              )}
              {sub.letters && (
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {sub.letters.map((lt) => (
                    <span
                      key={lt}
                      className={`font-display text-2xl font-bold w-10 h-10 sm:w-11 sm:h-11 grid place-items-center rounded-lg t-${subVariant}`}
                    >
                      {lt}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <article className="bento-card overflow-hidden mt-5" id={rule.id}>
      <header
        className={`px-5 py-3.5 flex flex-wrap items-center gap-2 sm:gap-4 t-${rule.variant}`}
      >
        <h3 className="text-lg sm:text-xl font-bold">{rule.title}</h3>
        <span className="ms-auto text-xs sm:text-sm font-bold opacity-90">
          {rule.tagline}
        </span>
      </header>

      <div className="p-4 sm:p-5 space-y-5 min-w-0">
        {rule.definitions.length > 0 && (
          <dl className="rule-dl">
            {rule.definitions.map((def, idx) => (
              <React.Fragment key={idx}>
                <dt id={def.id}>{def.term}</dt>
                <dd className="leading-relaxed">
                  <RichText segments={def.segments} />
                </dd>
              </React.Fragment>
            ))}

            {rule.letters && (
              <>
                <dt>حروفه ({rule.letters.length})</dt>
                <dd>
                  <div className="flex flex-wrap gap-2">
                    {rule.letters.map((lt) => (
                      <span
                        key={lt}
                        className={`font-display text-2xl sm:text-[26px] font-bold w-11 h-11 sm:w-12 sm:h-12 grid place-items-center rounded-lg t-${rule.variant}`}
                      >
                        {lt}
                      </span>
                    ))}
                  </div>
                  {rule.lettersAfterSegments && (
                    <p className="mt-2 leading-relaxed">
                      <RichText segments={rule.lettersAfterSegments} />
                    </p>
                  )}
                </dd>
              </>
            )}
          </dl>
        )}

        {rule.steps && (
          <div className="space-y-2.5">
            <p className="font-bold text-sm">{rule.steps.heading}</p>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 list-none p-0 m-0">
              {rule.steps.items.map((step, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-sm"
                >
                  <b className="block text-xs text-[var(--iqlab)] mb-1">
                    {step.label}
                  </b>
                  {step.text}
                </li>
              ))}
            </ol>
          </div>
        )}

        {rule.subCards && renderSubCards(rule.subCards, rule.subCardsHeading)}

        {rule.notes?.map((note, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-[var(--accent-soft)] p-3.5 sm:p-4 text-sm sm:text-base leading-relaxed [&_b]:text-[var(--accent)]"
          >
            <RichText segments={note.segments} />
          </div>
        ))}

        {rule.tables?.map((table, idx) => (
          <ExampleTable key={idx} data={table} variant={rule.variant} />
        ))}

        {bottomSubCards && renderSubCards(bottomSubCards, bottomSubCardsHeading)}

        {rule.ghunnahLevels && (
          <div className="space-y-2.5">
            <p className="font-bold text-sm">{rule.ghunnahLevels.heading}</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {rule.ghunnahLevels.items.map((item) => (
                <div
                  key={item.rank}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-sm"
                >
                  <span className="block text-xs font-bold text-[var(--muted)] mb-0.5">
                    {item.rank}
                  </span>
                  {item.text}
                </div>
              ))}
            </div>
            <p className="text-sm text-[var(--muted)]">
              {rule.ghunnahLevels.footnote}
            </p>
          </div>
        )}

        {rule.extraChips && (
          <div className="space-y-2">
            {rule.extraChipsHeading && (
              <h4 className="text-sm font-bold">{rule.extraChipsHeading}</h4>
            )}
            <div className="flex flex-wrap gap-2">
              {rule.extraChips.map((chip, idx) => (
                <span
                  key={idx}
                  className="font-display text-xl px-3.5 py-1 rounded-xl border border-[var(--line)] bg-[var(--bg)]"
                >
                  {chip.text}
                  {chip.ref && (
                    <small className="block font-sans text-[11px] text-[var(--muted)]">
                      {chip.ref}
                    </small>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
