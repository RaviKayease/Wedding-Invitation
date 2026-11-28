"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { DeckleEdge } from "@/components/ui/DeckleEdge";
import { Botanical } from "@/components/ui/Botanical";
import { Drift } from "@/components/ui/ScrollMotion";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import { dateParts } from "@/utils/date";

const PAPER = "#efe5d3";
const SEAL = "/images/closing/wax-seal.webp";

/** Short rules around a small gold diamond, as on the rest of the invitation. */
function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-14 bg-linear-to-r from-transparent to-gold/60" />
      <span className="size-1.5 rotate-45 bg-gold/80" />
      <span className="h-px w-14 bg-linear-to-l from-transparent to-gold/60" />
    </div>
  );
}

/** Satin ribbon curling in from the right; it draws itself in when the section appears. */
function Ribbon() {
  const path =
    "M392 10 C 250 110, 360 250, 230 330 S 90 500, 250 590 S 400 690, 300 720";
  const draw = {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 2.6, ease: EASE_SOFT, delay: 0.6 },
  };
  return (
    <svg
      viewBox="0 0 400 730"
      aria-hidden="true"
      className="absolute -right-6 top-[12%] w-[min(26vw,300px)] drop-shadow-[0_10px_12px_rgb(75_58_46/0.18)] max-md:hidden"
    >
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe0c6" />
          <stop offset="0.35" stopColor="#d8bf98" />
          <stop offset="0.6" stopColor="#f3e6cf" />
          <stop offset="1" stopColor="#cdb38a" />
        </linearGradient>
      </defs>
      <motion.path
        d={path}
        fill="none"
        stroke="url(#satin)"
        strokeWidth={34}
        strokeLinecap="round"
        {...draw}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="rgb(255 250 240 / 0.55)"
        strokeWidth={5}
        strokeLinecap="round"
        transform="translate(-7 -5)"
        {...draw}
      />
    </svg>
  );
}

/** A wax seal that drops softly into place. */
function Seal({
  className,
  rotate,
  delay,
}: {
  className: string;
  rotate: number;
  delay: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 1.25, y: -24, rotate: rotate - 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: EASE_SOFT, delay }}
    >
      <Image
        src={SEAL}
        alt=""
        width={320}
        height={320}
        className="h-auto w-full"
      />
    </motion.div>
  );
}

/**
 * Thank-you note laid on a cream table: a thick card in the middle, an envelope with a wax seal behind it,
 * a white rose and blossoms, loose seals and a satin ribbon, under drifting leaf shadows.
 */
