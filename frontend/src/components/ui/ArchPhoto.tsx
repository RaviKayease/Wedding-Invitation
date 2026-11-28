"use client";

import { motion, useScroll, useTransform, type Variants } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { EASE_SOFT } from "@/lib/motion";
import type { ImageAsset } from "@/types/wedding";
import { cx } from "@/utils/cx";

interface ArchPhotoProps {
  image: ImageAsset;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** When given, the reveal follows this flag instead of scrolling into view. */
  show?: boolean;
  /** Seconds to wait before the photo rises in. */
  delay?: number;
}

const reveal = (delay: number): Variants => ({
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.8, ease: EASE_SOFT, delay } },
});

/** Photo in an arched paper window. It rises into view from the bottom and drifts slowly with scroll. */
export function ArchPhoto({ image, className, sizes = "(min-width: 1024px) 40vw, 90vw", preload = false, show, delay = 0.2 }: ArchPhotoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1.04]);
  const controlled = show !== undefined;

  return (
    <motion.div
      ref={ref}
      className={cx("paper rounded-t-full p-2.5 shadow-lift [--paper:#f8f1e6] md:p-3", className)}
      initial="hidden"
      {...(controlled ? { animate: show ? "show" : "hidden" } : { whileInView: "show", viewport: { once: true, amount: 0.25 } })}
    >
      <motion.div className="relative size-full overflow-hidden rounded-t-full" variants={reveal(delay)}>
        <motion.div className="absolute -inset-[8%] will-change-transform" style={{ y, scale }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover sepia-[0.22] saturate-[0.85]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-peach/15 via-transparent to-cocoa/20 shadow-[inset_0_0_50px_rgb(75_58_46/0.25)]" />
      </motion.div>
    </motion.div>
  );
}
