"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AnimatedPixelsLoop() {
  const gridRef = useRef(null);
  const cellsRef = useRef([]);

  const rows = 6;
  const cols = 7;
  const total = rows * cols;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cells = cellsRef.current;

      // Reset
      gsap.set(cells, { opacity: 0 });

      // Animate each pixel individually (so full box never happens)
      cells.forEach((cell) => {
        gsap.to(cell, {
          opacity: 1,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: gsap.utils.random(0, 1.5), // random start per pixel
          repeatDelay: gsap.utils.random(0.2, 1), // random gaps
        });
      });
    }, gridRef);

    return () => ctx.revert();
  }, [rows, cols]);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Pixel Grid */}
      <div
        ref={gridRef}
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 12px)`,
          gridTemplateRows: `repeat(${rows}, 12px)`,
          gap: "20px",
        }}
      >
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            ref={(el) => el && cellsRef.current.push(el)}
            className="bg-[#74F5A1] w-8 h-8"
          />
        ))}
      </div>
    </div>
  );
}
