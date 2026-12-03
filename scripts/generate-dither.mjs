import { mkdirSync, writeFileSync } from "node:fs";

const ACC = "#8be4b4";
const WARN = "#f0c27a";
const N = 46;
const CELL = 6;
const DOT = 4.2;
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const clamp = (x) => Math.min(1, Math.max(0, x));
const hash = (i, j) => {
  const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
const deg = (a) => (a * 180) / Math.PI;
const rad = (a) => (a * Math.PI) / 180;

function sphere(u, v, cx, cy, r) {
  const dx = (u - cx) / r;
  const dy = (v - cy) / r;
  const d2 = dx * dx + dy * dy;
  if (d2 > 1) return 0;
  const nz = Math.sqrt(1 - d2);
  const light = Math.max(0, -0.45 * dx - 0.55 * dy + 0.7 * nz);
  return Math.min(1, 0.28 + 0.7 * light + 0.6 * (1 - nz) ** 2);
}

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

const MARK = [
  [-1, -1, -0.34, -0.34],
  [-0.34, -0.34, 0.34, 0.34],
  [-1, 0.34, -0.34, 1],
  [0.34, -1, 1, -0.34],
  [0.34, 0.34, 1, 1],
];
const inMark = (u, v, s = 0.24) => MARK.some(([x0, y0, x1, y1]) => u / s >= x0 && u / s <= x1 && v / s >= y0 && v / s <= y1);

const FIELDS = {
  depth: (u, v) => [Math.max(sphere(u, v, -0.48, 0, 0.4), sphere(u, v, 0.48, 0, 0.4)), ACC],

  shift: (u, v) => {
    if (inMark(u, v)) return [1, ACC];
    const r = Math.hypot(u, v);
    if (r < 0.33) return [0, ACC];
    const arms = 0.5 + 0.5 * Math.sin(4 * Math.atan2(v, u) + 5.5 * r);
    return [arms * Math.min(1, (r - 0.33) * 2.2) * 0.95, ACC];
  },

  margin: (u, v) => {
    const a = deg(Math.atan2(v - 0.04, u + 0.06));
    if (a > -55 && a < -5) return [sphere(u, v, 0.14, -0.12, 0.78) * 0.55, WARN];
    return [sphere(u, v, -0.06, 0.04, 0.78), ACC];
  },

  volume: (u, v) => {
    const ceiling = -0.38;
    if (Math.abs(v - ceiling) < 0.035) return [1, WARN];
    if (v < ceiling) return [0, ACC];
    const a = Math.atan2(v - 1.15, u);
    const r = Math.hypot(u, v - 1.15);
    const rays = 0.5 + 0.5 * Math.cos(14 * a);
    const press = 1 - Math.min(1, (v - ceiling) / 1.4);
    return [Math.min(1, rays * (0.25 + 0.75 * press) * Math.min(1, r * 0.9)), ACC];
  },

  measure: (u, v) => {
    const gx = ((u + 1) / 2) * 6;
    const gy = ((v + 1) / 2) * 6;
    const i = Math.floor(gx);
    const j = Math.floor(gy);
    const fx = gx - i;
    const fy = gy - j;
    if (fx < 0.12 || fx > 0.88 || fy < 0.12 || fy > 0.88) return [0, ACC];
    const h = hash(i, j);
    const shade = 1 - 0.35 * (fx + fy) / 2;
    if (h < 0.2) return [0.62 * shade, WARN];
    return [(0.25 + 0.75 * hash(j + 3, i + 7)) * shade, ACC];
  },

  predict: (u, v) => {
    const ox = -0.82;
    const oy = 0.42;
    const d = Math.hypot(u - ox, v - oy);
    const core = sphere(u, v, ox, oy, 0.16);
    if (core > 0) return [core, ACC];
    if (d > 1.7) return [0, ACC];
    const a = deg(Math.atan2(v - oy, u - ox));
    const rays = [[-34, 0.55], [-17, 1], [0, 0.55]];
    const val = Math.max(...rays.map(([ak, w]) => w * Math.exp(-(((a - ak) / 3.2) ** 2))));
    const tips = Math.max(...rays.map(([ak, w]) => w * sphere(u, v, ox + 1.55 * Math.cos(rad(ak)), oy + 1.55 * Math.sin(rad(ak)), 0.11)));
    return [Math.max(tips, val * (0.35 + 0.65 * d / 1.7)), ACC];
  },

  choose: (u, v) => {
    const s = sphere(u, v, 0.22, -0.08, 0.36);
    if (s > 0) return [s, ACC];
    const r = Math.hypot(u - 0.22, v + 0.08);
    if (Math.abs(r - 0.52) < 0.02) return [0.55, ACC];
    const i = Math.floor((u + 1) * 23);
    const j = Math.floor((v + 1) * 23);
    return [hash(i, j) > 0.86 ? 0.3 : 0, ACC];
  },

  approve: (u, v) => {
    const r = Math.hypot(u, v);
    if (Math.abs(r - 0.78) < 0.06) return [0.85, ACC];
    const d = Math.min(segDist(u, v, -0.4, 0.02, -0.1, 0.32), segDist(u, v, -0.1, 0.32, 0.44, -0.3));
    if (d < 0.09) return [1, ACC];
    return [r < 0.72 ? 0.12 + 0.12 * (1 - r) : 0, ACC];
  },

  baseline: (u, v) => {
    const base = 0.3;
    const ground = 0.9;
    if (v > ground) return [0, ACC];
    if (Math.abs(v - base) < 0.025) return [1, WARN];
    const top = base - 0.8 * Math.exp(-(((u - 0.08) / 0.24) ** 2));
    if (v > base) return [0.3 + 0.15 * (v - base), ACC];
    if (v > top) return [0.75 + 0.25 * (base - v), ACC];
    return [0, ACC];
  },

  lands: (u, v) => {
    const cy = 0.42;
    const drop = sphere(u, v, 0, -0.62, 0.12);
    if (drop > 0) return [drop, ACC];
    if (Math.abs(u) < 0.05 && v > -0.5 && v < cy) return [0.3 + 0.6 * ((v + 0.5) / 0.92), ACC];
    const r = Math.hypot(u, (v - cy) / 0.48);
    if (r > 1.02) return [0, ACC];
    if (r < 0.14) return [1, ACC];
    const rings = 0.5 + 0.5 * Math.cos(r * 19);
    return [rings ** 2 * (1.05 - r * 0.75), ACC];
  },

  dial: (u, v) => {
    const cy = 0.34;
    const r = Math.hypot(u, v - cy);
    const a = deg(Math.atan2(cy - v, u));
    const needle = rad(132);
    const hub = sphere(u, v, 0, cy, 0.14);
    if (hub > 0) return [hub, ACC];
    if (segDist(u, v, 0, cy, 0.6 * Math.cos(needle), cy - 0.6 * Math.sin(needle)) < 0.055) return [1, ACC];
    if (a < -2 || a > 182 || r < 0.66 || r > 0.94) return [0, ACC];
    if (a % 15 < 2.5) return [0, ACC];
    return [a >= 132 ? 0.95 : 0.2 + 0.25 * (a / 132), ACC];
  },

  drift: (u, v) => {
    const ref = -0.42 + 0.22 * ((u + 1) / 2);
    if (Math.abs(v - ref) < 0.03) return [1, ACC];
    if (Math.abs(v + 0.78) < 0.02) return [Math.sin(u * 40) > 0 ? 0.9 : 0, WARN];
    for (let k = 0; k < 7; k++) {
      const x = -0.78 + k * 0.26;
      const top = -0.62 + k * 0.07 + (k % 2) * 0.05;
      if (Math.abs(u - x) < 0.08 && v > top && v < 0.82) return [0.35 + 0.45 * (1 - (v - top) / 1.4), ACC];
    }
    return [0, ACC];
  },

  markdown: (u, v) => {
    const promo = sphere(u, v, -0.46, -0.08, 0.4);
    if (promo > 0) return [promo, ACC];
    const t = rad(24);
    const box = (cx, cy) => {
      const x = (u - cx) * Math.cos(t) + (v - cy) * Math.sin(t);
      const y = -(u - cx) * Math.sin(t) + (v - cy) * Math.cos(t);
      return Math.max(Math.abs(x), Math.abs(y)) < 0.24 ? y : null;
    };
    const fallen = box(0.5, 0.42);
    if (fallen !== null) return [0.95 - 0.9 * (fallen + 0.24), WARN];
    const gx = Math.abs(u - 0.5);
    const ring = Math.max(gx, Math.abs(v + 0.36));
    if (ring < 0.24 && ring > 0.2) return [0.45, WARN];
    if (gx < 0.03 && v > -0.08 && v < 0.12) return [Math.sin(v * 60) > 0 ? 0.8 : 0, WARN];
    return [0, ACC];
  },

  stockout: (u, v) => {
    const shelfTop = 0.18;
    const shelfBottom = 0.62;
    if (Math.abs(v - shelfBottom - 0.04) < 0.03 && Math.abs(u) < 0.95) return [0.6, ACC];
    for (let k = 0; k < 4; k++) {
      const dx = Math.abs(u - (-0.66 + k * 0.44));
      const inside = dx < 0.17 && v > shelfTop && v < shelfBottom;
      if (k === 2) {
        const edge = Math.abs(dx - 0.17) < 0.025 || Math.abs(v - shelfTop) < 0.025;
        if (edge && dx <= 0.2 && v >= shelfTop - 0.03 && v <= shelfBottom) return [0.9, WARN];
        if (dx < 0.15 && v < shelfTop) return [0.85 * ((v + 1) / (shelfTop + 1)) ** 1.5, WARN];
        if (inside) return [0, ACC];
      } else if (inside) {
        return [0.9 - 0.45 * ((v - shelfTop) / (shelfBottom - shelfTop)), ACC];
      }
    }
    return [0, ACC];
  },
};

function render(field) {
  const paths = {};
  const off = (CELL - DOT) / 2;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const u = ((i + 0.5) / N) * 2 - 1;
      const v = ((j + 0.5) / N) * 2 - 1;
      const [val, tone] = field(u, v);
      if (val > (BAYER[j % 4][i % 4] + 0.5) / 16) {
        (paths[tone] ??= []).push(`M${i * CELL + off} ${j * CELL + off}h${DOT}v${DOT}h-${DOT}z`);
      }
    }
  }
  const size = N * CELL;
  const body = Object.entries(paths)
    .map(([tone, p]) => `<path fill="${tone}" d="${p.join("")}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges">${body}</svg>\n`;
}

mkdirSync("public/art/dither", { recursive: true });
for (const [name, field] of Object.entries(FIELDS)) {
  writeFileSync(`public/art/dither/${name}.svg`, render(field));
}
console.log(`wrote ${Object.keys(FIELDS).length} dither illustrations`);
