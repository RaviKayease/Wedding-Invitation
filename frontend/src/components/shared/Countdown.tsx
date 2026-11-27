"use client";

import { AnimatePresence, motion } from "motion/react";
import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import { EASE_SOFT } from "@/lib/motion";

const UNITS = ["days", "hours", "minutes", "seconds"] as const;

function Digits({ value }: { value: number | undefined }) {
  const text = value === undefined ? "--" : String(value).padStart(2, "0");
  return (
    <span className="relative block h-[1.05em] overflow-hidden font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[1.05] text-forest lining-nums tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          className="block"
          initial={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease: EASE_SOFT }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Live countdown. `dateLabel` is formatted on the server. */
export function Countdown({ dateLabel }: { dateLabel: string }) {
  const { countdown, weddingDate } = wedding;
  const remaining = useCountdown(weddingDate);

  return (
    <Section id="countdown" tone="ivory">
      <div aria-hidden="true" className="bg-jaali pointer-events-none absolute -inset-24 opacity-[0.07]" />
      <SectionTitle eyebrow={countdown.eyebrow} title={countdown.title} subtitle={dateLabel} tone="dark" />

      {remaining?.done ? (
        <p className="mt-14 text-center font-display text-5xl italic text-forest">{countdown.doneLabel}</p>
      ) : (
        <motion.ul
          className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-y-12 md:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {UNITS.map((unit, index) => (
            <motion.li
              key={unit}
              variants={{
                hidden: { opacity: 0, y: 40, rotateX: -50 },
                show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: EASE_SOFT } },
              }}
              className={`flex flex-col items-center ${index > 0 ? "md:border-l md:border-gold/40" : ""} ${index % 2 === 1 ? "max-md:border-l max-md:border-gold/40" : ""}`}
            >
              <Digits value={remaining?.[unit]} />
              <span className="mt-3 font-caps text-[0.7rem] uppercase tracking-[0.4em] text-gold-dark md:text-sm">
                {countdown.units[unit]}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </Section>
  );
}
