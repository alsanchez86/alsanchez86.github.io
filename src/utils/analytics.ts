import type { GAEventMap } from '@/types/analytics';

export const PUBLIC_GA_MEASUREMENT_ID =
  import.meta.env.PUBLIC_GA_MEASUREMENT_ID?.trim() ?? '';

/**
 * Checks whether GA4 is configured and enabled for the current build.
 */
export const IS_GA_ENABLED = Boolean(
  import.meta.env.PROD && PUBLIC_GA_MEASUREMENT_ID,
);

/**
 * Checks whether GA4 is initialized in the browser and ready to send events.
 */
export function isGAReady(): boolean {
  return (
    IS_GA_ENABLED &&
    typeof window !== 'undefined' &&
    typeof window.gtag === 'function'
  );
}

/**
 * Sends a typed custom event to GA4 when analytics is enabled and ready.
 */
export function trackEvent<K extends keyof GAEventMap>(
  eventName: K,
  params: GAEventMap[K] = {} as GAEventMap[K],
): void {
  if (isGAReady()) {
    window.gtag?.('event', eventName, {
      transport_type: 'beacon',
      ...params,
    });
  }
}

/**
 * Attaches delegated `click` and middle-click (`auxclick`) listeners on `document`
 * that send a typed GA4 event when a matching element is interacted with.
 *
 * Uses event delegation so listeners persist across Astro `<ClientRouter />`
 * navigations without re-binding on every page load. Call at module top level
 * (not inside `astro:page-load`) to avoid duplicate listeners.
 *
 * @template K - A valid event name key from `GAEventMap`.
 * @param selector - CSS selector matched via `Element.closest()` to identify the target element.
 * @param eventName - Typed GA4 event name to send via `trackEvent`.
 * @param getParams - Callback invoked on interaction to build the event payload from the matched element.
 */
export function trackEventClick<K extends keyof GAEventMap>(
  selector: string,
  eventName: K,
  getParams: (element: Element) => GAEventMap[K],
): void {
  if (typeof document !== 'undefined' && IS_GA_ENABLED) {
    const handleInteraction = (event: Event) => {
      const element =
        event.target instanceof Element ? event.target.closest(selector) : null;

      const isValidClick =
        event.type === 'click' ||
        (event instanceof MouseEvent && event.button === 1);

      if (element && isValidClick) {
        trackEvent(eventName, getParams(element));
      }
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('auxclick', handleInteraction);
  }
}
