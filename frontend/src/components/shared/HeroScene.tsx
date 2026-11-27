"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import type { DateParts } from "@/utils/date";
import { GoldDust } from "./GoldDust";
import { useIntro } from "./IntroProvider";

const content: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.5 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.2, ease: EASE_SOFT } },
};

/** Name written on from left to right, with letters settling from wide to normal spacing. */
const nameReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0, letterSpacing: "0.25em" },
  show: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    letterSpacing: "0.01em",
    transition: { duration: 1.8, ease: EASE_SOFT },
  },
};

const ruleGrow: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.4, ease: EASE_SOFT } },
};

export function HeroScene({ date }: { date: DateParts }) {
  const { opened } = useIntro();
  const { couple, hero, images, location } = wedding;
  const sectionRef = useRef<HTMLElement>(null);

  // Depth: the photo and the words drift with the cursor or the phone's tilt.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const photoX = useTransform(smoothX, (v) => v * -22);
  const photoY = useTransform(smoothY, (v) => v * -16);
  const textX = useTransform(smoothX, (v) => v * 10);
  const textY = useTransform(smoothY, (v) => v * 8);

  // Scrolling away: the photo sinks slowly and the words fade up.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const scrollPhotoY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const onMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onTilt = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      pointerX.set(Math.max(-1, Math.min(1, event.gamma / 25)));
      pointerY.set(Math.max(-1, Math.min(1, (event.beta - 45) / 25)));
    };
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });
    else window.addEventListener("deviceorientation", onTilt);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, [pointerX, pointerY]);

  const state = opened ? "show" : "hidden";

  return (
    <section ref={sectionRef} id="home" className="relative h-svh min-h-[600px] w-full overflow-hidden bg-night">
      {/* Photo: slow cinematic zoom when the gates open, then parallax */}
      <motion.div className="absolute -inset-[6%]" style={{ x: photoX, y: photoY }}>
        <motion.div className="absolute inset-0" style={{ y: scrollPhotoY }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.25 }}
            animate={{ scale: opened ? 1.04 : 1.25 }}
            transition={{ duration: 4.5, ease: EASE_SOFT }}
          >
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              preload
              sizes="100vw"
              className="object-cover object-[50%_55%]"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Emerald colour grade and vignette so the gold text glows */}
      <div className="absolute inset-0 bg-forest/25 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_48%,rgb(7_29_24/0.3),rgb(7_29_24/0.6)_70%,rgb(7_29_24/0.9))]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-night to-transparent" />

      <GoldDust className="absolute inset-0 size-full" />

      {/* Words */}
      <motion.div className="absolute inset-0" style={{ x: textX, y: textY }}>
        <motion.div
          className="flex h-full flex-col items-center justify-center px-6 text-center"
          style={{ y: scrollTextY, opacity: textOpacity }}
          initial="hidden"
          animate={state}
          variants={content}
        >
          <motion.div variants={rise} className="flex items-center gap-3 md:gap-4">
            <motion.span variants={ruleGrow} className="h-px w-6 origin-right bg-gold md:w-20" />
            <span className="whitespace-nowrap font-caps text-[0.6rem] uppercase tracking-[0.28em] text-gold-light md:text-sm md:tracking-[0.45em]">
              {hero.preface}
            </span>
            <motion.span variants={ruleGrow} className="h-px w-6 origin-left bg-gold md:w-20" />
          </motion.div>

          <h1 className="mt-6 flex flex-col items-center font-display text-[clamp(3.8rem,10vw,10.5rem)] font-normal leading-[0.95] md:flex-row md:gap-[0.22em]">
            <motion.span variants={nameReveal} className="text-gold-foil block pb-[0.08em]">
              {couple.partnerOne.firstName}
            </motion.span>
            <motion.span variants={rise} className="my-1 block font-display text-[0.45em] italic text-gold-light md:my-0">
              &amp;
            </motion.span>
            <motion.span variants={nameReveal} className="text-gold-foil block pb-[0.08em]">
              {couple.partnerTwo.firstName}
            </motion.span>
          </h1>

          <motion.p variants={rise} className="mt-6 font-serif text-xl italic text-ivory/85 md:text-3xl">
            {hero.request}
          </motion.p>

          <motion.div variants={rise} className="mt-8 flex flex-col items-center gap-3 md:flex-row md:gap-6">
            <span className="font-caps text-xs uppercase tracking-[0.35em] text-gold-light md:text-sm">{date.weekday}</span>
            <span aria-hidden="true" className="hidden size-1.5 rotate-45 bg-gold md:block" />
            <span className="font-display text-2xl text-ivory md:text-4xl">
              {date.day} {date.month} {date.year}
            </span>
            <span aria-hidden="true" className="hidden size-1.5 rotate-45 bg-gold md:block" />
            <span className="font-caps text-xs uppercase tracking-[0.35em] text-gold-light md:text-sm">{location}</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#invitation"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 font-caps text-[0.6rem] uppercase tracking-[0.4em] text-gold-light/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ delay: 2.8, duration: 1 }}
      >
        {hero.scrollLabel}
        <span className="relative block h-12 w-px overflow-hidden bg-gold/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-gold-light"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
