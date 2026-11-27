"use client";

import { useEffect, useRef } from "react";

const SPARKS = 10;

/** A small burst of gold sparkles and a ring wherever the guest taps or clicks. */
export function TapSparkles() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onDown = (event: PointerEvent) => {
      const layer = layerRef.current;
      if (!layer) return;
      const { clientX: x, clientY: y } = event;

      const ring = document.createElement("span");
      ring.className = "absolute size-16 rounded-full border border-gold-light/80";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      layer.appendChild(ring);
      ring
        .animate(
          [
            { transform: "translate(-50%, -50%) scale(0.1)", opacity: 0.9 },
            { transform: "translate(-50%, -50%) scale(1.4)", opacity: 0 },
          ],
          { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        )
        .addEventListener("finish", () => ring.remove());

      for (let i = 0; i < SPARKS; i++) {
        const spark = document.createElement("span");
        const size = 3 + Math.random() * 4;
        const angle = (Math.PI * 2 * i) / SPARKS + Math.random() * 0.5;
        const distance = 28 + Math.random() * 46;
        spark.className = "absolute rotate-45 bg-gold-light shadow-[0_0_8px_rgb(234_215_168/0.9)]";
        spark.style.width = `${size}px`;
        spark.style.height = `${size}px`;
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        layer.appendChild(spark);
        spark
          .animate(
            [
              { transform: "translate(-50%, -50%) rotate(45deg) scale(1)", opacity: 1 },
              {
                transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) rotate(225deg) scale(0)`,
                opacity: 0,
              },
            ],
            { duration: 700 + Math.random() * 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          )
          .addEventListener("finish", () => spark.remove());
      }
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" />;
}
