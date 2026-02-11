declare global {
  interface Window {
    mraid?: {
      open: (url: string) => void;
      isViewable: () => boolean;
    };
  }
}

const APP_STORE_URL = 'https://apps.apple.com/app/your-app-id';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=your.app.id';

function isIOS(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

function isAndroid(): boolean {
  return /Android/.test(navigator.userAgent);
}

function getStoreUrl(): string {
  if (isIOS()) {
    return APP_STORE_URL;
  }
  if (isAndroid()) {
    return PLAY_STORE_URL;
  }
  return APP_STORE_URL;
}

export function openStore(): void {
  const url = getStoreUrl();
  
  if (window.mraid && typeof window.mraid.open === 'function') {
    window.mraid.open(url);
  } else {
    window.open(url, '_blank');
  }
}

export function setStoreUrls(_iosUrl: string, _androidUrl: string): void {
}
