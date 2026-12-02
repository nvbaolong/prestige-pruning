"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePressDepth } from "@/components/interior/press-depth";

const PRESS_SPRING = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.45,
} as const;

type FloatingCallButtonProps = {
  variant?: "leaf" | "sun" | "reports";
};

export default function FloatingCallButton({
  variant = "leaf",
}: FloatingCallButtonProps) {
  const reduced = useReducedMotion();
  const { pressed, origin, ref, bind } = usePressDepth();

  const tiltX = !reduced && pressed && origin ? origin.y * -4 : 0;
  const tiltY = !reduced && pressed && origin ? origin.x * 4 : 0;

  const styles = {
    leaf: {
      bg: "bg-[var(--leaf)]",
      text: "text-[var(--ink)]",
      icon: "/assets/icon-phone.svg",
    },
    sun: {
      bg: "bg-[var(--hedges-sun)]",
      text: "text-[var(--forest)]",
      icon: "/assets/icon-phone.svg",
    },
    reports: {
      bg: "bg-[var(--reports-blue)]",
      text: "text-[var(--sand-on-dark)]",
      icon: "/assets/arborist-reports/icon-phone-sky.svg",
    },
  }[variant];

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      <div className="relative inline-flex items-center justify-center">
        {/* Subtle attention ring */}
        {!reduced && (
          <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full ${styles.bg}`}
            initial={{ scale: 1, opacity: 0.45 }}
            animate={{ scale: [1, 1.18, 1.28], opacity: [0.45, 0.18, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: "easeOut",
            }}
          />
        )}

        <motion.a
          ref={ref}
          href="tel:0439866225"
          aria-label="Call 0439 866 225"
          {...bind}
          initial={reduced ? false : { opacity: 0, y: 16, scale: 0.94 }}
          animate={{
            opacity: 1,
            y: pressed && !reduced ? 1 : 0,
            scale: pressed && !reduced ? 0.96 : 1,
            rotateX: tiltX,
            rotateY: tiltY,
          }}
          whileHover={reduced ? undefined : { y: -2 }}
          transition={reduced ? { duration: 0 } : PRESS_SPRING}
          style={{ transformPerspective: 600 }}
          className={`relative inline-flex items-center gap-[10px] rounded-full ${styles.bg} px-[22px] py-[14px] font-dm-sans text-[15px] font-semibold leading-[20px] ${styles.text} shadow-[0_12px_28px_-6px_rgba(20,39,28,0.45),0_0_0_1px_rgba(23,32,26,0.08)] transition-colors hover:brightness-95 sm:px-[24px] sm:py-[15px] sm:text-[16px]`}
        >
          <motion.img
            src={styles.icon}
            alt=""
            animate={
              reduced ? undefined : { rotate: [0, -10, 10, -6, 6, 0] }
            }
            transition={{
              duration: 0.65,
              repeat: Infinity,
              repeatDelay: 3.35,
              ease: "easeInOut",
            }}
            className="h-[18px] w-[18px] shrink-0"
          />
          <span className="whitespace-nowrap">Call 0439 866 225</span>
        </motion.a>
      </div>
    </div>
  );
}
