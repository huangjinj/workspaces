export function trackContactClick(method: 'email' | 'phone' | 'weChat' | string) {
  try {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'contact_click', { method });
    } else if (typeof window !== 'undefined' && (window as any).dataLayer) {
      (window as any).dataLayer.push({ event: 'contact_click', method });
    } else {
      // Fallback for development
      // eslint-disable-next-line no-console
      console.log('trackContactClick', method);
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('Analytics error', e);
  }
}