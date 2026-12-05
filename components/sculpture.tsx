import { useEffect, useRef } from "react";

const tau = Math.PI * 2;
const { sin, cos } = Math;

export function Sculpture() {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const host = button.current!;
    const canvas = host.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const palette = ["#8775ed", "#bbadff", "#f1eaff", "#dcff88", "#b6ef48"];
    let frame = 0, visible = false, previous = 0, time = 0;
    let px = 0, py = 0, influence = 0, hovering = false;
    let shape = 0, target = 0, tilt = 0;

    function schedule() {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || !ctx) return;
      const still = preference.matches;
      const dt = Math.min((now - previous) / 1000, .05);
      previous = now;
      if (!still) time += dt;
      const blend = still ? 1 : 1 - Math.exp(-dt * 6);
      influence += ((hovering && !still ? 1 : 0) - influence) * blend;
      shape += (target - shape) * blend;
      tilt += (px * influence * .75 - tilt) * blend;

      const rect = canvas.getBoundingClientRect();
      const size = Math.round(rect.width * Math.min(devicePixelRatio, 2));
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const scroll = still ? 0 : Math.max(0, Math.min(1, (.24 * innerHeight - rect.top) / rect.height));
      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";
      const angle = -.55 + tilt + .28 * sin(.5 * time) + scroll * 2;
      const ca = cos(angle), sa = sin(angle);
      const rows = rect.width < 450 ? 42 : 64;
      const samples = rect.width < 450 ? 180 : 260;

      // A folded annulus of dotted threads. Each thread travels at its own speed.
      for (let row = 0; row < rows; row++) {
        const v = row / (rows - 1);
        const band = 2 * v - 1;
        ctx.fillStyle = palette[Math.min(4, Math.floor(v * 5))];
        for (let i = 0; i < samples; i++) {
          const u = tau * i / samples + time * (.14 + .035 * v);
          const fold = 2 * u + .64 * time + .65 * sin(3 * u - time * .4);
          const wave = (1 - shape) * sin(3 * u + time * .5) + shape * sin(5 * u - time * .4);
          const radius = .257 + .043 * wave + .128 * band * cos(fold);
          const depth = .115 * band * sin(fold) + .074 * wave;
          const x = radius * cos(u);
          const y = radius * sin(u) * .88 + depth * .52;
          let sx = (ca * x - sa * y) * (1 + depth);
          let sy = (sa * x + ca * y) * (1 + depth);
          // Unravel the threads into a flowing wave on the way to the work section.
          sx += scroll * (.44 * cos(u) - sx);
          sy += scroll * (.13 * sin(4 * cos(u) + time) + band * .07 + .19 - sy);
          const dx = sx - px, dy = sy - py;
          const push = influence * 1.8 * Math.exp(-85 * (dx * dx + dy * dy));
          sx += (dx - .48 * dy) * push;
          sy += (dy + .48 * dx) * push;
          const dot = size * (.0023 + depth * .004);
          ctx.globalAlpha = .66 + depth * 1.5;
          ctx.fillRect((.5 + sx) * size, (.5 + sy) * size, dot, dot);
        }
      }
      if (!still) schedule();
    }

    function move(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      px = (event.clientX - rect.left) / rect.width - .5;
      py = (event.clientY - rect.top) / rect.height - .5;
      hovering = true;
    }
    function leave() { hovering = false; }
    function change() { target = 1 - target; schedule(); }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(host);
    const resize = new ResizeObserver(schedule);
    resize.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    host.addEventListener("click", change);
    preference.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
      host.removeEventListener("click", change);
      preference.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return <button ref={button} type="button" className="sculpture" aria-label="Reshape the particle sculpture">
    <canvas width="0" height="0" aria-hidden="true" />
    <span>Reshape <b aria-hidden="true">+</b></span>
  </button>;
}
