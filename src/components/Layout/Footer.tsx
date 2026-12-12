import React from 'react';

export const Footer: React.FC = React.memo(() => {
  return (
    <footer className="mt-12 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--muted)]">
      <span className="font-semibold text-[var(--accent)]">
        Ahmed Mansour &copy; 2026
      </span>
      <span>مفتاح التلاوة · مرجع تفاعلي مبني على كتاب «غاية المريد في علم التجويد»</span>
    </footer>
  );
});

Footer.displayName = 'Footer';
