"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import { useIntro } from "./IntroProvider";

/*
 * Opening, in the style of a luxury e-invite:
 * 1. Sage-green embossed doors with a "Tap to open" badge.
 * 2. Tap: the doors slide apart, revealing a cream curtain with a pearl trim.
 * 3. The curtain draws aside and gathers, revealing the hero.
 * All textures are pre-rendered images, so only transforms and opacity animate (smooth on phones).
 */

const ASSETS = [
  "/images/textures/paper.webp",
  "/images/opening/curtain.webp",
  "/images/opening/valance.webp",
  "/images/opening/emboss-olive.webp",
  "/images/opening/emboss-jasmine.webp",
  "/images/opening/emboss-white-rose.webp",
];

/** Milliseconds after the tap. */
const CURTAIN_OPENS_AT = 1350;
const HERO_STARTS_AT = 1800;
const OPENING_REMOVED_AT = 4000;

const SLIDE = [0.65, 0, 0.25, 1] as const;
const DRAW = [0.6, 0, 0.2, 1] as const;
const SAGE = "#8e9a7b";

type Phase = "idle" | "doors" | "curtain" | "done";

const round = (n: number) => Math.round(n * 100) / 100;

/** Scalloped badge outline. Fixed maths so server and browser match. */
function scallopPath(cx: number, cy: number, radius: number, bumps: number, depth: number): string {
  const point = (angle: number, r: number) => `${round(cx + r * Math.cos(angle))} ${round(cy + r * Math.sin(angle))}`;
  const step = (Math.PI * 2) / bumps;
  let d = `M${point(0, radius - depth)}`;
  for (let i = 0; i < bumps; i++) d += ` Q${point(step * (i + 0.5), radius + depth)} ${point(step * (i + 1), radius - depth)}`;
  return `${d}Z`;
}

const BADGE_PATH = scallopPath(100, 100, 90, 22, 5);
const BADGE_PEARLS = Array.from({ length: 40 }, (_, i) => {
  const a = (i / 40) * Math.PI * 2;
  return { x: round(100 + 76 * Math.cos(a)), y: round(100 + 76 * Math.sin(a)) };
});

const paper = (color: string): CSSProperties => ({
  backgroundColor: color,
  backgroundImage: "url(/images/textures/paper.webp)",
  backgroundSize: "480px 480px",
});

/** Pearl-shaded circles, used for the badge ring and tie-backs. */
function PearlDefs({ id }: { id: string }) {
  return (
    <radialGradient id={id} cx="38%" cy="32%" r="70%">
      <stop offset="0" stopColor="#fffdf8" />
      <stop offset="0.45" stopColor="#f1e8d8" />
      <stop offset="1" stopColor="#c7b89c" />
    </radialGradient>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="relative block size-[clamp(150px,34vw,210px)] drop-shadow-[0_14px_18px_rgb(52_64_44/0.35)]">
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <pattern id="badge-paper" patternUnits="userSpaceOnUse" width="480" height="480">
            <rect width="480" height="480" fill="#f4e8d6" />
            <image href="/images/textures/paper.webp" width="480" height="480" />
          </pattern>
          <radialGradient id="badge-sheen" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#d9c9ad" stopOpacity="0.25" />
          </radialGradient>
          <PearlDefs id="badge-pearl" />
        </defs>
        <path d={BADGE_PATH} fill="url(#badge-paper)" />
        <path d={BADGE_PATH} fill="url(#badge-sheen)" />
        {BADGE_PEARLS.map((p) => (
          <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="2.6" fill="url(#badge-pearl)" />
        ))}
      </svg>
      <span className="absolute inset-[26%] flex items-center justify-center text-center font-caps text-[clamp(0.8rem,2.6vw,1.05rem)] uppercase leading-snug tracking-[0.28em] text-umber [text-shadow:0_1px_0_rgb(255_255_255/0.85),0_-1px_0_rgb(75_58_46/0.18)]">
        {label}
      </span>
    </span>
  );
}

