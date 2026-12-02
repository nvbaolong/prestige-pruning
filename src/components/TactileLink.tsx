"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePressDepth } from "@/components/interior/press-depth";

const PRESS_SPRING = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.45,
} as const;

type TactileLinkProps = {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
};

export function TactileLink({
  href,
  className = "",
  onClick,
  children,
}: TactileLinkProps) {
  const reduced = useReducedMotion();
  const { pressed, origin, ref, bind } = usePressDepth();

  const tiltX = !reduced && pressed && origin ? origin.y * -4 : 0;
  const tiltY = !reduced && pressed && origin ? origin.x * 4 : 0;

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      {...bind}
      animate={{
        scale: pressed && !reduced ? 0.97 : 1,
        y: pressed && !reduced ? 1 : 0,
        rotateX: tiltX,
        rotateY: tiltY,
      }}
      transition={reduced ? { duration: 0 } : PRESS_SPRING}
      style={{ transformPerspective: 600 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

type TactileButtonProps = {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
};

export function TactileButton({
  type = "button",
  disabled = false,
  className = "",
  onClick,
  children,
}: TactileButtonProps) {
  const reduced = useReducedMotion();
  const { pressed, origin, ref, bind } = usePressDepth({ disabled });

  const tiltX = !reduced && pressed && origin ? origin.y * -4 : 0;
  const tiltY = !reduced && pressed && origin ? origin.x * 4 : 0;

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...bind}
      animate={{
        scale: pressed && !reduced ? 0.97 : 1,
        y: pressed && !reduced ? 1 : 0,
        rotateX: tiltX,
        rotateY: tiltY,
      }}
      transition={reduced ? { duration: 0 } : PRESS_SPRING}
      style={{ transformPerspective: 600 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
