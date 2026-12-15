"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Pulse = { a: number; b: number; t: number; speed: number };

const LINK = 165; // px — max distance for a connection
const DENSITY = 1 / 11000; // nodes per px²

/**
 * Slow-drifting neural network for the footer background: nodes, faint links,
 * and the odd red signal travelling along a link. Low contrast by design so text
 * on top stays readable. Pauses off-screen; static under reduced motion.
 */
export function NeuralField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let visible = false;
    let last = performance.now();

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(24, Math.min(140, Math.round(w * h * DENSITY)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() * 1.2 + 0.6,
      }));
      pulses = [];
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);

      // move
      for (const p of nodes) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
      }

      // links
      const near: [number, number][] = [];
      ctx.lineWidth = 0.6;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            near.push([i, j]);
            ctx.strokeStyle = `rgba(255,255,255,${(1 - d / LINK) * 0.2})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const p of nodes) {
        ctx.fillStyle = "rgba(255,255,255,0.4)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // signals
      if (!reduce && near.length && pulses.length < 7 && Math.random() < 0.035) {
        const [a, b] = near[Math.floor(Math.random() * near.length)];
        pulses.push({ a, b, t: 0, speed: 0.0006 + Math.random() * 0.0006 });
      }
      pulses = pulses.filter((s) => {
        s.t += s.speed * dt;
        if (s.t >= 1) return false;
        const A = nodes[s.a];
        const B = nodes[s.b];
        if (Math.hypot(A.x - B.x, A.y - B.y) > LINK * 1.15) return false;
        const x = A.x + (B.x - A.x) * s.t;
        const y = A.y + (B.y - A.y) * s.t;
        const fade = Math.sin(Math.PI * s.t);
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, `rgba(245,0,49,${0.75 * fade})`);
        g.addColorStop(1, "rgba(245,0,49,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      draw(dt);
      if (visible) raf = requestAnimationFrame(loop);
    };

    seed();
    draw(0);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !reduce;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      seed();
      draw(0);
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
