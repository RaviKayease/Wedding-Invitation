"use client";

import { motion, type Variants } from "motion/react";
import { EASE_SOFT, fadeUp, staggerContainer } from "@/lib/motion";
import { cx } from "@/utils/cx";

const grow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 1.3, ease: EASE_SOFT } },
};

/** Gold line with a small diamond in the middle. */
export function GoldRule({ className }: { className?: string }) {
  return (
    <motion.div variants={grow} className={cx("flex items-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold md:w-24" />
      <span className="size-2 rotate-45 border border-gold" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold md:w-24" />
    </motion.div>
  );
}

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** "light" for dark backgrounds, "dark" for ivory backgrounds. */
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}

export function SectionTitle({ eyebrow, title, subtitle, tone = "light", align = "center", className }: SectionTitleProps) {
  const centered = align === "center";
  return (
    <motion.div
      className={cx(centered ? "mx-auto text-center" : "text-left", "max-w-3xl", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={staggerContainer(0.14)}
    >
      {eyebrow ? (
        <motion.p variants={fadeUp} className="font-caps text-xs uppercase tracking-[0.45em] text-gold md:text-sm">
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2
        variants={fadeUp}
        className={cx(
          "mt-4 font-display text-[clamp(2.75rem,6.5vw,6rem)] leading-[1.02]",
          tone === "light" ? "text-ivory" : "text-forest",
        )}
      >
        {title}
      </motion.h2>
      <GoldRule className={cx("mt-6", centered ? "justify-center" : "justify-start")} />
      {subtitle ? (
        <motion.p
          variants={fadeUp}
          className={cx("mt-6 font-serif text-xl italic md:text-2xl", tone === "light" ? "text-ivory/75" : "text-ink/75")}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
