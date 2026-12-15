import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Share, X } from 'lucide-react';
import { usePwaInstall, type IosBrowserKind } from '../../hooks/usePwaInstall';

interface PwaInstallBannerProps {
  isHome: boolean;
  isFocusMode: boolean;
}

interface IosCopyContent {
  title: string;
  description: string;
  showCopyLink: boolean;
  icon: 'share' | 'external';
}

const IOS_COPY_BY_BROWSER: Record<IosBrowserKind, IosCopyContent> = {
  safari: {
    title: 'أضف «مفتاح التلاوة» إلى الشاشة الرئيسية',
    description:
      'اضغط على زر المشاركة في Safari ثم اختر «إضافة إلى الشاشة الرئيسية» للتصفح دون إنترنت.',
    showCopyLink: false,
    icon: 'share',
  },
  'alt-browser': {
    title: 'أضف «مفتاح التلاوة» إلى الشاشة الرئيسية',
    description:
      'افتح قائمة المتصفح أو زر المشاركة واختر «إضافة إلى الشاشة الرئيسية» إن وُجد. لتجربة التطبيق الكاملة (دون إنترنت وبشاشة مستقلة) يُفضّل فتح الرابط في Safari.',
    showCopyLink: true,
    icon: 'share',
  },
  'in-app-webview': {
    title: 'افتح «مفتاح التلاوة» في Safari للتثبيت',
    description:
      'لا يمكن تثبيت التطبيق من داخل هذا المتصفح المدمج. اضغط على قائمة ⋯ واختر «الفتح في Safari» أو انسخ الرابط وافتحه في Safari.',
    showCopyLink: true,
    icon: 'external',
  },
};

function fallbackCopyText(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const PwaInstallBanner: React.FC<PwaInstallBannerProps> = ({
  isHome,
  isFocusMode,
}) => {
  const {
    iosBrowser,
    canShowAndroidInstall,
    canShowIosHint,
    promptInstall,
    dismissInstall,
  } = usePwaInstall();

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(id);
  }, [copied]);

  if (isFocusMode) return null;

  const showAndroid = canShowAndroidInstall && isHome;
  const showIos = canShowIosHint && !showAndroid;

  if (!showAndroid && !showIos) {
    return null;
  }

  const iosContent = IOS_COPY_BY_BROWSER[iosBrowser];

  const handleCopyLink = async () => {
    const url = window.location.href;
    let didCopy = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
        didCopy = true;
      } else {
        didCopy = fallbackCopyText(url);
      }
    } catch {
      didCopy = fallbackCopyText(url);
    }
    if (didCopy) {
      setCopied(true);
    }
  };

  return (
    <section
      aria-label="تثبيت التطبيق"
      className="bento-card p-4 sm:p-5 mb-6 border-[var(--accent)]/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5"
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
        <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center shrink-0">
          {showIos ? (
            iosContent.icon === 'external' ? (
              <ExternalLink className="w-5 h-5" />
            ) : (
              <Share className="w-5 h-5" />
            )
          ) : (
            <Download className="w-5 h-5" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm sm:text-base font-bold text-[var(--fg)] leading-snug">
            {showIos ? iosContent.title : 'ثبّت التطبيق على هاتفك'}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 leading-relaxed">
            {showIos
              ? iosContent.description
              : 'افتح جميع الأبواب والألعاب فورًا دون اتصال بالإنترنت وبواجهة مستقلة.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
        {showAndroid && (
          <button
            type="button"
            onClick={() => void promptInstall()}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-xs sm:text-sm font-bold cursor-pointer hover:opacity-95 min-h-[44px]"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>تثبيت التطبيق</span>
          </button>
        )}

        {showIos && iosContent.showCopyLink && (
          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-xs sm:text-sm font-bold cursor-pointer hover:opacity-95 min-h-[44px]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>تم نسخ الرابط ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" />
                <span>نسخ الرابط</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={dismissInstall}
          aria-label="إخفاء دعوة التثبيت"
          className="w-11 h-11 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)] grid place-items-center cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
