import React, { useEffect, useRef } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { useSearch } from '../../hooks/useSearch';
import { chapterPath } from '../../routes';
import { toArabicDigits } from '../../utils/arabicPlural';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { query, setQuery, results, isIndexing } = useSearch(isOpen);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen, setQuery]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="البحث الشامل في أبواب التجويد"
    >
      <div
        className="w-full max-w-2xl bento-card shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--line)]">
          <Search className="w-5 h-5 text-[var(--accent)] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن حكم، مصطلح، أو مثال قرآني (مثل: الإقلاب، القلقلة، عوجا)..."
            className="w-full bg-transparent text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="p-1.5 rounded-lg text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--fg)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {isIndexing ? (
            <div className="py-10 text-center text-sm text-[var(--muted)]">
              جارٍ تجهيز فهرس البحث...
            </div>
          ) : query.trim().length < 2 ? (
            <div className="py-10 text-center text-sm text-[var(--muted)]">
              اكتب حرفين على الأقل للبحث الفوري في جميع الأبواب الستة عشر.
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--muted)]">
              لا توجد نتائج مطابقة لـ «{query}»
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {results.map((res, idx) => (
                <button
                  key={`${res.chapterId}-${idx}`}
                  type="button"
                  onClick={() => {
                    const target = res.sectionId
                      ? `${chapterPath(res.chapterId)}#${res.sectionId}`
                      : chapterPath(res.chapterId);
                    onNavigate(target);
                    onClose();
                  }}
                  className="w-full text-start p-3 rounded-xl hover:bg-[var(--accent-soft)] transition-colors cursor-pointer flex items-start gap-3"
                >
                  <BookOpen className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                        الباب {toArabicDigits(res.chapterNumber)}
                      </span>
                      <span className="font-semibold text-[var(--fg)] text-sm">
                        {res.matchTitle}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--muted)] mt-1 truncate">
                      {res.chapterTitle} — {res.snippet}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
