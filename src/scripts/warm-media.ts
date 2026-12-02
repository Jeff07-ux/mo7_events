// Warm below-the-fold media once the page has loaded (same approach as the Sideline site).
// With loading="lazy" / preload="none" the browser only asks when media is close to the screen, and a normal
// scroll reaches it before the reply arrives: photos pop in late and reels start on a blank poster.
// After `load`, in idle time:
//   1. lazy images switch to eager, nearest to the viewport first, then decode one by one, so nothing
//      decodes mid-scroll;
//   2. video posters are fetched, and short preview loops (reels, ~200 KB) are preloaded;
//      full films stay on metadata only (they are ~10 MB each).
// Skipped on Save-Data and 2G/3G connections, where lazy loading is the better trade.
export function warmMedia() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c && (c.saveData || /(^|-)2g|3g/.test(c.effectiveType || ''))) return;
  type IdleFn = (cb: () => void, o?: { timeout: number }) => number;
  const idle: IdleFn = (window as unknown as { requestIdleCallback?: IdleFn }).requestIdleCallback || ((f) => window.setTimeout(f, 200));
  const top = (el: Element) => el.getBoundingClientRect().top;

  const run = () => idle(() => {
    // Images: nearest first.
    const imgs = [...document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')].sort((a, b) => top(a) - top(b));
    imgs.forEach((img) => { img.loading = 'eager'; });
    const all = [...document.querySelectorAll<HTMLImageElement>('main img, footer img')].filter((i) => i.currentSrc || i.src);
    const next = () => { const img = all.shift(); if (!img) return; img.decode().catch(() => {}).finally(() => idle(next, { timeout: 1000 })); };
    idle(next, { timeout: 1000 });

    // Video posters and short preview loops.
    const vids = [...document.querySelectorAll<HTMLVideoElement>('video')].sort((a, b) => top(a) - top(b));
    vids.forEach((v) => {
      if (v.poster) { const p = new Image(); p.decoding = 'async'; p.src = v.poster; }
      const src = v.currentSrc || v.querySelector('source')?.getAttribute('src') || v.getAttribute('src') || '';
      const isPreview = src.includes('/preview/') || v.hasAttribute('data-reel');
      if (isPreview) { v.preload = 'auto'; }
      else if (v.preload === 'none') { v.preload = 'metadata'; }
    });
  }, { timeout: 2000 });

  if (document.readyState === 'complete') run(); else addEventListener('load', run, { once: true });
}
