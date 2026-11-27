"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import { useIntro } from "./IntroProvider";
import { Rosette } from "./Rosette";

/** Milliseconds after the tap when the hero starts animating, and when the gate is removed. */
const HERO_STARTS_AT = 500;
const GATE_REMOVED_AT = 2500;
const DOOR_EASE = [0.7, 0, 0.25, 1] as const;

type Phase = "idle" | "opening" | "done";

function Door({ side, opening }: { side: "left" | "right"; opening: boolean }) {
  const left = side === "left";
  const seam = left ? "right" : "left";
  const rosetteStyle: CSSProperties = {
    [seam]: 0,
    transform: `translate(${left ? "50%" : "-50%"}, -50%)`,
  };

  return (
    <motion.div
      className={`absolute inset-y-0 ${left ? "left-0 origin-left" : "right-0 origin-right"} w-[calc(50%+1px)] overflow-hidden`}
      style={{
        background: `radial-gradient(ellipse 120% 80% at ${left ? "100%" : "0%"} 42%, #1b5445 0%, #0d332b 45%, #071d18 100%)`,
      }}
      initial={false}
      animate={opening ? { rotateY: left ? 100 : -100, opacity: [1, 1, 0.6] } : { rotateY: 0, opacity: 1 }}
      transition={{ duration: 1.9, delay: 0.35, ease: DOOR_EASE }}
    >
      <div className="bg-jaali absolute inset-0 opacity-[0.12]" />

      {/* Carved frame and arch */}
      <div className="absolute inset-[3%] border border-gold/45" />
      <div className="absolute inset-[4.5%] border border-gold/20" />
      <svg className="absolute inset-[9%] size-[82%]" viewBox="0 0 100 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <path d="M10 198 V72 C10 40 30 22 50 6 C70 22 90 40 90 72 V198" fill="none" stroke="#c9a45c" strokeOpacity="0.55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <path d="M16 198 V76 C16 47 33 31 50 17 C67 31 84 47 84 76 V198" fill="none" stroke="#c9a45c" strokeOpacity="0.3" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Half of the rosette, so both doors together show the whole flower */}
      <div className="absolute top-[40%] size-[min(78vw,54svh,440px)]" style={rosetteStyle}>
        <Rosette drawn className="size-full text-gold drop-shadow-[0_0_12px_rgb(201_164_92/0.45)]" />
      </div>

      {/* Door ring */}
      <div
        className="absolute top-[66%] size-9 rounded-full border-2 border-gold/80 shadow-glow md:size-11"
        style={{ [seam]: "7%" }}
      />

      {/* Shadow along the seam */}
      <div className={`absolute inset-y-0 ${left ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"} w-16 from-black/45 to-transparent`} />
    </motion.div>
  );
}

/** Full-screen palace gates. A tap opens them and starts the music. */
export function Gate() {
  const { open, startMusic } = useIntro();
  const { opening, couple } = wedding;
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);
  const sealed = phase !== "done";
  const isOpening = phase === "opening";

  // Always start at the top, and keep the page still until the gates are gone.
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
      window.setTimeout(() => setPhase("done"), GATE_REMOVED_AT),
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
          key="gate"
          className="fixed inset-0 z-[90] overflow-hidden perspective-[1800px]"
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <Door side="left" opening={isOpening} />
          <Door side="right" opening={isOpening} />

          {/* Light pouring through the opening */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-[80vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(255_246_220/0.95),rgb(234_215_168/0.45)_35%,transparent_70%)] mix-blend-screen"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isOpening ? { opacity: [0, 1, 0], scaleX: [0, 0.5, 1.8] } : { opacity: 0, scaleX: 0 }}
            transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
          />

          {/* Words over the gates */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-[9%] z-10 flex flex-col items-center px-6 text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={isOpening ? { opacity: 0, y: 30 } : { opacity: 1, y: 0 }}
            transition={{ duration: isOpening ? 0.4 : 1.2, delay: isOpening ? 0 : 1.2, ease: EASE_SOFT }}
          >
            <p className="font-caps text-[0.65rem] uppercase tracking-[0.45em] text-gold-light/90 md:text-xs">{opening.eyebrow}</p>
            <p className="text-gold-foil mt-3 font-display text-4xl italic md:text-5xl">{couple.initials}</p>
            <motion.p
              className="mt-6 flex items-center gap-3 font-caps text-[0.7rem] uppercase tracking-[0.4em] text-ivory md:text-sm"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="h-px w-8 bg-gold" />
              {opening.tapLabel}
              <span className="h-px w-8 bg-gold" />
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={begin}
            disabled={phase !== "idle"}
            aria-label={opening.openLabel}
            className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-gold"
          />
          <button
            type="button"
            onClick={skip}
            className="absolute right-4 top-4 z-30 rounded-full border border-gold/40 bg-night/40 px-4 py-1.5 font-caps text-[0.65rem] uppercase tracking-[0.3em] text-gold-light backdrop-blur-sm transition-colors hover:bg-gold/20 md:right-6 md:top-6"
          >
            {opening.skipLabel}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
