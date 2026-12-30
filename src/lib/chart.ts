/**
 * The sea chart. Procedural bathymetry (value noise → marching-squares contours),
 * depth soundings, a graticule, and a course that a small sailboat follows
 * between the product harbours. The base is drawn once per size; only the
 * course layer animates.
 */
import { clamp } from "./format";
import { inView, prefersReduced, through } from "./motion";

export type Island = { x: number; y: number; r: number };
export type Point = [number, number];

export type ChartOptions = {
  seed?: number;
  theme?: "day" | "night";
  /** [x, y] in 0..1 */
  compass?: Point;
  /** Land is forced here (the harbours). */
  islands?: (W: number, H: number) => Island[];
  /** Strength 0..1 of open water at a point; keeps text areas quiet. */
  calm?: (u: number, v: number, W: number) => number;
  /** Waypoints in 0..1. */
  route?: (W: number, H: number) => Point[];
};

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}
function noise(seed: number) {
  const r = rng(seed), G = 64, g = Array.from({ length: G * G }, r);
  const at = (x: number, y: number) => g[((y & 63) * G) + (x & 63)];
  const s = (t: number) => t * t * (3 - 2 * t);
  const n = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = s(x - ix), fy = s(y - iy);
    const a = at(ix, iy) + (at(ix + 1, iy) - at(ix, iy)) * fx;
    const b = at(ix, iy + 1) + (at(ix + 1, iy + 1) - at(ix, iy + 1)) * fx;
    return a + (b - a) * fy;
  };
  return (x: number, y: number) => n(x, y) * 0.62 + n(x * 2.1, y * 2.1) * 0.27 + n(x * 4.3, y * 4.3) * 0.11;
}

/** Catmull-Rom through the waypoints, returned as an evenly sampled polyline. */
function spline(pts: Point[], per = 60): Point[] {
  const out: Point[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    for (let j = 0; j < per; j++) {
      const t = j / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)) as Point);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

const THEMES = {
  day: { water: ["#eef2ef", "#e6eeec", "#dbe9e9", "#cde2e5"], land: ["#e9dfc2", "#ddcfa6"], line: "rgba(28,84,104,0.26)", index: "rgba(28,84,104,0.5)", coast: "#6b5d37", grid: "rgba(11,29,44,0.07)", ink: "rgba(11,29,44,0.42)", course: "#c4441d", hull: "#0b1d2c" },
  night: { water: ["#081521", "#0a1a29", "#0c2031", "#0f283b"], land: ["#1b3140", "#24404f"], line: "rgba(140,190,205,0.16)", index: "rgba(140,190,205,0.32)", coast: "#7fa6ae", grid: "rgba(232,240,236,0.05)", ink: "rgba(200,220,225,0.34)", course: "#f06a3c", hull: "#e8f0ec" },
};

/**
 * Draws a chart into two stacked canvases inside `host`. Returns a cleanup.
 * `base` carries the static map, `live` the animated course and boat.
 */
