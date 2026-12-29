"use client";

import { useEffect, useRef, useState } from "react";

// Text Vanish motion reference: https://codepen.io/garena-tw-eng/pen/ExpGPaW
export default function VanishingName({ name, light = false }: { name: string; light?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  const weight = light ? 400 : 700;
  const scale = light ? 3 : 1;
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    document.fonts.load(weight + " 100px Orbitron").catch(() => []).then(() => setFontReady(true));
  }, [weight]);

  useEffect(() => {
    if (!fontReady) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pause = canvas.closest("footer")?.querySelector<HTMLInputElement>(".af-motion-control input");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    // Keep particle coordinates independent of the high-resolution lettering.
    const width = canvas.width / scale;
    const height = canvas.height / scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const source = document.createElement("canvas");
    source.width = width;
    source.height = height;
    const ink = source.getContext("2d");
    if (!ink) return;
    const color = getComputedStyle(canvas).color;
    ink.fillStyle = color;
    ink.font = weight + " 100px Orbitron, Arial";
    ink.font = `${weight} ${100 * width * (light ? .93 : .91) / ink.measureText(name).width}px Orbitron, Arial`;
    ink.textAlign = "center";
    ink.textBaseline = "middle";
    ink.fillText(name, width / 2, height / 2);
    ctx.fillStyle = color;
    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      if (light) {
        ctx.font = ink.font;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(name, width / 2, height / 2);
      } else {
        ctx.drawImage(source, 0, 0);
      }
    };
    paint();
    canvas.dataset.ready = "true";

    // Read the glyph mask once. Only simulate pixels at the dissolving edge.
    const columns: number[][] = [];
    const dust: { x: number; y: number; size: number }[] = [];
    const sweep = 4; // pixels per 60 Hz simulation step
    let visible = false, frame = 0, tick = 0, last = 0;
    function advance() {
      tick++;
      if (tick < 120) return;
      const x = Math.round(width * .045) + (tick - 120) * sweep;
      if (x > width + 140) {
        tick = 0;
        dust.length = 0;
        return;
      }
      for (let i = x; i < x + sweep; i++) {
        for (const y of columns[i] ?? []) dust.push({ x: i, y, size: 1 });
      }
      for (let i = dust.length - 1; i >= 0; i--) {
        const p = dust[i];
        p.x += Math.random() < .5 ? 1 : -1;
        p.y += Math.random() < .5 ? 1 : -1;
        p.size -= Math.random() * .05;
        if (p.size <= 0) {
          dust[i] = dust[dust.length - 1];
          dust.pop();
        }
      }
    }
    function draw(now: number) {
      const steps = Math.min(4, Math.floor((now - last) * .06));
      if (steps) {
        last = Math.max(last + steps / .06, now - 16);
        for (let i = 0; i < steps; i++) advance();
        if (tick < steps) paint();
        if (tick >= 120) {
          const edge = Math.min(width, Math.round(width * .045) + (tick - 119) * sweep);
          ctx!.clearRect(0, 0, edge, height);
          for (const p of dust) {
            if (p.x < edge) ctx!.fillRect(p.x, p.y, 1 + p.size, 1 + p.size);
          }
        }
      }
      frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (reduced.matches || pause?.checked || !visible) {
        paint();
        tick = 0;
        dust.length = 0;
        return;
      }
      if (!columns.length) {
        const mask = ink!.getImageData(0, 0, width, height).data;
        for (let x = 0; x < width; x++) {
          const ys = [];
          for (let y = 0; y < height; y++) {
            if (mask[4 * (y * width + x) + 3]) ys.push(y);
          }
          columns.push(ys);
        }
      }
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    pause?.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      pause?.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [name, fontReady, weight, scale, light]);

  return (
    <div className="af-vanish" dir="ltr" lang="en" aria-hidden="true">
      <canvas ref={ref} width={1200 * scale} height={(light ? 126 : 150) * scale} />
      <span>{name}</span>
    </div>
  );
}
