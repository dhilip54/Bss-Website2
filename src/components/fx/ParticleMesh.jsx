import React, { useEffect, useMemo, useRef } from "react";

function prefersReducedMotion() {
  try {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  } catch {
    return false;
  }
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export default function ParticleMesh({
  className = "",
  density = 58,
  speed = 0.35,
  linkDistance = 125,
  opacity = 0.22,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const stateRef = useRef({
    particles: [],
    w: 0,
    h: 0,
    dpr: 1,
  });

  const palette = useMemo(
    () => ({
      primary: "rgba(47, 158, 126, 1)",
      secondary: "rgba(242, 106, 33, 1)",
      accent: "rgba(31, 159, 230, 1)",
      line: `rgba(255,255,255,${opacity})`,
    }),
    [opacity],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (prefersReducedMotion()) return;

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      if (!rect) return;
      const dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stateRef.current.w = w;
      stateRef.current.h = h;
      stateRef.current.dpr = dpr;

      const count = Math.max(18, Math.floor((w * h) / (density * density)));
      stateRef.current.particles = new Array(count).fill(0).map((_, i) => {
        const t = i / Math.max(1, count - 1);
        const c = t < 0.5 ? palette.primary : palette.secondary;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          r: 1.25 + Math.random() * 1.4,
          c,
          a: 0.55 + Math.random() * 0.35,
        };
      });
    };

    const draw = () => {
      const { w, h, particles } = stateRef.current;
      ctx.clearRect(0, 0, w, h);

      const gradient = ctx.createRadialGradient(w * 0.65, h * 0.35, 0, w * 0.65, h * 0.35, Math.max(w, h));
      gradient.addColorStop(0, "rgba(47, 158, 126, 0.22)");
      gradient.addColorStop(0.45, "rgba(242, 106, 33, 0.10)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDistance) continue;
          const t = 1 - dist / linkDistance;
          ctx.strokeStyle = `rgba(255,255,255,${opacity * t})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const p of particles) {
        ctx.fillStyle = p.c.replace(", 1)", `, ${p.a})`).replace("rgba(", "rgba(");
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = window.requestAnimationFrame(draw);
    };

    resize();
    rafRef.current = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [density, linkDistance, opacity, palette, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}

