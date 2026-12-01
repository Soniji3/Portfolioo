import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
  time: number;
};

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let points: Point[] = [];
    let animationId = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      points.push({
        x: e.clientX,
        y: e.clientY,
        time: performance.now(),
      });
    };

    const draw = () => {
      if (!running) return;

      const now = performance.now();

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Keep only recent cursor positions
      points = points.filter((p) => now - p.time < 650);

      const color = getComputedStyle(document.documentElement)
        .getPropertyValue("--vermillion")
        .trim();

      // Draw the fading trail
      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1];
        const current = points[i];

        const age = (now - current.time) / 650;
        const opacity = Math.max(0, 1 - age);

        ctx.beginPath();
        ctx.moveTo(previous.x, previous.y);
        ctx.lineTo(current.x, current.y);

        ctx.strokeStyle = color || "#ffff";
        ctx.globalAlpha = opacity * 0.85;
        ctx.lineWidth = 5 * (1 - age * 0.5);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(draw);
    };

    resize();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove);

    animationId = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-trail" />;
}
