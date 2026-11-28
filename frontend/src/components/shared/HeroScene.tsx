"use client";

import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import { ArchPhoto } from "@/components/ui/ArchPhoto";
import { Botanical } from "@/components/ui/Botanical";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import type { DateParts } from "@/utils/date";
import { HeroCurtain } from "./HeroCurtain";
import { useIntro } from "./IntroProvider";

const content: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 3.8 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.3, ease: EASE_SOFT } },
};

const grow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 1.2, ease: EASE_SOFT } },
};

export function HeroScene({ date }: { date: DateParts }) {
  const { opened } = useIntro();
  const { couple, hero, images, location } = wedding;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const state = opened ? "show" : "hidden";

  return (
    <section ref={ref} id="home" className="paper relative min-h-svh overflow-hidden [--paper:#f5ecdf]">
      {/* Watercolour branches framing the page */}
      <Botanical name="rose" rotate={140} pivot="50% 100%" duration={8} parallax={40} className="absolute -left-36 -top-36 z-10 w-[min(58vw,400px)] md:-left-32 md:-top-40" />
      <Botanical name="jasmine" rotate={-160} pivot="50% 100%" duration={6.5} delay={1.5} parallax={60} className="absolute -top-16 right-[38%] z-10 w-40 max-lg:hidden" />
      <Botanical name="olive" rotate={-28} flip pivot="50% 100%" duration={9} delay={3} parallax={-50} className="absolute -bottom-24 -right-24 z-10 w-[min(55vw,420px)]" />

      <div className="relative mx-auto grid min-h-svh max-w-[1400px] items-center gap-12 px-[max(1.75rem,12.5vw)] pb-20 pt-[clamp(110px,17vh,180px)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-12">
        <motion.div style={{ y: textY }} className="relative z-20 text-center">
          <motion.div initial="hidden" animate={state} variants={content}>
            <motion.p variants={rise} className="font-caps text-xs uppercase tracking-[0.35em] text-umber md:text-sm">
              {hero.preface}
            </motion.p>
            <motion.h1 variants={rise} className="mt-6 font-display text-[clamp(3.2rem,6vw,7rem)] font-medium italic leading-[0.95] text-cocoa">
              {couple.partnerOne.firstName}
              <span className="mx-[0.18em] inline-block text-[0.6em] not-italic text-gold">&amp;</span>
              <span className="max-sm:block">{couple.partnerTwo.firstName}</span>
            </motion.h1>
            <motion.div variants={grow} className="mt-7 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-16 bg-linear-to-r from-transparent to-gold/60" />
              <span className="size-1.5 rotate-45 bg-gold/80" />
              <span className="h-px w-16 bg-linear-to-l from-transparent to-gold/60" />
            </motion.div>
            <motion.p variants={rise} className="mt-6 font-body text-xl italic text-umber md:text-2xl">
              {hero.invite}
            </motion.p>
            <motion.div variants={rise} className="mt-10 inline-flex flex-col items-center gap-2 border-y border-gold/35 px-6 py-5 xl:flex-row xl:gap-5">
              <span className="whitespace-nowrap font-caps text-xs uppercase tracking-[0.3em] text-umber md:text-sm">{date.weekday}</span>
              <span aria-hidden="true" className="hidden size-1 rounded-full bg-gold xl:block" />
              <span className="whitespace-nowrap font-display text-3xl font-medium text-cocoa md:text-4xl">
                {date.day} {date.month} {date.year}
              </span>
              <span aria-hidden="true" className="hidden size-1 rounded-full bg-gold xl:block" />
              <span className="whitespace-nowrap font-caps text-xs uppercase tracking-[0.3em] text-umber md:text-sm">{location}</span>
            </motion.div>
          </motion.div>
        </motion.div>

        <ArchPhoto
          image={images.hero}
          show={opened}
          delay={3.6}
          sizes="(min-width: 1024px) 38vw, 85vw"
          className="relative z-0 mx-auto h-[62svh] w-[min(84vw,440px)] lg:h-[78svh] lg:w-[min(36vw,540px)]"
        />
      </div>

      <motion.a
        href="#story"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 font-caps text-[0.65rem] uppercase tracking-[0.35em] text-umber max-lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ delay: 2.4, duration: 1 }}
      >
        {hero.scrollLabel}
        <span className="relative block h-10 w-px overflow-hidden bg-cocoa/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-cocoa/60"
            animate={{ y: [-12, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
      <HeroCurtain />
    </section>
  );
}
