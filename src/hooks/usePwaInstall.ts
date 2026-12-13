import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type IosBrowserKind = 'safari' | 'alt-browser' | 'in-app-webview';

const DISMISS_KEY = 'miftah-pwa-install-dismissed-v1';

function checkStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  const isMediaStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  return isMediaStandalone || nav.standalone === true;
}

function checkIsIosDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent || '';
  const maxTouchPoints = window.navigator.maxTouchPoints ?? 0;

  const isLegacyIos =
    /iPad|iPhone|iPod/i.test(ua) && !('MSStream' in window);
  const isIpadOsDesktopUa = /Macintosh/i.test(ua) && maxTouchPoints > 1;
  return isLegacyIos || isIpadOsDesktopUa;
}

function detectIosBrowser(): IosBrowserKind {
  if (typeof window === 'undefined') return 'safari';
  const ua = window.navigator.userAgent || '';

  if (
    /FBAN|FBAV|Instagram|Line\/|MicroMessenger|Twitter|Snapchat/i.test(ua)
  ) {
    return 'in-app-webview';
  }

  if (/CriOS|FxiOS|EdgiOS|OPiOS|OPT|DuckDuckGo|GSA/i.test(ua)) {
    return 'alt-browser';
  }

  if (/Version\//i.test(ua) && /Safari\//i.test(ua)) {
    return 'safari';
  }

  return 'alt-browser';
}

function readDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(checkStandalone);
  const [isDismissed, setIsDismissed] = useState<boolean>(readDismissed);
  const [isIosDevice] = useState<boolean>(checkIsIosDevice);
  const [iosBrowser] = useState<IosBrowserKind>(detectIosBrowser);

  useEffect(() => {
    const media = window.matchMedia('(display-mode: standalone)');
    const onDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsInstalled(true);
    };
    media.addEventListener('change', onDisplayModeChange);

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      media.removeEventListener('change', onDisplayModeChange);
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (outcome === 'accepted') {
      setIsInstalled(true);
      return true;
    }
    return false;
  }, [deferredPrompt]);

  const dismissInstall = useCallback(() => {
    setIsDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const canShowAndroidInstall =
    !isInstalled && !isDismissed && deferredPrompt !== null;
  const canShowIosHint =
    !isInstalled && !isDismissed && deferredPrompt === null && isIosDevice;

  return {
    isInstalled,
    iosBrowser,
    canShowAndroidInstall,
    canShowIosHint,
    promptInstall,
    dismissInstall,
  };
}
