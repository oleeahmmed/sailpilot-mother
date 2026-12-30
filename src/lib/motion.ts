/**
 * Motion primitives shared by components: one scroll loop for the page,
 * visibility helpers and a critically damped spring. Client only.
 */
import { clamp } from "./format";

export const prefersReduced = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- one scroll loop for the whole page ---------- */
type Watcher = () => void;
const watchers = new Set<Watcher>();
let queued = false;
let attached = false;

const flush = () => {
  queued = false;
  watchers.forEach((w) => w());
};
export const queueScroll = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(flush);
  }
};
/** Run `fn` on scroll and resize (and once straight away). Returns the unsubscribe. */
export function watchScroll(fn: Watcher): () => void {
  if (!attached) {
    attached = true;
    addEventListener("scroll", queueScroll, { passive: true });
    addEventListener("resize", queueScroll);
  }
  watchers.add(fn);
  queueScroll();
  return () => {
    watchers.delete(fn);
  };
}

/** Progress 0→1 while a tall section scrolls past its sticky child. */
export function pinned(el: Element, cb: (p: number) => void) {
  return watchScroll(() => {
    const r = el.getBoundingClientRect();
    const span = r.height - innerHeight;
    if (r.bottom < -innerHeight || r.top > innerHeight * 2) return;
    cb(clamp(-r.top / Math.max(1, span)));
  });
}

/** Progress 0→1 while an element travels through the viewport. */
export function through(el: Element, cb: (p: number) => void) {
  return watchScroll(() => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    cb(clamp((innerHeight - r.top) / (innerHeight + r.height)));
  });
}

/* ---------- visibility ---------- */
export function inView(el: Element, enter?: () => void, leave?: () => void, threshold = 0.2) {
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? enter?.() : leave?.()), { threshold });
  io.observe(el);
  return () => io.disconnect();
}
export function once(el: Element, fn: () => void, threshold = 0.35) {
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      io.disconnect();
      fn();
    }
  }, { threshold });
  io.observe(el);
  return () => io.disconnect();
}

/* ---------- spring: critically damped by default, retargets from the live value ---------- */
export type Spring = { to(target: number): void; stop(): void; readonly value: number };
export function spring(
  initial: number,
  onUpdate: (v: number) => void,
  { response = 0.45, damping = 1 }: { response?: number; damping?: number } = {},
): Spring {
  let x = initial, v = 0, target = initial, raf = 0, last = 0;
  const k = (2 * Math.PI / response) ** 2;
  const c = (4 * Math.PI * damping) / response;
  const tick = (now: number) => {
    let dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      v += (-k * (x - target) - c * v) * h;
      x += v * h;
      dt -= h;
    }
    if (Math.abs(v) < 0.001 && Math.abs(x - target) < 0.001) {
      x = target; raf = 0; onUpdate(x); return;
    }
    onUpdate(x);
    raf = requestAnimationFrame(tick);
  };
  return {
    to(t) {
      target = t;
      if (prefersReduced()) { x = t; onUpdate(x); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    },
    stop() { if (raf) cancelAnimationFrame(raf); raf = 0; },
    get value() { return x; },
  };
}
