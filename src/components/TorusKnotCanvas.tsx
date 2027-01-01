"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface TorusKnotCanvasProps {
  className?: string;
}

interface KnotSegment {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  z: number;
  strand: number;
}

/**
 * Optimized 3D-projected Torus Knot (p=3, q=5) on HTML5 Canvas 2D:
 * - True depth sorting (painter's algorithm)
 * - IntersectionObserver + visibilitychange auto-pause when off-screen/hidden
 * - Full redraw on resize & theme switch even under prefers-reduced-motion
 * - Cached rect inside ResizeObserver (no layout thrashing on pointermove)
 */
export function TorusKnotCanvas({ className = "" }: TorusKnotCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const drawRef = useRef<(() => void) | null>(null);

  themeRef.current = theme;

  // Redraw immediately when theme changes (crucial for reduced-motion mode)
  useEffect(() => {
    drawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isRunning = false;
    let isInView = true;
    let isTabVisible = document.visibilityState === "visible";

    let width = 0;
    let height = 0;
    let cachedRect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let time = 0;

    const project = (
      x: number,
      y: number,
      z: number,
      cosX: number,
      sinX: number,
      cosY: number,
      sinY: number,
      scale: number,
      cx: number,
      cy: number
    ) => {
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const perspective = 6.2 / (6.2 - z2);
      return {
        sx: cx + x1 * scale * perspective,
        sy: cy + y2 * scale * perspective,
        z: z2,
      };
    };

    const draw = () => {
      if (width < 2 || height < 2) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === "dark";
      const goldRGB = isDark ? "212, 180, 106" : "154, 120, 43";
      const brightGoldRGB = isDark ? "240, 214, 146" : "125, 94, 25";
      const tealRGB = isDark ? "75, 163, 158" : "31, 107, 104";

      pointerX += (targetPointerX - pointerX) * 0.04;
      pointerY += (targetPointerY - pointerY) * 0.04;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);
      const scale = minDim * 0.165;

      const rotY = time * 0.28 + pointerX * 0.55;
      const rotX = 0.42 + Math.sin(time * 0.18) * 0.16 + pointerY * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Subtle outer sacred orbit rings
      ctx.save();
      ctx.strokeStyle = `rgba(${goldRGB}, ${isDark ? 0.12 : 0.15})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.41, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.455, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Adaptive resolution for mobile smoothness
      const SAMPLES = width < 640 ? 150 : 220;
      const STRANDS = 3;
      const P = 3;
      const Q = 5;

      const segments: KnotSegment[] = [];
      let primaryPoints: Array<{ sx: number; sy: number; z: number }> = [];

      for (let s = 0; s < STRANDS; s++) {
        const strandPhase = (s * Math.PI * 2) / STRANDS;
        const tubeOffset = s === 0 ? 0 : 0.16;
        const pts: Array<{ sx: number; sy: number; z: number }> = [];

        for (let i = 0; i <= SAMPLES; i++) {
          const t = (i / SAMPLES) * Math.PI * 2;
          const r = 1.55 + 0.58 * Math.cos(Q * t);
          const bx = r * Math.cos(P * t);
          const by = r * Math.sin(P * t);
          const bz = 0.68 * Math.sin(Q * t);

          const twist = t * 10 + strandPhase + time * 0.6;
          pts.push(
            project(
              bx + Math.cos(twist) * tubeOffset,
              by + Math.sin(twist) * tubeOffset,
              bz + Math.sin(twist * 0.5) * tubeOffset,
              cosX,
              sinX,
              cosY,
              sinY,
              scale,
              cx,
              cy
            )
          );
        }

        if (s === 0) primaryPoints = pts;

        for (let i = 0; i < SAMPLES; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          segments.push({
            x0: p0.sx,
            y0: p0.sy,
            x1: p1.sx,
            y1: p1.sy,
            z: (p0.z + p1.z) * 0.5,
            strand: s,
          });
        }
      }

      // True painter's algorithm depth sort (back-to-front)
      segments.sort((a, b) => a.z - b.z);

      ctx.lineCap = "round";
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        const depthNorm = Math.max(0, Math.min(1, (seg.z + 2.4) / 4.8));
        const baseAlpha =
          seg.strand === 0
            ? (isDark ? 0.16 : 0.2) + depthNorm * (isDark ? 0.64 : 0.58)
            : (isDark ? 0.06 : 0.09) + depthNorm * (isDark ? 0.28 : 0.26);

        const color =
          seg.strand === 2 ? tealRGB : seg.strand === 0 ? brightGoldRGB : goldRGB;

        ctx.beginPath();
        ctx.moveTo(seg.x0, seg.y0);
        ctx.lineTo(seg.x1, seg.y1);
        ctx.strokeStyle = `rgba(${color}, ${baseAlpha.toFixed(3)})`;
        ctx.lineWidth =
          seg.strand === 0 ? 0.9 + depthNorm * 1.9 : 0.6 + depthNorm * 0.85;
        ctx.stroke();
      }

      // Traveling luminous nodes along primary knot
      if (primaryPoints.length > 0) {
        const pulseCount = 5;
        for (let k = 0; k < pulseCount; k++) {
          const idx =
            Math.floor(((time * 0.08 + k / pulseCount) % 1) * SAMPLES) % SAMPLES;
          const pt = primaryPoints[idx];
          const depthNorm = Math.max(0, Math.min(1, (pt.z + 2.4) / 4.8));
          const radius = 2.2 + depthNorm * 2.8;

          const grad = ctx.createRadialGradient(
            pt.sx,
            pt.sy,
            0,
            pt.sx,
            pt.sy,
            radius * 4.2
          );
          grad.addColorStop(
            0,
            `rgba(${brightGoldRGB}, ${(0.85 * depthNorm + 0.15).toFixed(3)})`
          );
          grad.addColorStop(
            0.4,
            `rgba(${goldRGB}, ${(0.3 * depthNorm).toFixed(3)})`
          );
          grad.addColorStop(1, `rgba(${goldRGB}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius * 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${brightGoldRGB}, ${(0.7 + depthNorm * 0.3).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    drawRef.current = draw;

    let lastTimestamp = 0;

    const tick = (now: number) => {
      if (!isRunning) return;
      if (lastTimestamp === 0) lastTimestamp = now;
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      time += dt * 0.72;
      draw();
      animationFrameId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      const shouldRun = !prefersReducedMotion && isInView && isTabVisible;
      if (shouldRun && !isRunning) {
        isRunning = true;
        lastTimestamp = 0;
        animationFrameId = requestAnimationFrame(tick);
      } else if (!shouldRun && isRunning) {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
      }
    };

    const resize = () => {
      cachedRect = canvas.getBoundingClientRect();
      width = cachedRect.width;
      height = cachedRect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(); // Always redraw after canvas.width resets buffer!
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      syncLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || !isInView) return;
      const nx =
        ((e.clientX - cachedRect.left) / Math.max(1, cachedRect.width) - 0.5) * 2;
      const ny =
        ((e.clientY - cachedRect.top) / Math.max(1, cachedRect.height) - 0.5) * 2;
      targetPointerX = Math.max(-1, Math.min(1, nx));
      targetPointerY = Math.max(-1, Math.min(1, ny));
    };

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
    }

    // Initial static frame + start loop if allowed
    draw();
    syncLoop();

    return () => {
      isRunning = false;
      drawRef.current = null;
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`h-full w-full pointer-events-none select-none ${className}`}
    />
  );
}
