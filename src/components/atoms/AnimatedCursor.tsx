import { useEffect, useRef, useState } from 'react';

export default function AnimatedCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let mouseX = ringX;
    let mouseY = ringY;

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      setVisible(true);
    };

    let rafId: number;
    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.12);
      ringY = lerp(ringY, mouseY, 0.12);
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => setHovering(true);
    const onLeave = () => setHovering(false);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const attach = () => {
      document.querySelectorAll('a, button, [role="button"], input, label, select').forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    attach();

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Hide on touch
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed', top: 0, left: 0, zIndex: 9999, pointerEvents: 'none',
          width: 8, height: 8, borderRadius: '50%',
          backgroundColor: '#00C853',
          transition: 'opacity 0.2s, transform 0.05s, width 0.2s, height 0.2s',
          opacity: visible ? 1 : 0,
          transform: `scale(${clicking ? 0.5 : 1})`,
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed', top: 0, left: 0, zIndex: 9998, pointerEvents: 'none',
          width: 40, height: 40, borderRadius: '50%',
          border: `2px solid ${hovering ? '#00C853' : 'rgba(0,200,83,0.5)'}`,
          transition: 'opacity 0.2s, border-color 0.2s, width 0.3s, height 0.3s',
          opacity: visible ? 1 : 0,
          ...(hovering ? { width: 56, height: 56, marginLeft: -8, marginTop: -8 } : {}),
          ...(clicking ? { width: 28, height: 28, marginLeft: 6, marginTop: 6 } : {}),
        }}
      />
    </>
  );
}
