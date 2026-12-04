import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  const position = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const animationFrame = useRef<number | null>(null);
  const hasPosition = useRef(false);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const animate = () => {
      const easing = 0.95;

      current.current.x += (position.current.x - current.current.x) * easing;

      current.current.y += (position.current.y - current.current.y) * easing;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `
          translate3d(
            ${current.current.x - 4}px,
            ${current.current.y - 4}px,
            0
          )
        `;
      }

      const distance = Math.hypot(
        position.current.x - current.current.x,
        position.current.y - current.current.y,
      );

      if (distance > 0.1) {
        animationFrame.current = requestAnimationFrame(animate);
      } else {
        animationFrame.current = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      position.current = {
        x: event.clientX,
        y: event.clientY,
      };

      if (!hasPosition.current) {
        current.current = { ...position.current };
        hasPosition.current = true;
      }

      setVisible(true);

      if (animationFrame.current === null) {
        animationFrame.current = requestAnimationFrame(animate);
      }
    };

    const handlePointerLeave = () => {
      setVisible(false);

      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }

      hasPosition.current = false;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);

      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="cursor-trail"
      style={{
        opacity: visible ? 1 : 0,
      }}
    >
      <img src="/cursor.png" alt="" draggable={false} width={24} height={24} />
    </div>
  );
}
