// Generates the ribbed "flow field" textures used behind product stages.
// Run with: node scripts/generate-art.mjs  (writes public/art/flow-*.svg)
import { mkdirSync, writeFileSync } from "node:fs";

const W = 1600;
const H = 1000;

const variants = {
  a: { lines: 78, fold: 190, foldX: 0.62, freq: 300, drift: 0.05, phase: 0.4, lights: [[0.28, 0.25, 0.55], [0.85, 0.75, 0.35]] },
  b: { lines: 84, fold: 240, foldX: 0.35, freq: 360, drift: -0.04, phase: 2.1, lights: [[0.7, 0.2, 0.6], [0.15, 0.85, 0.3]] },
  c: { lines: 72, fold: 160, foldX: 0.5, freq: 260, drift: 0.07, phase: 4.2, lights: [[0.5, 0.15, 0.5], [0.9, 0.9, 0.35]] },
  d: { lines: 90, fold: 220, foldX: 0.8, freq: 420, drift: -0.06, phase: 5.3, lights: [[0.2, 0.7, 0.55], [0.75, 0.2, 0.4]] },
};

const r = (n) => Math.round(n * 10) / 10;

function linePoints(i, v) {
  const pts = [];
  const base = (i / (v.lines - 1)) * (H + 300) - 150;
  for (let x = -160; x <= W + 160; x += 80) {
    const u = x / W;
    const fold = v.fold * Math.exp(-(((u - v.foldX) / 0.22) ** 2)) * Math.sin(i / 11 + v.phase);
    const wave = 46 * Math.sin(x / v.freq + i / 9 + v.phase) * (0.6 + 0.4 * Math.sin(i / 17));
    const tilt = v.drift * x;
    pts.push([x, base + fold + wave + tilt]);
  }
  return pts;
}

function smooth(pts) {
  let d = `M${r(pts[0][0])},${r(pts[0][1])}`;
  for (let k = 0; k < pts.length - 1; k++) {
    const p0 = pts[k - 1] ?? pts[k];
    const p1 = pts[k];
    const p2 = pts[k + 1];
    const p3 = pts[k + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r(c1[0])},${r(c1[1])} ${r(c2[0])},${r(c2[1])} ${r(p2[0])},${r(p2[1])}`;
  }
  return d;
}

mkdirSync("public/art", { recursive: true });

for (const [name, v] of Object.entries(variants)) {
  const paths = Array.from({ length: v.lines }, (_, i) => `<path d="${smooth(linePoints(i, v))}"/>`).join("");
  const lights = v.lights
    .map(
      ([cx, cy, rad], k) =>
        `<radialGradient id="l${k}" cx="${cx}" cy="${cy}" r="${rad}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`,
    )
    .join("");
  const lightRects = v.lights.map((_, k) => `<rect width="${W}" height="${H}" fill="url(#l${k})"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${lights}<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#2a2a2a"/>${lightRects}</mask><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.09 0"/></filter></defs><rect width="${W}" height="${H}" fill="#141416"/><g mask="url(#m)" fill="none" stroke="#e8e8ea" stroke-width="2.2">${paths}</g><rect width="${W}" height="${H}" filter="url(#g)"/></svg>`;
  writeFileSync(`public/art/flow-${name}.svg`, svg);
  console.log(`flow-${name}.svg ${(svg.length / 1024).toFixed(1)} KB`);
}