interface SprigProps {
  src: string;
  ratio: string;
  className: string;
  rotate?: number;
}

/** Leaves pressed into the door paper (pre-rendered relief, tone on tone). */
function Sprig({ src, ratio, className, rotate = 0 }: SprigProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute bg-contain bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${src})`, aspectRatio: ratio, rotate: `${rotate}deg` }}
    />
  );
}

function Door({ side, open }: { side: "left" | "right"; open: boolean }) {
  const left = side === "left";
  return (
    <motion.div
      className={`absolute inset-y-0 ${left ? "left-0" : "right-0"} w-[calc(50%+1px)] overflow-hidden will-change-transform`}
      style={paper(SAGE)}
      initial={false}
      animate={{ x: open ? (left ? "-104%" : "104%") : "0%" }}
      transition={{ duration: 1.35, ease: SLIDE }}
    >
      {left ? (
        <>
          <Sprig src="/images/opening/emboss-olive.webp" ratio="640 / 898" rotate={-6} className="-bottom-[10%] -left-[16%] w-[80%]" />
          <Sprig src="/images/opening/emboss-jasmine.webp" ratio="640 / 834" rotate={10} className="-top-[8%] left-[34%] w-[50%]" />
        </>
      ) : (
        <>
          <Sprig src="/images/opening/emboss-white-rose.webp" ratio="640 / 838" rotate={8} className="-bottom-[8%] -right-[14%] w-[76%]" />
          <Sprig src="/images/opening/emboss-olive.webp" ratio="640 / 898" rotate={14} className="-top-[16%] right-[18%] w-[52%]" />
        </>
      )}
      {/* Soft shade along the centre seam and outer edge */}
      <div className={`absolute inset-y-0 ${left ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"} w-16 from-[rgb(40_50_32/0.28)] to-transparent`} />
      <div className={`absolute inset-y-0 ${left ? "left-0 bg-linear-to-r" : "right-0 bg-linear-to-l"} w-24 from-[rgb(40_50_32/0.18)] to-transparent`} />
    </motion.div>
  );
}

function Curtain({ side, open }: { side: "left" | "right"; open: boolean }) {
  const left = side === "left";
  return (
    <>
      <motion.div
        className={`absolute inset-y-0 ${left ? "left-0" : "right-0"} w-[calc(50%+1px)] will-change-transform`}
        style={{
          backgroundImage: "url(/images/opening/curtain.webp)",
          backgroundSize: "auto 100%",
          backgroundRepeat: "repeat-x",
          transformOrigin: left ? "left center" : "right center",
        }}
        initial={false}
        animate={{ scaleX: open ? 0.17 : 1 }}
        transition={{ duration: 2.1, ease: DRAW }}
      >
        {/* Wider, deeper folds that fade in as the fabric bunches up, so it reads as gathered cloth */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(75 58 46 / 0.12), transparent 30%, transparent 70%, rgb(75 58 46 / 0.16)), url(/images/opening/curtain.webp)",
            backgroundSize: "100% 100%, 300vh 100%",
            backgroundRepeat: "no-repeat, repeat-x",
          }}
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeIn", delay: open ? 0.5 : 0 }}
        />
        <div className={`absolute inset-y-0 ${left ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"} w-20 from-[rgb(75_58_46/0.18)] to-transparent`} />
      </motion.div>
      {/* Pearl trim along the opening edge, moving with it */}
      <motion.div
        aria-hidden="true"
        className={`absolute inset-y-0 ${left ? "left-[calc(50%-11px)]" : "left-1/2"} w-[11px] will-change-transform`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 40% 35%, #fffdf8 0 18%, #f1e8d8 42%, #c7b89c 68%, transparent 72%)",
          backgroundSize: "11px 13px",
          backgroundRepeat: "repeat-y",
        }}
        initial={false}
        animate={{ x: open ? (left ? "-41.5vw" : "41.5vw") : "0vw", opacity: open ? 0.85 : 1 }}
        transition={{ duration: 2.1, ease: DRAW }}
      />
    </>
  );
}

