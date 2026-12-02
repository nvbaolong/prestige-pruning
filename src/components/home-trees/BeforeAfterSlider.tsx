"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const HANDLE_SPRING = {
  type: "spring",
  stiffness: 520,
  damping: 36,
  mass: 0.45,
} as const;

export default function BeforeAfterSlider() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setHasInteracted(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHasInteracted(true);
      setPosition((p) => Math.max(4, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setHasInteracted(true);
      setPosition((p) => Math.min(96, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setHasInteracted(true);
      setPosition(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setHasInteracted(true);
      setPosition(96);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after hedge comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative h-[320px] w-full select-none overflow-hidden rounded-[20px] bg-[var(--forest)] touch-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--hedges-sun)] sm:h-[440px] lg:h-[520px] ${
        dragging ? "cursor-grabbing" : "cursor-ew-resize"
      }`}
    >
      {/* After layer (right side — neatly trimmed hedge) */}
      <img
        src="/assets/home-trees/photo-hedges-after.png"
        alt="Freshly trimmed hedge after pruning"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Before layer (left side — overgrown hedge clipped to slider position) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src="/assets/home-trees/photo-hedges-before.png"
          alt="Overgrown hedge before pruning"
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Vertical Divider Line + Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20"
        style={{ left: `${position}%` }}
      >
        <div className="h-full w-[2.5px] -translate-x-1/2 bg-[var(--sand-on-dark)] shadow-[0_0_12px_rgba(13,28,20,0.6)]" />

        <motion.div
          animate={{
            scale: dragging && !reduced ? 1.1 : 1,
          }}
          transition={reduced ? { duration: 0 } : HANDLE_SPRING}
          className="absolute left-0 top-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--sand-on-dark)] bg-[var(--forest)] text-[var(--sand-on-dark)] shadow-[0_8px_24px_rgba(13,28,20,0.5)]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 6L3.5 11L8 16" />
            <path d="M14 6L18.5 11L14 16" />
          </svg>
        </motion.div>
      </div>

      {/* Top-left Before Pill */}
      <div
        className={`pointer-events-none absolute left-[24px] top-[24px] z-10 rounded-full bg-[rgba(20,39,28,0.78)] px-[16px] py-[8px] backdrop-blur-xs transition-opacity duration-200 ${
          position < 16 ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--sand-on-dark)]">
          Before
        </p>
      </div>

      {/* Top-right After Pill */}
      <div
        className={`pointer-events-none absolute right-[24px] top-[24px] z-10 rounded-full bg-[rgba(20,39,28,0.78)] px-[16px] py-[8px] backdrop-blur-xs transition-opacity duration-200 ${
          position > 84 ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--sand-on-dark)]">
          After
        </p>
      </div>

      {/* Subtle Drag Hint */}
      <div
        className={`pointer-events-none absolute bottom-[20px] left-1/2 z-10 -translate-x-1/2 rounded-full bg-[rgba(20,39,28,0.74)] px-[14px] py-[6px] backdrop-blur-xs transition-opacity duration-300 ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-dm-sans text-[13px] font-medium leading-[18px] text-[var(--sand-on-dark)] whitespace-nowrap">
          Drag slider to compare
        </p>
      </div>
    </div>
  );
}