export function drawSeaChart(host: HTMLElement, base: HTMLCanvasElement, live: HTMLCanvasElement, opts: ChartOptions): () => void {
  const theme = THEMES[opts.theme || "day"];
  const reduced = prefersReduced();
  const b = base.getContext("2d")!, l = live.getContext("2d")!;
  let W = 0, H = 0, path: Point[] = [], len: number[] = [], raf = 0, start = 0, visible = false, scrollP = 0, dead = false;

  function field() {
    const f = noise(opts.seed || 11), scale = Math.max(260, Math.min(W, H) * 0.46);
    const islands = opts.islands ? opts.islands(W, H) : [];
    return (px: number, py: number) => {
      const u = px / W, v = py / H;
      const wx = f(px / scale + 9, py / scale + 3), wy = f(px / scale + 31, py / scale + 17);
      let h = f(px / scale + wx * 1.3, py / scale + wy * 1.3) * 0.78;
      if (opts.calm) { const c = opts.calm(u, v, W); h = h * (1 - c) + 0.16 * c; }
      for (const s of islands) {
        const dx = (u - s.x) * W, dy = (v - s.y) * H, R = s.r * Math.min(W, 1100);
        const d = Math.hypot(dx, dy * 1.35) / R * (0.72 + wx * 0.62);
        h += Math.max(0, 1 - d) * 0.62;
      }
      return h;
    };
  }

  function drawBase() {
    const f = field(), step = W < 700 ? 6 : 7, cols = Math.ceil(W / step) + 1, rows = Math.ceil(H / step) + 1;
    const v = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) v[y * cols + x] = f(x * step, y * step);
    const LAND = 0.66;
    const levels = [0.3, 0.38, 0.46, 0.52, 0.575, 0.62, LAND, 0.75, 0.84];
    const fills: [number, string][] = [[0.38, theme.water[1]], [0.5, theme.water[2]], [0.59, theme.water[3]], [LAND, theme.land[0]], [0.79, theme.land[1]]];

    b.fillStyle = theme.water[0]; b.fillRect(0, 0, W, H);

    /* filled bands: polygonise each cell above the threshold */
    for (const [t, color] of fills) {
      b.fillStyle = color; b.beginPath();
      for (let y = 0; y < rows - 1; y++) for (let x = 0; x < cols - 1; x++) {
        const i = y * cols + x;
        const q = [[x, y, v[i]], [x + 1, y, v[i + 1]], [x + 1, y + 1, v[i + cols + 1]], [x, y + 1, v[i + cols]]];
        const poly: Point[] = [];
        for (let k = 0; k < 4; k++) {
          const a = q[k], c = q[(k + 1) % 4];
          if (a[2] >= t) poly.push([a[0], a[1]]);
          if ((a[2] >= t) !== (c[2] >= t)) { const m = (t - a[2]) / (c[2] - a[2]); poly.push([a[0] + (c[0] - a[0]) * m, a[1] + (c[1] - a[1]) * m]); }
        }
        if (poly.length > 2) { b.moveTo(poly[0][0] * step, poly[0][1] * step); for (let k = 1; k < poly.length; k++) b.lineTo(poly[k][0] * step, poly[k][1] * step); b.closePath(); }
      }
      b.fill(); b.strokeStyle = color; b.lineWidth = 0.7; b.stroke();
    }

    /* graticule */
    b.strokeStyle = theme.grid; b.lineWidth = 1; b.beginPath();
    for (let x = 0.5; x < W; x += 160) { b.moveTo(x, 0); b.lineTo(x, H); }
    for (let y = 0.5; y < H; y += 160) { b.moveTo(0, y); b.lineTo(W, y); }
    b.stroke();

    /* contour lines */
    for (const t of levels) {
      b.beginPath();
      for (let y = 0; y < rows - 1; y++) for (let x = 0; x < cols - 1; x++) {
        const i = y * cols + x, a = v[i], c = v[i + 1], d = v[i + cols + 1], e = v[i + cols];
        const pts: Point[] = [];
        const cross = (p: number, q: number, x1: number, y1: number, x2: number, y2: number) => {
          if ((p >= t) !== (q >= t)) { const m = (t - p) / (q - p); pts.push([(x1 + (x2 - x1) * m) * step, (y1 + (y2 - y1) * m) * step]); }
        };
        cross(a, c, x, y, x + 1, y); cross(c, d, x + 1, y, x + 1, y + 1); cross(e, d, x, y + 1, x + 1, y + 1); cross(a, e, x, y, x, y + 1);
        for (let k = 0; k + 1 < pts.length; k += 2) { b.moveTo(pts[k][0], pts[k][1]); b.lineTo(pts[k + 1][0], pts[k + 1][1]); }
      }
      const coast = t === LAND;
      b.strokeStyle = coast ? theme.coast : (t === 0.46 ? theme.index : theme.line);
      b.lineWidth = coast ? 1.4 : (t === 0.46 ? 1.1 : 0.8);
      b.stroke();
    }

    /* depth soundings */
    const r = rng(97);
    b.fillStyle = theme.ink; b.font = "10px JetMono, monospace"; b.textAlign = "center";
    for (let y = 56; y < H; y += 84) for (let x = 40; x < W; x += 104) {
      const px = x + (r() - 0.5) * 64, py = y + (r() - 0.5) * 48, h = f(px, py);
      if (h > 0.55 || (opts.calm && opts.calm(px / W, py / H, W) > 0.3) || r() < 0.35) continue;
      b.fillText(String(Math.round((0.66 - h) * 62) + 2), px, py);
    }

    /* compass rose */
    if (opts.compass && W > 900) {
      const [cx, cy] = [W * opts.compass[0], H * opts.compass[1]];
      b.save(); b.translate(cx, cy); b.strokeStyle = theme.index; b.fillStyle = theme.ink;
      for (const R of [46, 38]) { b.beginPath(); b.arc(0, 0, R, 0, 7); b.stroke(); }
      for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, R = i % 9 === 0 ? 30 : 41; b.beginPath(); b.moveTo(Math.cos(a) * 46, Math.sin(a) * 46); b.lineTo(Math.cos(a) * R, Math.sin(a) * R); b.stroke(); }
      b.beginPath(); b.moveTo(0, -34); b.lineTo(6, 0); b.lineTo(-6, 0); b.closePath(); b.fillStyle = theme.course; b.fill();
      b.beginPath(); b.moveTo(0, 34); b.lineTo(6, 0); b.lineTo(-6, 0); b.closePath(); b.fillStyle = theme.ink; b.fill();
      b.fillText("N", 0, -54); b.restore();
    }
  }

  function buildRoute() {
    const way = opts.route ? opts.route(W, H) : [];
    path = way.length ? spline(way.map(([x, y]) => [x * W, y * H] as Point)) : [];
    len = [0];
    for (let i = 1; i < path.length; i++) len.push(len[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  }
  const pointAt = (d: number): [number, number, number] => {
    let lo = 0, hi = len.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (len[m] < d) lo = m + 1; else hi = m; }
    const i = Math.max(1, lo), t = (d - len[i - 1]) / (len[i] - len[i - 1] || 1), a = path[i - 1], c = path[i];
    return [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t, Math.atan2(c[1] - a[1], c[0] - a[0])];
  };

  function drawLive(now: number) {
    raf = 0;
    l.clearRect(0, 0, W, H);
    if (!path.length || !opts.route) return;
    if (!start) start = now;
    const t = (now - start) / 1000, total = len[len.length - 1];
    const drawn = reduced ? 1 : clamp((t - 0.5) / 2.4);
    const eased = 1 - Math.pow(1 - drawn, 3);

    l.strokeStyle = theme.course; l.lineWidth = 2; l.lineCap = "round"; l.setLineDash([7, 8]);
    l.beginPath(); l.moveTo(path[0][0], path[0][1]);
    for (let i = 1; i < path.length && len[i] <= total * eased; i++) l.lineTo(path[i][0], path[i][1]);
    l.stroke(); l.setLineDash([]);

    for (const [x, y] of opts.route(W, H).map(([x, y]) => [x * W, y * H])) {
      l.beginPath(); l.arc(x, y, 6, 0, 7); l.fillStyle = theme.water[0]; l.fill(); l.strokeStyle = theme.course; l.lineWidth = 1.5; l.stroke();
      l.beginPath(); l.arc(x, y, 2, 0, 7); l.fillStyle = theme.course; l.fill();
    }

    if (drawn >= 1 || reduced) {
      /* sail out and back; scrolling pushes the boat further along */
      const cycle = reduced ? 0.42 : ((t - 2.9) / 26 + scrollP * 0.6) % 2;
      const forward = cycle < 1, k = forward ? cycle : 2 - cycle;
      const e = k * k * (3 - 2 * k);
      const [x, y, ang] = pointAt(total * (0.04 + e * 0.92));
      const heading = forward ? ang : ang + Math.PI;
      const flip = Math.cos(heading) < 0 ? -1 : 1;
      /* wake */
      for (let i = 1; i <= 9; i++) {
        const [wx, wy] = pointAt(clamp(total * (0.04 + e * 0.92) - (forward ? 1 : -1) * i * 9, 0, total));
        l.beginPath(); l.arc(wx, wy, 3.4 - i * 0.3, 0, 7); l.fillStyle = theme.hull; l.globalAlpha = 0.28 - i * 0.026; l.fill();
      }
      l.globalAlpha = 1;
      l.save(); l.translate(x, y + Math.sin(t * 2.2) * 1.5); l.scale(flip, 1); l.rotate(Math.sin(t * 1.7) * 0.05);
      l.shadowColor = "rgba(0,0,0,0.25)"; l.shadowBlur = 8; l.shadowOffsetY = 5;
      l.fillStyle = theme.hull; l.beginPath(); l.moveTo(-18, 2); l.lineTo(20, 2); l.quadraticCurveTo(12, 12, -10, 11); l.closePath(); l.fill();
      l.shadowColor = "transparent";
      l.fillStyle = "#fff"; l.strokeStyle = theme.hull; l.lineWidth = 1.2;
      l.beginPath(); l.moveTo(1, -32); l.quadraticCurveTo(18, -18, 17, -2); l.lineTo(1, -2); l.closePath(); l.fill(); l.stroke();
      l.fillStyle = theme.course; l.beginPath(); l.moveTo(-2, -26); l.quadraticCurveTo(-14, -14, -17, -2); l.lineTo(-2, -2); l.closePath(); l.fill();
      l.beginPath(); l.moveTo(0, 2); l.lineTo(0, -34); l.stroke();
      l.restore();
    }
    if (visible && !reduced && !dead) raf = requestAnimationFrame(drawLive);
  }

  function size() {
    const r = host.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    if (!r.width || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 80)) return;
    W = r.width; H = r.height;
    for (const [c, ctx] of [[base, b], [live, l]] as const) { c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    drawBase(); buildRoute();
    if (!raf) raf = requestAnimationFrame(drawLive);
  }

  let timer: ReturnType<typeof setTimeout>;
  const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(size, 120); });
  ro.observe(host);
  const offView = inView(host, () => { visible = true; if (!raf) raf = requestAnimationFrame(drawLive); }, () => { visible = false; }, 0);
  const offScroll = through(host, (p) => { scrollP = p; });
  size();
  document.fonts?.ready.then(() => { if (W && !dead) drawBase(); });

  return () => {
    dead = true;
    clearTimeout(timer);
    ro.disconnect(); offView(); offScroll();
    if (raf) cancelAnimationFrame(raf);
  };
}
