"use client";

import { useEffect, useRef } from "react";

const glyphs = ["+", "=", "*", "#", "%", "@", "e", "∴", "·", ":", "x", "−", "∽"];
const palettes = [
  ["#b2b2b2", "#686868"],
  ["#cacaca", "#787878"],
  ["#dddddd", "#808080"],
  ["#dedede", "#999999"],
] as const;

function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function createSymbols() {
  const columns = 29;
  const rows = 21;
  const symbols = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const seed = row * columns + column + 1;
      const x = (column + 0.5 + (random(seed * 3) - 0.5) * 0.38) / columns;
      const y = (row + 0.5 + (random(seed * 5) - 0.5) * 0.42) / rows;
      const radial = Math.sqrt(((x - 0.5) / 0.66) ** 2 + ((y - 0.48) / 0.74) ** 2);
      if (random(seed * 7) > 0.23 + Math.max(0, 1 - radial) * 0.64) continue;
      const [base, active] = palettes[Math.floor(random(seed * 29) * palettes.length)];
      symbols.push({
        x, y, glyph: glyphs[Math.floor(random(seed * 31) * glyphs.length)],
        size: Number((5 + random(seed * 11) * 4).toFixed(1)),
        duration: 13 + random(seed * 13) * 19,
        delay: random(seed * 17) * 32,
        opacity: 0.24 + random(seed * 19) * 0.30,
        scale: 0.92 + random(seed * 23) * 0.25,
        base, active, weight: random(seed * 37) > 0.88 ? 750 : 550,
      });
    }
  }
  return symbols;
}

const symbols = createSymbols();
const CELL = 32;
const GLYPH_CSS_SIZE = 16;
const ATLAS_COLUMNS = 32;
const FRAME_INTERVAL = 1000 / 12;

type GlyphState = { phase: number; opacity: number; scale: number; sprite: number };

function interpolate(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Same seeded field and slow signal cycles, rendered into one cached canvas
 * instead of hundreds of independently animated text DOM nodes. */
export default function CharacterField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;
    let timer = 0;
    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const start = performance.now();
    const atlas = document.createElement("canvas");
    const atlasCtx = atlas.getContext("2d", { alpha: true });
    if (!atlasCtx) return;

    const keys = new Map<string, { glyph: string; size: number; color: string; weight: number; index: number }>();
    function sprite(glyph: string, size: number, color: string, weight: number) {
      const key = `${glyph}|${size}|${color}|${weight}`;
      if (!keys.has(key)) keys.set(key, { glyph, size, color, weight, index: keys.size });
      return keys.get(key)!.index;
    }
    const entries = symbols.map(s => {
      const base = sprite(s.glyph, s.size, s.base, 350);
      const peak = sprite(s.glyph, s.size, s.active, s.weight);
      const secondary = sprite(s.glyph, s.size, s.active, 550);
      const states: GlyphState[] = [
        { phase: 0, opacity: .12, scale: .84, sprite: base },
        { phase: .14, opacity: .12, scale: .84, sprite: base },
        { phase: .28, opacity: s.opacity, scale: s.scale, sprite: peak },
        { phase: .43, opacity: .10, scale: .86, sprite: base },
        { phase: .73, opacity: .10, scale: .86, sprite: base },
        { phase: .86, opacity: s.opacity * .8, scale: 1.03, sprite: secondary },
        { phase: 1, opacity: .12, scale: .84, sprite: base },
      ];
      return { ...s, states, base };
    });

    function buildAtlas() {
      atlas.width = ATLAS_COLUMNS * CELL;
      atlas.height = Math.ceil(keys.size / ATLAS_COLUMNS) * CELL;
      const font = getComputedStyle(canvas!).fontFamily;
      atlasCtx!.textAlign = "center";
      atlasCtx!.textBaseline = "middle";
      // Cached glyphs at twice CSS resolution avoid font layout and
      // rasterization in the frame loop.
      for (const item of keys.values()) {
        atlasCtx!.fillStyle = item.color;
        atlasCtx!.font = `${item.weight} ${item.size * 2}px ${font}`;
        atlasCtx!.fillText(item.glyph, (item.index % ATLAS_COLUMNS) * CELL + CELL / 2,
          Math.floor(item.index / ATLAS_COLUMNS) * CELL + CELL / 2);
      }
    }

    function paintSprite(index: number, x: number, y: number, scale: number, opacity: number) {
      if (opacity < .005) return;
      const size = GLYPH_CSS_SIZE * scale;
      ctx!.globalAlpha = opacity;
      ctx!.drawImage(atlas, (index % ATLAS_COLUMNS) * CELL, Math.floor(index / ATLAS_COLUMNS) * CELL,
        CELL, CELL, x - size / 2, y - size / 2, size, size);
    }

    function draw(now: number) {
      if (!width || !height || disposed) return;
      ctx!.clearRect(0, 0, width, height);
      const elapsed = (now - start) / 1000;
      for (const s of entries) {
        const x = s.x * width;
        const y = s.y * height;
        if ((reduced.matches || document.documentElement.classList.contains("pause-fa"))) {
          paintSprite(s.base, x, y, .9, .16);
          continue;
        }
        const phase = ((elapsed + s.delay) % s.duration) / s.duration;
        let i = 1;
        while (i < s.states.length - 1 && phase > s.states[i].phase) i++;
        const a = s.states[i - 1], b = s.states[i];
        const progress = (phase - a.phase) / (b.phase - a.phase);
        const t = progress * progress * (3 - 2 * progress);
        const opacity = interpolate(a.opacity, b.opacity, t);
        const scale = interpolate(a.scale, b.scale, t);
        if (a.sprite === b.sprite) paintSprite(a.sprite, x, y, scale, opacity);
        else {
          paintSprite(a.sprite, x, y, scale, opacity * (1 - t));
          paintSprite(b.sprite, x, y, scale, opacity * t);
        }
      }
      ctx!.globalAlpha = 1;
    }

    function resize() {
      const nextWidth = canvas!.clientWidth;
      const nextHeight = canvas!.clientHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (width === nextWidth && height === nextHeight && dpr === nextDpr) return;
      width = nextWidth; height = nextHeight; dpr = nextDpr;
      canvas!.width = Math.max(1, Math.round(width * dpr));
      canvas!.height = Math.max(1, Math.round(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (visible) draw(performance.now());
    }

    function stop() {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      timer = 0;
      frame = 0;
    }

    function schedule() {
      if (disposed || !visible || document.hidden || (reduced.matches || document.documentElement.classList.contains("pause-fa")) || timer || frame) return;
      timer = window.setTimeout(() => {
        timer = 0;
        frame = requestAnimationFrame(now => {
          frame = 0;
          if (!visible || document.hidden || (reduced.matches || document.documentElement.classList.contains("pause-fa")) || disposed) return;
          draw(now);
          schedule();
        });
      }, FRAME_INTERVAL);
    }

    function refresh() {
      stop();
      if (visible && !document.hidden) {
        draw(performance.now());
        schedule();
      }
    }

    buildAtlas();
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener("fa-motion", refresh);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    void document.fonts.ready.then(() => {
      if (!disposed) { buildAtlas(); refresh(); }
    });

    return () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("fa-motion", refresh);
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      atlas.width = 1;
      atlas.height = 1;
    };
  }, []);

  return <div className="hero-character-field" aria-hidden="true"><canvas ref={ref} className="hero-character-canvas" /></div>;
}
