"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { EASE_SOFT } from "@/lib/motion";
import { useIntro } from "./IntroProvider";

/*
 * Cream curtain over the hero. When the invitation opens, each half is pulled from the centre
 * by its pearl edge: the strips of cloth follow one after another and bunch into folds at the side.
 * The valance then drops in with a small bounce. The curtain stays, framing the hero, and scrolls with it.
 */

const STRIPS = 9;
/** Width of each gathered side, in vw. */
const GATHER_VW = 11;
const STRIP_VW = 50 / STRIPS;

const CLOTH: CSSProperties = {
  backgroundImage: "url(/images/opening/curtain.webp)",
  backgroundSize: "auto 100%",
  backgroundRepeat: "repeat-x",
};

const PEARLS: CSSProperties = {
  backgroundImage: "radial-gradient(circle at 40% 35%, #fffdf8 0 18%, #f1e8d8 42%, #c7b89c 68%, transparent 72%)",
  backgroundSize: "11px 13px",
  backgroundRepeat: "repeat-y",
};

function CurtainHalf({ side, pulled }: { side: "left" | "right"; pulled: boolean }) {
  const left = side === "left";
  return (
    <div className={`absolute inset-y-0 ${left ? "left-0" : "right-0"} w-1/2 perspective-[1100px]`}>
      {Array.from({ length: STRIPS }, (_, i) => {
        // i = 0 sits against the wall, i = STRIPS - 1 is the pearl edge in the centre.
        const offset = i * STRIP_VW;
        const shift = i * (GATHER_VW / STRIPS) - offset;
        const delay = 0.8 + (STRIPS - 1 - i) * 0.17;
        const turn = (i % 2 === 0 ? 1 : -1) * 56;
        const lead = i === STRIPS - 1;
        const fromHalfStart = left ? offset : 50 - offset - STRIP_VW;
        return (
          <motion.div
            key={i}
            className="absolute inset-y-0 will-change-transform"
            style={{
              ...CLOTH,
              [left ? "left" : "right"]: `${offset}vw`,
              width: `calc(${STRIP_VW}vw + 1px)`,
              backgroundPosition: `${-fromHalfStart}vw 0`,
            }}
            initial={false}
            animate={pulled ? { x: `${left ? shift : -shift}vw`, rotateY: left ? turn : -turn } : { x: "0vw", rotateY: 0 }}
            transition={{
              x: { type: "spring", stiffness: 11, damping: 6.8, mass: 1, delay },
              rotateY: { duration: 4, ease: [0.45, 0, 0.2, 1], delay },
            }}
          >
            {/* Folds darken as the cloth bunches */}
            <motion.div
              className="absolute inset-0 bg-cocoa"
              initial={false}
              animate={{ opacity: pulled ? (i % 2 ? 0.18 : 0.05) : 0 }}
              transition={{ duration: 3.4, delay }}
            />
            {lead ? <span aria-hidden="true" className={`absolute inset-y-0 ${left ? "right-0" : "left-0"} w-[11px]`} style={PEARLS} /> : null}
          </motion.div>
        );
      })}
    </div>
  );
}

/** Pearl rope holding each gathered curtain. */
function TieBack({ side, show }: { side: "left" | "right"; show: boolean }) {
  const left = side === "left";
  const pearls = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return { x: Math.round(6 + 88 * t), y: Math.round(12 + 26 * Math.sin(Math.PI * t)) };
  });
  return (
    <motion.svg
      viewBox="0 0 100 50"
      aria-hidden="true"
      className={`absolute top-[58%] ${left ? "left-0" : "right-0"}`}
      style={{ width: `${GATHER_VW + 2}vw`, minWidth: 56 }}
      initial={false}
      animate={show ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: -12 }}
      transition={{ type: "spring", stiffness: 160, damping: 14, delay: show ? 5.3 : 0 }}
    >
      <defs>
        <radialGradient id={`hero-tie-${side}`} cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="0.45" stopColor="#f1e8d8" />
          <stop offset="1" stopColor="#c7b89c" />
        </radialGradient>
      </defs>
      {pearls.map((p) => (
        <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="4.4" fill={`url(#hero-tie-${side})`} />
      ))}
    </motion.svg>
  );
}

export function HeroCurtain() {
  const { opened } = useIntro();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <CurtainHalf side="left" pulled={opened} />
      <CurtainHalf side="right" pulled={opened} />
      <TieBack side="left" show={opened} />
      <TieBack side="right" show={opened} />
      <motion.div
        className="absolute inset-x-0 top-0 h-[clamp(80px,14vh,150px)] drop-shadow-[0_10px_10px_rgb(75_58_46/0.2)]"
        style={{ backgroundImage: "url(/images/opening/valance.webp)", backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }}
        initial={{ y: "-115%" }}
        animate={{ y: opened ? "0%" : "-115%" }}
        transition={opened ? { type: "spring", stiffness: 100, damping: 8.5, delay: 4.8 } : { duration: 0.3, ease: EASE_SOFT }}
      />
    </div>
  );
}