/** Pearl rope holding each gathered curtain. */
function TieBack({ side, show }: { side: "left" | "right"; show: boolean }) {
  const left = side === "left";
  const pearls = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return { x: round(8 + 84 * t), y: round(10 + 26 * Math.sin(Math.PI * t)) };
  });
  return (
    <motion.svg
      viewBox="0 0 100 50"
      aria-hidden="true"
      className={`absolute top-[58%] w-[clamp(70px,11vw,150px)] ${left ? "left-[1vw]" : "right-[1vw]"}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : -10 }}
      transition={{ duration: 0.8, ease: EASE_SOFT, delay: show ? 1.6 : 0 }}
    >
      <defs>
        <PearlDefs id={`tie-pearl-${side}`} />
      </defs>
      {pearls.map((p) => (
        <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="4.2" fill={`url(#tie-pearl-${side})`} />
      ))}
    </motion.svg>
  );
}

export function CardOpening() {
  const { open, startMusic } = useIntro();
  const { opening } = wedding;
  const [phase, setPhase] = useState<Phase>("idle");
  const [ready, setReady] = useState(false);
  const timers = useRef<number[]>([]);
  const sealed = phase !== "done";
  const doorsOpen = phase !== "idle";
  const curtainOpen = phase === "curtain";

  // Load every texture before showing the badge, so the first tap never stutters.
  useEffect(() => {
    let alive = true;
    const load = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });
    const fallback = window.setTimeout(() => alive && setReady(true), 4000);
    void Promise.all(ASSETS.map(load)).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
      window.clearTimeout(fallback);
    };
  }, []);

  // Always start at the top, and keep the page still until the opening is gone.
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
    setPhase("doors");
    timers.current.push(
      window.setTimeout(() => setPhase("curtain"), CURTAIN_OPENS_AT),
      window.setTimeout(open, HERO_STARTS_AT),
      window.setTimeout(() => setPhase("done"), OPENING_REMOVED_AT),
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
        <motion.div key="opening" className="fixed inset-0 z-[90] overflow-hidden" exit={{ opacity: 0, transition: { duration: 0.8 } }}>
          {/* Curtain behind the doors */}
          <Curtain side="left" open={curtainOpen} />
          <Curtain side="right" open={curtainOpen} />
          <TieBack side="left" show={curtainOpen} />
          <TieBack side="right" show={curtainOpen} />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[clamp(90px,15vh,170px)] drop-shadow-[0_10px_10px_rgb(75_58_46/0.18)]"
            style={{ backgroundImage: "url(/images/opening/valance.webp)", backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }}
          />

          {/* Embossed doors */}
          <Door side="left" open={doorsOpen} />
          <Door side="right" open={doorsOpen} />

          {/* Badge */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              doorsOpen
                ? { opacity: 0, scale: 1.12, y: -18 }
                : ready
                  ? { opacity: 1, scale: [1, 1.03, 1], y: 0 }
                  : { opacity: 0, scale: 0.9 }
            }
            transition={
              doorsOpen
                ? { duration: 0.6, ease: EASE_SOFT }
                : { opacity: { duration: 0.8 }, scale: { duration: 3, repeat: Infinity, ease: "easeInOut" } }
            }
          >
            <Badge label={opening.tapLabel} />
          </motion.div>

          <button
            type="button"
            onClick={begin}
            disabled={phase !== "idle"}
            aria-label={opening.openLabel}
            className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-paper"
          />
          <motion.button
            type="button"
            onClick={skip}
            className="absolute right-4 top-4 z-30 rounded-full border border-paper/40 bg-[rgb(52_64_44/0.25)] px-4 py-1.5 font-caps text-[0.68rem] uppercase tracking-[0.25em] text-paper backdrop-blur-sm transition-colors hover:bg-[rgb(52_64_44/0.4)] md:right-6 md:top-6"
            animate={{ opacity: doorsOpen ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            {opening.skipLabel}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
