import React, { useEffect, useState } from 'react';
import { RefreshCw, Wifi, WifiOff, X } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

export const PwaStatusBar: React.FC = () => {
  const { isOnline, justReconnected, dismissReconnected } = useOnlineStatus();
  const [offlineToastDismissed, setOfflineToastDismissed] = useState(false);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;

      const checkUpdate = () => {
        if (navigator.onLine) {
          void registration.update().catch(() => {
            // Ignore network/update check failures when offline
          });
        }
      };

      const intervalId = window.setInterval(checkUpdate, UPDATE_CHECK_INTERVAL_MS);

      const onVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          checkUpdate();
        }
      };

      document.addEventListener('visibilitychange', onVisibilityChange);
      window.addEventListener('focus', checkUpdate);

      // Clean up when page unloads
      window.addEventListener(
        'beforeunload',
        () => {
          window.clearInterval(intervalId);
          document.removeEventListener('visibilitychange', onVisibilityChange);
          window.removeEventListener('focus', checkUpdate);
        },
        { once: true }
      );
    },
  });

  useEffect(() => {
    if (isOnline) {
      setOfflineToastDismissed(false);
    }
  }, [isOnline]);

  const showOfflineBanner = !isOnline && !offlineToastDismissed;
  const showOnlineBanner = isOnline && justReconnected;

  if (!needRefresh && !showOfflineBanner && !showOnlineBanner) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:start-6 z-40 flex flex-col gap-2 max-w-md pointer-events-none"
      aria-live="polite"
    >
      {needRefresh && (
        <div
          role="status"
          className="pointer-events-auto bento-card p-3.5 shadow-xl border-[var(--accent)]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
            <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center shrink-0">
              <RefreshCw className="w-4 h-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-bold text-[var(--fg)]">
                يتوفر تحديث جديد
              </div>
              <div className="text-[11px] text-[var(--muted)] leading-relaxed">
                أعد التحميل لتطبيق أحدث نسخة من «مفتاح التلاوة».
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={() => void updateServiceWorker(true)}
              className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] text-xs font-bold cursor-pointer hover:opacity-95 min-h-[44px]"
            >
              تحديث
            </button>
            <button
              type="button"
              onClick={() => setNeedRefresh(false)}
              aria-label="تأجيل التحديث"
              className="w-11 h-11 rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--fg)] grid place-items-center cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {showOfflineBanner && (
        <div
          role="status"
          className="pointer-events-auto bento-card px-3.5 py-2.5 shadow-lg border-[var(--iqlab)]/40 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--fg)]">
            <WifiOff className="w-4 h-4 text-[var(--iqlab)] shrink-0" />
            <span>أنت الآن دون اتصال — التطبيق يعمل كالمعتاد</span>
          </div>
          <button
            type="button"
            onClick={() => setOfflineToastDismissed(true)}
            aria-label="إغلاق تنبيه عدم الاتصال"
            className="w-11 h-11 rounded-xl text-[var(--muted)] hover:text-[var(--fg)] grid place-items-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {showOnlineBanner && (
        <div
          role="status"
          className="pointer-events-auto bento-card px-3.5 py-2.5 shadow-lg border-[var(--idgham)]/40 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--fg)]">
            <Wifi className="w-4 h-4 text-[var(--idgham)] shrink-0" />
            <span>عاد الاتصال بالإنترنت</span>
          </div>
          <button
            type="button"
            onClick={dismissReconnected}
            aria-label="إغلاق تنبيه عودة الاتصال"
            className="w-11 h-11 rounded-xl text-[var(--muted)] hover:text-[var(--fg)] grid place-items-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
