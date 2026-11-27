"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { EASE_SOFT } from "@/lib/motion";
import type { ImageAsset } from "@/types/wedding";

/** Photo that opens like a curtain from the centre, then drifts with scroll. */
export function VenueImage({ image }: { image: ImageAsset }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1.04]);

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0 overflow-hidden"
      initial={{ clipPath: "inset(14% 18% 14% 18% round 2rem)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.8, ease: EASE_SOFT }}
    >
      <motion.div className="absolute -inset-[8%]" style={{ y, scale }}>
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}
