"use client";

import { useEffect, useRef } from "react";
import { MARK_REST, projectMark } from "@/lib/mark";

const VIEW = 100;
const REST = projectMark(MARK_REST.yaw, MARK_REST.pitch, VIEW);

/**
 * The Arichan mark as a slowly turning line drawing. It server-renders in its
 * resting pose, so it is visible without JavaScript and never flashes; the
 * motion is a progressive layer that also leans toward the pointer.
 */
export default function LineMark({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const visible = useRef<SVGPathElement>(null);
  const hidden = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const pointer = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let frame = 0;
    let running = false;
    let last = performance.now();
    let clock = 0;

    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      // Critically damped follow, so the lean settles without overshoot.
      const k = 1 - Math.exp(-dt * 3);
      lean.x += (pointer.x - lean.x) * k;
      lean.y += (pointer.y - lean.y) * k;

      // Kept within about ±0.3 rad of rest: past that the legs overlap and
      // the drawing stops reading as an "A".
      const yaw = MARK_REST.yaw + Math.sin(clock * 0.38) * 0.2 + lean.x * 0.1;
      const pitch = MARK_REST.pitch + Math.sin(clock * 0.23) * 0.04 + lean.y * 0.06;
      const paths = projectMark(yaw, pitch, VIEW);
      visible.current?.setAttribute("d", paths.visible);
      hidden.current?.setAttribute("d", paths.hidden);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    let inView = false;
    const sync = () => (inView && !document.hidden ? start() : stop());
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(el);

    const onVisibility = sync;
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      className={className}
      aria-hidden
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        ref={hidden}
        d={REST.hidden}
        stroke="currentColor"
        strokeWidth={0.4}
        strokeDasharray="1.5 1.5"
        opacity={0.35}
      />
      <path
        ref={visible}
        d={REST.visible}
        stroke="currentColor"
        strokeWidth={0.55}
      />
    </svg>
  );
}
