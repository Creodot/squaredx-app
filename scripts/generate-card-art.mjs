import { mkdirSync, writeFileSync } from "node:fs";
const ACC = "#8be4b4", WARN = "#f0c27a";
const CELL = 6, DOT = 4.4;
const BAYER = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
const A = 72 / 56;
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function sphere(x, y, cx, cy, r) {
  const dx = (x - cx) / r, dy = (y - cy) / r, d2 = dx * dx + dy * dy;
  if (d2 > 1) return 0;
  const nz = Math.sqrt(1 - d2);
  return Math.min(1, 0.3 + 0.7 * Math.max(0, -0.45 * dx - 0.55 * dy + 0.7 * nz) + 0.55 * (1 - nz) ** 2);
}
const shadeX = (fx) => 0.55 + 0.45 * Math.sin(Math.PI * fx) - 0.25 * fx;
const LEAKS = {
  depth(x, y) {
    const n = 7, w = A / n, k = Math.floor(x / w), fx = (x - k * w) / w;
    const top = 0.62 - k * 0.075;
    if (y < top) return [0, ACC];
    const best = 2;
    const gap = fx < 0.06 ? 0.15 : 1;
    const cap = y - top < 0.025 ? 1 : shadeX(fx) * (0.95 - 0.35 * (y - top));
    if (k > best) return [cap * gap * 0.95, WARN];
    return [cap * gap * (k === best ? 1.2 : 0.85), ACC];
  },
  shift(x, y) {
    const u = x / A;
    const base = 0.6 + 0.015 * Math.sin(u * 22);
    const lift = 0.36 * Math.exp(-(((u - 0.36) / 0.1) ** 2));
    const dip = 0.2 * Math.exp(-(((u - 0.64) / 0.09) ** 2));
    if (dip > 0.02 && y >= base && y < base + dip) return [0.75 - 0.3 * (y - base) / dip, WARN];
    if (y < base - lift) return [0, ACC];
    if (y < base) return [1 - 0.5 * (y - (base - lift)) / Math.max(lift, 0.01), ACC];
    return [0.62 - 0.25 * (y - base), ACC];
  },
  margin(x, y) {
    const cx = A * 0.5, cy = 0.95, r = 0.78;
    const a = Math.atan2(cy - y, x - cx) * 180 / Math.PI;
    if (a > 25 && a < 62) {
      const off = 0.08;
      return [sphere(x, y, cx + off * Math.cos(43 * Math.PI / 180), cy - off * Math.sin(43 * Math.PI / 180), r) * 0.9, WARN];
    }
    const s = sphere(x, y, cx, cy, r);
    if (s > 0) return [s, ACC];
    const d = Math.hypot(x - cx, y - cy);
    return [Math.max(0, 0.35 - (d - r) * 1.4) * (Math.cos(d * 70) > 0.6 ? 1 : 0.2), ACC];
  },
  volume(x, y) {
    const u = x / A;
    const demand = (t) => 0.32 + 0.57 * (1 - Math.exp(-t * 3.2));
    const now = 0.24, best = 0.5;
    if (Math.hypot(x - now * A, y - demand(now)) < 0.035) return [1, WARN];
    if (Math.hypot(x - best * A, y - demand(best)) < 0.035) return [1, ACC];
    const curve = demand(u);
    if (Math.abs(y - curve) < 0.012) return [1, ACC];
    if (y > curve && u > now && u < best) return [0.62, WARN];
    if (y > curve) return [0.38 + 0.25 * (1 - u), ACC];
    return [0, ACC];
  },
  choose(x, y) {
    const ground = 0.97;
    const options = [[A * 0.2, 0.15, WARN, 0.85], [A * 0.52, 0.32, ACC, 1], [A * 0.83, 0.19, ACC, 0.55]];
    for (const [cx, r, tone, k] of options) {
      const s = sphere(x, y, cx, ground - r, r);
      if (s > 0) return [s * k, tone];
    }
    return [y > ground ? 0.5 : 0, ACC];
  },
  lands(x, y) {
    const cols = 5, rows = 6, gap = 0.08, top = 0.3;
    const gx = (x / A) * cols, gy = ((y - top) / (1 - top)) * rows;
    if (gy < 0) return [0, ACC];
    const i = Math.floor(gx), j = Math.floor(gy);
    const fx = (gx - i - gap) / (1 - gap), fy = (gy - j - gap) / (1 - gap);
    if (fx < 0 || fy < 0) return [0, ACC];
    if (j === 0) return [i === 3 ? 1 : 0.65, ACC];
    if (i === 3) return j === 4 ? [1, WARN] : [0.95 - 0.25 * fx, ACC];
    const h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    const line = 0.3 + 0.6 * (h - Math.floor(h));
    return [fy < 0.25 || fy > 0.75 || fx > line ? 0.14 : 0.55, ACC];
  },
};
const TILES = {
  measure(x, y) {
    const base = 0.62;
    const promotions = [
      [0.14, 0.42, 0.11, ACC], [0.34, 0.5, 0.07, ACC], [0.55, 0.34, 0.15, ACC], [0.8, 0.47, 0.09, ACC],
      [0.26, 0.78, 0.08, WARN], [0.68, 0.82, 0.1, WARN], [0.9, 0.74, 0.05, WARN],
    ];
    for (const [cx, cy, r, tone] of promotions) {
      const s = sphere(x, y, cx, cy, r);
      if (s > 0) return [s, tone];
    }
    if (Math.abs(y - base) < 0.008) return [0.9, ACC];
    if (y > base) return [0.1 + 0.08 * (y - base), WARN];
    return [0.08, ACC];
  },
  predict(x, y) {
    const n = 10, k = Math.floor(x * n), fx = x * n - k, now = 6;
    const top = [0.62, 0.55, 0.66, 0.5, 0.58, 0.52, 0.44, 0.36, 0.3, 0.38][k];
    if (Math.abs(x - now / n) < 0.004 && y > 0.2) return [0.9, ACC];
    if (fx < 0.12) return [0, ACC];
    if (y < top) return [k >= now && y > top - (0.06 + 0.04 * (k - now)) ? 0.25 : 0, ACC];
    if (k < now) return [shadeX(fx) * 0.62, ACC];
    return [shadeX(fx) * (y - top < 0.02 ? 1.3 : 1), k === 9 ? WARN : ACC];
  },
  choose(x, y) {
    const n = 20, k = Math.floor(x * n), fx = x * n - k, u = (k + 0.5) / n;
    const top = 0.94 - 0.66 * Math.exp(-(((u - 0.5) / 0.24) ** 2));
    if (fx < 0.15 || y < top) return [0, ACC];
    if (k >= 14) return [shadeX(fx) * 1.2, ACC];
    if (k <= 4) return [shadeX(fx) * 0.9, WARN];
    return [shadeX(fx) * 0.5, ACC];
  },
};

function write(dir, fields, cols, rows, fade) {
  mkdirSync(dir, { recursive: true });
  const off = (CELL - DOT) / 2;
  for (const [name, f] of Object.entries(fields)) {
    const paths = {};
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + 0.5) / rows, y = (j + 0.5) / rows;
      const [v, tone] = f(x, y);
      if (v * smooth(fade[0], fade[1], y) > (BAYER[j % 4][i % 4] + 0.5) / 16) (paths[tone] ??= []).push(`M${i * CELL + off} ${j * CELL + off}h${DOT}v${DOT}h-${DOT}z`);
    }
    const w = cols * CELL, h = rows * CELL;
    const body = Object.entries(paths).map(([t, p]) => `<path fill="${t}" d="${p.join("")}"/>`).join("");
    writeFileSync(`${dir}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges">${body}</svg>\n`);
  }
}

write("public/art/leaks", LEAKS, 72, 56, [0, 0.3]);
write("public/art/tiles", TILES, 60, 60, [0.05, 0.2]);
