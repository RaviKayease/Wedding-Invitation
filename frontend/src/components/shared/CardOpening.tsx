"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Botanical } from "@/components/ui/Botanical";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import { useIntro } from "./IntroProvider";

/** Milliseconds after the tap when the hero starts animating, and when the card is removed. */
const HERO_STARTS_AT = 700;
const CARD_REMOVED_AT = 2700;
const FOLD_EASE = [0.65, 0, 0.25, 1] as const;

type Phase = "idle" | "opening" | "done";

/** The front of the folded card. Rendered inside both flaps so it lines up across the fold. */
function Cover() {
  const { opening } = wedding;
  return (
    <div className="relative flex size-full flex-col items-center justify-center px-6 text-center">
      <Botanical name="rose" rotate={142} pivot="50% 100%" duration={8} className="absolute -left-[14vw] -top-[10vh] w-[min(60vw,480px)] md:-left-[6vw]" />
      <Botanical name="olive" rotate={-35} flip pivot="50% 100%" duration={9} delay={2} className="absolute -bottom-[14vh] -right-[12vw] w-[min(58vw,440px)] md:-right-[4vw]" />
      <Botanical name="jasmine" rotate={-150} pivot="50% 100%" duration={6.5} delay={1} className="absolute -right-[8vw] -top-[6vh] w-[min(30vw,240px)] max-md:hidden" />

      <p className="font-caps text-xs uppercase tracking-[0.4em] text-umber md:text-sm">{opening.eyebrow}</p>
      <p className="mt-5 font-display text-[clamp(3.2rem,8vw,6.5rem)] font-medium italic leading-none text-cocoa">{opening.title}</p>
      <div className="mt-6 flex items-center gap-3" aria-hidden="true">
        <span className="h-px w-12 bg-linear-to-r from-transparent to-gold/60" />
        <span className="size-1.5 rotate-45 bg-gold/80" />
        <span className="h-px w-12 bg-linear-to-l from-transparent to-gold/60" />
      </div>
    </div>
  );
}

function Flap({ side, opening, children }: { side: "left" | "right"; opening: boolean; children: ReactNode }) {
  const left = side === "left";
  return (
    <motion.div
      className={`absolute inset-y-0 ${left ? "left-0 origin-left" : "right-0 origin-right"} w-[calc(50%+1px)] transform-3d`}
      initial={false}
      animate={opening ? { rotateY: left ? -155 : 155 } : { rotateY: 0 }}
      transition={{ duration: 2, delay: 0.2, ease: FOLD_EASE }}
    >
      {/* Outside of the card */}
      <div className="paper absolute inset-0 overflow-hidden backface-hidden [--paper:#efe3d0]">
        <div className="absolute inset-y-0 w-screen" style={left ? { left: 0 } : { right: 0 }}>
          {children}
        </div>
        {/* Soft fold shadow along the centre crease */}
        <div className={`absolute inset-y-0 ${left ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"} w-10 from-cocoa/15 to-transparent`} />
        <motion.div
          className="absolute inset-0 bg-cocoa"
          initial={false}
          animate={{ opacity: opening ? [0, 0.25, 0.4] : 0 }}
          transition={{ duration: 2, delay: 0.2 }}
        />
      </div>
      {/* Inside of the card, seen once it folds past halfway */}
      <div className="paper absolute inset-0 rotate-y-180 backface-hidden [--paper:#f8f1e6]">
        <div className={`absolute inset-y-0 ${left ? "left-0 bg-linear-to-r" : "right-0 bg-linear-to-l"} w-1/3 from-cocoa/15 to-transparent`} />
      </div>
    </motion.div>
  );
}

/** A folded paper card covering the screen. Tapping it unfolds the two halves and starts the music. */
export function CardOpening() {
  const { open, startMusic } = useIntro();
  const { opening } = wedding;
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);
  const sealed = phase !== "done";
  const isOpening = phase === "opening";

  // Always start at the top, and keep the page still until the card has opened.
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (!sealed) return;
    const { style } = document.documentElement;
    const previous = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previous;
    };
  }, [sealed]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  function begin() {
    if (phase !== "idle") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    startMusic();
    setPhase("opening");
    timers.current.push(
      window.setTimeout(open, HERO_STARTS_AT),
      window.setTimeout(() => setPhase("done"), CARD_REMOVED_AT),
    );
  }

  function skip(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    timers.current.forEach((id) => window.clearTimeout(id));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (phase === "idle") startMusic();
    open();
    setPhase("done");
  }

  return (
    <AnimatePresence>
      {sealed && (
        <motion.div
          key="card"
          className="fixed inset-0 z-[90] overflow-hidden perspective-[2400px]"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <Flap side="left" opening={isOpening}>
            <Cover />
          </Flap>
          <Flap side="right" opening={isOpening}>
            <Cover />
          </Flap>

          <motion.p
            className="pointer-events-none absolute inset-x-0 bottom-[30%] z-10 text-center md:bottom-[14%] font-caps text-xs uppercase tracking-[0.35em] text-umber md:text-sm"
            initial={{ opacity: 0 }}
            animate={isOpening ? { opacity: 0 } : { opacity: [0.35, 1, 0.35] }}
            transition={isOpening ? { duration: 0.3 } : { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            {opening.tapLabel}
          </motion.p>

          <button
            type="button"
            onClick={begin}
            disabled={phase !== "idle"}
            aria-label={opening.openLabel}
            className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-cocoa"
          />
          <motion.button
            type="button"
            onClick={skip}
            className="absolute right-4 top-4 z-30 rounded-full border border-cocoa/25 bg-paper/70 px-4 py-1.5 font-caps text-[0.68rem] uppercase tracking-[0.25em] text-umber backdrop-blur-sm transition-colors hover:bg-paper md:right-6 md:top-6"
            animate={{ opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.3, ease: EASE_SOFT }}
          >
            {opening.skipLabel}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
