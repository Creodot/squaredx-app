export const COUNT = 16384;

type Rng = () => number;

function rng(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fill(sample: (r: Rng, i: number) => [number, number, number], seed: number) {
  const r = rng(seed);
  const out = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const [x, y, z] = sample(r, i);
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

const MARK_RECTS = [
  [357.039, 20.75, 373.206, 36.9167],
  [373.206, 36.9167, 405.067, 53.0833],
  [357.039, 53.0833, 373.206, 69.25],
  [405.067, 20.75, 421.234, 36.9167],
  [405.067, 53.0833, 421.234, 69.25],
] as const;

/** The Squared X mark as a two-layer grid of dots. */
export function markShape() {
  const scale = 3.4 / 64.2;
  const step = 0.62;
  const grid: [number, number][] = [];
  for (const [x0, y0, x1, y1] of MARK_RECTS) {
    for (let x = x0 + step / 2; x < x1; x += step) {
      for (let y = y0 + step / 2; y < y1; y += step) grid.push([x, y]);
    }
  }
  return fill((r, i) => {
    const [x, y] = grid[i % grid.length];
    const layer = Math.floor(i / grid.length);
    const z = layer === 0 ? 0.14 : layer === 1 ? -0.14 : (r() - 0.5) * 2.4;
    const jitter = layer > 1 ? 0.25 : 0;
    return [(x - 389.14) * scale + (r() - 0.5) * jitter, -(y - 45) * scale + (r() - 0.5) * jitter, z];
  }, 1);
}

/** The margin surface: a landscape of outcomes with one clear peak. */
export function peakShape() {
  const side = Math.sqrt(COUNT);
  return fill((r, i) => {
    const gx = (i % side) / (side - 1);
    const gz = Math.floor(i / side) / (side - 1);
    const x = (gx - 0.5) * 5.6;
    const z = (gz - 0.5) * 5.6;
    const peak = 2.1 * Math.exp(-((x - 0.4) ** 2 + (z + 0.2) ** 2) / 0.32);
    const ridge = 0.65 * Math.exp(-((x + 1.1) ** 2 + (z - 0.7) ** 2) / 0.9);
    const ripple = 0.07 * Math.sin(x * 2.6) * Math.cos(z * 2.1);
    return [x, peak + ridge + ripple - 0.9, z];
  }, 2);
}

/** How much of the "answer" accent each dot carries in the peak form. */
export function peakAccent(peak: Float32Array) {
  const out = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) out[i] = Math.min(1, Math.max(0, (peak[i * 3 + 1] - 0.55) / 0.6));
  return out;
}

function inTag(x: number, y: number) {
  const body = x <= 0.95 && Math.abs(y) <= 0.72;
  const nose = x > 0.95 && x <= 1.65 && Math.abs(y) <= (0.72 * (1.65 - x)) / 0.7;
  const hole = (x - 1.12) ** 2 + y ** 2 < 0.15 ** 2;
  return (body || nose) && !hole;
}

/** A swing price tag on its string. */
export function tagShape() {
  const tilt = -0.32;
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  return fill((r) => {
    if (r() < 0.05) {
      const t = r();
      const sx = 1.12 + t * 1.3 + Math.sin(t * Math.PI) * 0.2;
      const sy = Math.sin(t * Math.PI) * 0.55 + t * 0.4;
      return [sx * c - sy * s, sx * s + sy * c, (r() - 0.5) * 0.03];
    }
    let x = 0;
    let y = 0;
    do {
      x = -1.55 + r() * 3.2;
      y = -0.72 + r() * 1.44;
    } while (!inTag(x, y));
    const z = (r() < 0.5 ? -1 : 1) * 0.06;
    return [x * c - y * s, x * s + y * c, z];
  }, 3);
}

/** A tilted ring: the calendar turning season after season. */
export function ringShape() {
  return fill((r) => {
    const u = r() * Math.PI * 2;
    const v = r() * Math.PI * 2;
    const R = 1.7;
    const tube = 0.32 + (r() - 0.5) * 0.04;
    const x = (R + tube * Math.cos(v)) * Math.cos(u);
    const y = (R + tube * Math.cos(v)) * Math.sin(u);
    const z = tube * Math.sin(v);
    const a = 1.05;
    return [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  }, 4);
}

export function randoms() {
  const r = rng(9);
  const rand = new Float32Array(COUNT);
  const scatter = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    rand[i] = r();
    const th = r() * Math.PI * 2;
    const ph = Math.acos(2 * r() - 1);
    const m = 0.6 + r() * 1.4;
    scatter[i * 3] = Math.sin(ph) * Math.cos(th) * m;
    scatter[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * m;
    scatter[i * 3 + 2] = Math.cos(ph) * m;
  }
  return { rand, scatter };
}
