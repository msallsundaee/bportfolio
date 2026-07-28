"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Block reveal. Small rise, used for body copy and grid items so the page
 * settles rather than performs.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={cn("reveal-root", className)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Headline reveal: the line rises out from behind a mask, the way a plate
 * lifts off a press. Reserved for display type so it signals hierarchy.
 */
export function Masked({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) return <span className={cn("block", className)}>{children}</span>;

  return (
    <span className={cn("reveal-mask block overflow-hidden pb-[0.08em]", className)}>
      <motion.span
        className="block"
        initial={{ y: "108%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * A rule that draws itself in. Motivated: rules are this page's structural
 * device, so drawing one marks the start of a section.
 */
export function DrawRule({
  className,
  weight = "hair",
  delay = 0,
}: {
  className?: string;
  weight?: "hair" | "thick";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const bar = cn(
    "reveal-root w-full origin-left",
    weight === "thick" ? "h-[3px] bg-rule-strong" : "h-px bg-rule",
    className,
  );

  if (reduce) return <div className={bar} aria-hidden />;

  return (
    <motion.div
      aria-hidden
      className={bar}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    />
  );
}

export function Stagger({
  children,
  className,
  stagger = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={cn("reveal-root", className)}
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}
