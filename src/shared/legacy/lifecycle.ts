/**
 * Lifecycle for page scripts written for standalone pages.
 *
 * AIGoPath's and KurdishPath's page logic was written for sites where every
 * navigation reloaded the page, so nothing ever had to be undone: document-
 * level key handlers, window resize listeners, intervals, observers, Web
 * Workers. Inside one application those would outlive their page — the
 * lesson player's arrow-key handler would keep stepping code while you study
 * Turkish.
 *
 * A `Lifecycle` is handed to each mounted page. Everything registered through
 * it is torn down when the page unmounts.
 */

type Timer = ReturnType<typeof setTimeout>;

export interface Lifecycle {
  /** addEventListener that is removed on unmount. */
  on: <K extends string>(
    target: EventTarget,
    type: K,
    handler: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions,
  ) => void;
  setTimeout: (handler: () => void, ms?: number) => Timer;
  setInterval: (handler: () => void, ms?: number) => Timer;
  clearTimeout: (id: Timer | undefined) => void;
  clearInterval: (id: Timer | undefined) => void;
  /** Registers any other teardown (observers, workers, injected nodes). */
  add: (dispose: () => void) => void;
  /** False once the page has unmounted — long async work should check it. */
  readonly active: boolean;
  dispose: () => void;
}

export function createLifecycle(): Lifecycle {
  const disposers: Array<() => void> = [];
  const timeouts = new Set<Timer>();
  const intervals = new Set<Timer>();
  let active = true;

  return {
    on(target, type, handler, options) {
      target.addEventListener(type, handler, options);
      disposers.push(() => target.removeEventListener(type, handler, options));
    },
    setTimeout(handler, ms) {
      const id = globalThis.setTimeout(() => {
        timeouts.delete(id);
        if (active) handler();
      }, ms);
      timeouts.add(id);
      return id;
    },
    setInterval(handler, ms) {
      const id = globalThis.setInterval(() => {
        if (active) handler();
      }, ms);
      intervals.add(id);
      return id;
    },
    clearTimeout(id) {
      if (id === undefined) return;
      globalThis.clearTimeout(id);
      timeouts.delete(id);
    },
    clearInterval(id) {
      if (id === undefined) return;
      globalThis.clearInterval(id);
      intervals.delete(id);
    },
    add(dispose) {
      disposers.push(dispose);
    },
    get active() {
      return active;
    },
    dispose() {
      if (!active) return;
      active = false;
      timeouts.forEach((id) => globalThis.clearTimeout(id));
      intervals.forEach((id) => globalThis.clearInterval(id));
      timeouts.clear();
      intervals.clear();
      for (let i = disposers.length - 1; i >= 0; i -= 1) {
        try {
          disposers[i]();
        } catch (error) {
          console.warn('[OS Academy] page cleanup failed', error);
        }
      }
      disposers.length = 0;
    },
  };
}
