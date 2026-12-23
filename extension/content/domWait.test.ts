import { afterEach, describe, expect, it } from 'vitest';
import { waitForElement } from './domWait';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('waitForElement', () => {
  it('resolves with an element that is added after the call', async () => {
    const pending = waitForElement('#menu');

    const menu = document.createElement('div');
    menu.id = 'menu';
    document.body.appendChild(menu);

    await expect(pending).resolves.toBe(menu);
  });

  /**
   * TODO: waitForElement rejects when nothing matches before the timeout.
   *
   * Use vi.useFakeTimers(), pass a short timeoutMs, advance past it, and expect
   * the "Timed out waiting for selector" error.
   */

  /**
   * TODO: waitForElement resolves right away when the element already exists.
   */
});

/**
 * TODO: waitForMoreItems resolves instead of rejecting on timeout.
 *
 * It is a best-effort wait, so with no new items it should still resolve once
 * the timer runs out (fake timers).
 */

/**
 * TODO: waitForCountBelow resolves when items are removed and rejects on timeout.
 */

/**
 * TODO: removeYTPremiumPopup clicks only spans whose text is exactly "Not now".
 *
 * New file: removeYTPremiumPopup.test.ts. Spy on click() for a matching and a
 * non-matching span.
 */

/**
 * TODO: removeWatchLaterVideosFromPage empties a fake playlist.
 *
 * New file: removeWatchLaterVideosFromPage.test.ts. Build ytd-playlist-video-renderer
 * items whose menu removes the top item, then expect 'done' and one onProgress
 * call per removal. Also cover 'stopped' when shouldStop flips. A missing
 * "Remove from" option retries forever, so always bound the loop with shouldStop.
 */

/**
 * TODO: content, background and popup message handling.
 *
 * These run on import, so stub globalThis.chrome with vi.fn() handlers, then
 * vi.resetModules() and import() the module inside each test.
 */