export function Closing() {
  const { couple, closing, credits, weddingDate, site } = wedding;
  const date = dateParts(weddingDate, site);

  return (
    <section
      id="closing"
      aria-labelledby="closing-title"
      className="paper relative overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pb-28 md:pt-36"
      style={{ "--paper": PAPER } as CSSProperties}
    >
      <DeckleEdge color={PAPER} seed={5} />

      {/* leaf shadows drifting across the table */}
      <Drift
        x={120}
        y={50}
        className="pointer-events-none absolute -inset-[8%]"
      >
        <div
          aria-hidden="true"
          className="size-full bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url(/images/closing/leaf-shadows.webp)" }}
        />
      </Drift>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="relative mx-auto min-h-[560px] md:min-h-[620px]">
          {/* envelope tucked behind the card, sealed with wax */}
          <motion.div
            aria-hidden="true"
            className="absolute left-[2%] top-[6%] aspect-[4/3] w-[min(40vw,440px)] max-md:hidden"
            initial={{ opacity: 0, x: -60, rotate: -14 }}
            whileInView={{ opacity: 1, x: 0, rotate: -9 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.3, ease: EASE_SOFT }}
          >
            <div className="paper absolute inset-0 rounded-[3px] shadow-lift [--paper:#f3e9d8]" />
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              <path
                d="M0 0 L200 150 L400 0"
                fill="rgb(120 96 70 / 0.05)"
                stroke="rgb(120 96 70 / 0.22)"
                strokeWidth={1.2}
              />
              <path
                d="M0 300 L170 140 M400 300 L230 140"
                stroke="rgb(120 96 70 / 0.16)"
                strokeWidth={1}
              />
            </svg>
            <Seal
              className="left-[42%] top-[38%] w-[17%]"
              rotate={-6}
              delay={0.9}
            />
          </motion.div>

          {/* white rose and small blossoms at the lower left */}
          <Botanical
            name="jasmine"
            rotate={-28}
            pivot="50% 100%"
            duration={8}
            parallax={30}
            className="absolute -left-4 top-[-6%] z-10 w-[min(30vw,230px)]"
          />
          <Botanical
            name="rose"
            rotate={-12}
            pivot="50% 100%"
            duration={9}
            delay={1.5}
            parallax={40}
            className="absolute -bottom-10 left-[1%] z-20 w-[min(36vw,300px)]"
          />

          {/* two loose seals and a satin ribbon on the right */}
          <Seal
            className="right-[9%] top-[2%] z-10 w-[min(11vw,92px)]"
            rotate={8}
            delay={1.1}
          />
          <Seal
            className="right-[3%] top-[13%] z-10 w-[min(10vw,84px)] max-md:hidden"
            rotate={-14}
            delay={1.3}
          />
          <Ribbon />

          {/* the card */}
          <motion.div
            className="paper relative z-10 mx-auto mt-6 w-full max-w-[600px] rounded-[4px] px-8 py-14 text-center shadow-[0_2px_2px_rgb(75_58_46/0.06),0_40px_70px_-30px_rgb(75_58_46/0.5)] [--paper:#f8efe0] md:mt-10 md:px-14 md:py-16"
            initial={{ opacity: 0, y: 70, rotate: -2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.4, ease: EASE_SOFT, delay: 0.2 }}
          >
            <p className="font-caps text-xs uppercase tracking-[0.3em] text-umber md:text-sm">
              {closing.eyebrow}
            </p>
            <Divider className="mt-4" />
            <h2
              id="closing-title"
              className="mt-6 font-display text-[clamp(3.6rem,8vw,6rem)] font-medium italic leading-none text-cocoa"
            >
              {closing.title}
            </h2>
            <p className="mx-auto mt-6 max-w-[22em] font-body text-xl italic text-umber md:text-2xl">
              {closing.message}
            </p>
            <Divider className="mt-7" />
            <p className="mt-7 font-display text-4xl font-medium text-cocoa md:text-5xl">
              {couple.partnerOne.firstName}{" "}
              <span className="text-gold">&amp;</span>{" "}
              {couple.partnerTwo.firstName}
            </p>
            <p className="mt-4 font-caps text-sm uppercase tracking-[0.3em] text-umber">
              {date.day}
              <span aria-hidden="true" className="mx-2 text-gold">
                ·
              </span>
              {date.month}
              <span aria-hidden="true" className="mx-2 text-gold">
                ·
              </span>
              {date.year}
            </p>
            {/* small flourish */}
            <svg
              viewBox="0 0 120 16"
              aria-hidden="true"
              className="mx-auto mt-6 w-24 text-gold/80"
            >
              <path
                d="M2 8h38M80 8h38"
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <path
                d="M44 8c6-7 12-7 16 0c4 7 10 7 16 0c-6 6-12 6-16 0c-4-6-10-6-16 0Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
              />
            </svg>
          </motion.div>
        </div>

        {/* credits, as plain text */}
        <div className="relative z-10 mx-auto mt-16 max-w-xl text-center font-body text-sm leading-relaxed text-umber/80">
          <p className="font-caps text-[0.65rem] uppercase tracking-[0.3em]">
            {closing.creditsLabel}
          </p>
          <ul className="mt-2 space-y-1">
            {credits.map((credit) => (
              <li key={credit.url}>
                {credit.what}: <span className="italic">{credit.title}</span> by{" "}
                {credit.author}, {credit.license}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
