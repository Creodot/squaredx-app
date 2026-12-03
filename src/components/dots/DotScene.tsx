"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { markShape, peakAccent, peakShape, randoms, ringShape, tagShape } from "./shapes";

export type DotStyle = "glow" | "pixel";

const vertex = /* glsl */ `
  attribute vec3 aP0;
  attribute vec3 aP1;
  attribute vec3 aP2;
  attribute vec3 aP3;
  attribute vec3 aScatter;
  attribute float aRand;
  attribute float aAccent;
  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFocus;
  uniform float uPixel;
  uniform float uCell;
  uniform vec2 uResolution;
  varying float vAlpha;
  varying float vBlur;
  varying float vAccent;

  float seg(float p, float i) {
    float d = aRand * 0.45;
    return smoothstep(i + d * 0.5, i + 0.55 + d * 0.5, p);
  }

  void main() {
    float s1 = seg(uProgress, 0.0);
    float s2 = seg(uProgress, 1.0);
    float s3 = seg(uProgress, 2.0);
    vec3 pos = mix(mix(mix(aP0, aP1, s1), aP2, s2), aP3, s3);
    float travel = sin(s1 * 3.14159) + sin(s2 * 3.14159) + sin(s3 * 3.14159);
    pos += aScatter * travel * 0.9;
    pos += 0.025 * vec3(
      sin(uTime * 0.7 + aRand * 31.0),
      cos(uTime * 0.6 + aRand * 17.0),
      sin(uTime * 0.5 + aRand * 23.0)
    );

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    float blur = clamp(abs(depth - uFocus) * 0.55, 0.0, 1.0) * (1.0 - uPixel);
    vBlur = blur;
    vAccent = aAccent * s1 * (1.0 - s2);

    float twinkle = 0.72 + 0.28 * sin(uTime * 1.6 + aRand * 60.0);
    float near = clamp(1.6 - depth * 0.16, 0.25, 1.0);
    vAlpha = twinkle * near * mix(1.0, 0.22, blur);

    if (uPixel > 0.5) {
      vec2 ndc = gl_Position.xy / gl_Position.w;
      vec2 px = (ndc * 0.5 + 0.5) * uResolution;
      px = floor(px / uCell) * uCell + uCell * 0.5;
      gl_Position.xy = ((px / uResolution) * 2.0 - 1.0) * gl_Position.w;
      gl_PointSize = uCell * 0.62;
    } else {
      gl_PointSize = (2.2 + blur * 9.0) * uPixelRatio * (6.0 / depth);
    }
  }
`;

const fragment = /* glsl */ `
  uniform float uPixel;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying float vAlpha;
  varying float vBlur;
  varying float vAccent;

  void main() {
    if (uPixel > 0.5) {
      gl_FragColor = vec4(mix(uColor, uAccent, vAccent), vAlpha * 0.55);
      return;
    }
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float soft = mix(0.25, 1.0, vBlur);
    float a = 1.0 - smoothstep(1.0 - soft, 1.0, d);
    gl_FragColor = vec4(mix(uColor, uAccent, vAccent), a * vAlpha);
  }
`;

/**
 * A single cloud of dots that morphs between four forms as `progress` goes 0 → 3:
 * the Squared X mark, the margin peak, a price tag, and the season ring.
 */
export function DotScene({
  progress,
  style = "glow",
  className = "",
}: {
  progress: { value: number };
  style?: DotStyle;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const styleRef = useRef(style);
  useEffect(() => {
    styleRef.current = style;
  }, [style]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    const ratio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(ratio);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.6, 7.2);
    camera.lookAt(0, 0, 0);

    const { rand, scatter } = randoms();
    const geo = new THREE.BufferGeometry();
    const p0 = markShape();
    geo.setAttribute("position", new THREE.BufferAttribute(p0, 3));
    geo.setAttribute("aP0", new THREE.BufferAttribute(p0, 3));
    const peak = peakShape();
    geo.setAttribute("aP1", new THREE.BufferAttribute(peak, 3));
    geo.setAttribute("aAccent", new THREE.BufferAttribute(peakAccent(peak), 1));
    geo.setAttribute("aP2", new THREE.BufferAttribute(tagShape(), 3));
    geo.setAttribute("aP3", new THREE.BufferAttribute(ringShape(), 3));
    geo.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);

    const uniforms = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: ratio },
      uFocus: { value: 7.2 },
      uPixel: { value: 0 },
      uCell: { value: 6 * ratio },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColor: { value: new THREE.Color("#f4f4f5") },
      uAccent: { value: new THREE.Color("#8be4b4") },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, material);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = `${width}px`;
      renderer.domElement.style.height = `${height}px`;
      camera.aspect = width / Math.max(height, 1);
      camera.position.z = camera.aspect < 0.8 ? 10.5 : 7.2;
      uniforms.uFocus.value = camera.position.z;
      if (camera.aspect > 1.1) camera.setViewOffset(width, height, -width * 0.2, 0, width, height);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      uniforms.uResolution.value.set(width * ratio, height * ratio);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);

    const clock = new THREE.Clock();
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = reduced ? 0 : t;
      uniforms.uProgress.value = progress.value;
      uniforms.uPixel.value = styleRef.current === "pixel" ? 1 : 0;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const drift = reduced ? 0 : Math.sin(t * 0.15) * 0.35;
      const p = progress.value;
      const peakView = Math.max(0, 1 - Math.abs(p - 1)) * 0.38;
      group.rotation.y = drift + pointer.x * 0.25;
      group.rotation.x = peakView + pointer.y * 0.12;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={host} aria-hidden className={className} />;
}

