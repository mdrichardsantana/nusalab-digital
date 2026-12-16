"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

export interface FadeInSectionProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function FadeInSection({ children, className }: FadeInSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
