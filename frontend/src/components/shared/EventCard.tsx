"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useState, type PointerEvent } from "react";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { CalendarIcon, ClockIcon, DownloadIcon, MapPinIcon, SparkleIcon } from "@/components/ui/Icons";
import { EASE_SOFT } from "@/lib/motion";
import { Rosette } from "./Rosette";

/** Everything a card shows, already formatted on the server. */
export interface EventCardData {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  dressCode: string;
  accent: string;
  venueName: string;
  venueAddress: string;
  dateLabel: string;
  timeLabel: string;
  googleCalendarUrl: string;
  icsUrl: string;
  directionsUrl: string;
}

export interface EventCardLabels {
  tapHint: string;
  back: string;
  dressCode: string;
  googleCalendar: string;
  ics: string;
  directions: string;
}

/** Card that tilts toward the cursor, and flips over on tap to show details and actions. */
export function EventCard({ event, labels }: { event: EventCardData; labels: EventCardLabels }) {
  const [flipped, setFlipped] = useState(false);
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 246 220 / 0.18), transparent 55%)`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - y) * 10);
    rotateY.set((x - 0.5) * 12);
    glareX.set(x * 100);
    glareY.set(y * 100);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className="size-full"
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        className="relative size-full transform-3d"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.9, ease: EASE_SOFT }}
      >
        {/* Front */}
        <button
          type="button"
          onClick={() => setFlipped(true)}
          inert={flipped}
          aria-label={`${event.name}. ${labels.tapHint}`}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-gold/30 p-8 text-left shadow-deep backface-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:p-10"
          style={{ background: `radial-gradient(120% 70% at 85% 0%, ${event.accent}66, transparent 60%), linear-gradient(180deg, #0d332b, #071d18)` }}
        >
          <div aria-hidden="true" className="bg-jaali pointer-events-none absolute inset-0 opacity-[0.07]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-gold/25" />
          <Rosette drawn className="animate-slow-spin pointer-events-none absolute -bottom-20 -right-20 size-72 text-gold/15" />
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glare }} />

          <span className="relative font-display text-7xl italic leading-none text-transparent [-webkit-text-stroke:1px_rgb(201_164_92/0.75)] md:text-8xl">
            {event.number}
          </span>

          <span className="relative">
            <span className="block font-caps text-[0.7rem] uppercase tracking-[0.4em]" style={{ color: event.accent }}>
              {event.tagline}
            </span>
            <span className="mt-3 block font-display text-5xl leading-tight text-ivory md:text-6xl">{event.name}</span>
            <span className="mt-4 block font-serif text-xl text-ivory/80">{event.dateLabel}</span>
            <span className="block font-serif text-lg text-ivory/60">{event.timeLabel}</span>
            <span className="mt-8 flex items-center gap-3 font-caps text-[0.65rem] uppercase tracking-[0.35em] text-gold-light">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative size-2.5 rounded-full bg-gold" />
              </span>
              {labels.tapHint}
            </span>
          </span>
        </button>

        {/* Back */}
        <div
          inert={!flipped}
          className="absolute inset-0 flex rotate-y-180 flex-col overflow-hidden rounded-[1.75rem] border border-gold/40 bg-ivory p-7 text-ink shadow-deep backface-hidden md:p-9"
        >
          <div aria-hidden="true" className="bg-jaali pointer-events-none absolute inset-0 opacity-[0.06]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="font-caps text-[0.65rem] uppercase tracking-[0.35em] text-gold-dark">{event.tagline}</p>
              <h3 className="mt-1 font-display text-4xl text-forest">{event.name}</h3>
            </div>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="rounded-full border border-gold/60 px-3 py-1.5 font-caps text-[0.6rem] uppercase tracking-[0.25em] text-forest transition-colors hover:bg-gold/15 active:scale-95"
            >
              ← {labels.back}
            </button>
          </div>

          <ul className="relative mt-6 space-y-3 font-serif text-lg">
            <li className="flex gap-3">
              <CalendarIcon className="mt-1 size-4 shrink-0 text-gold-dark" />
              {event.dateLabel}
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-1 size-4 shrink-0 text-gold-dark" />
              {event.timeLabel}
            </li>
            <li className="flex gap-3">
              <MapPinIcon className="mt-1 size-4 shrink-0 text-gold-dark" />
              <span>
                <span className="font-semibold text-forest">{event.venueName}</span>
                <br />
                <span className="text-base text-ink/70">{event.venueAddress}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <SparkleIcon className="mt-1 size-4 shrink-0 text-gold-dark" />
              <span>
                {labels.dressCode}: <span className="italic text-forest">{event.dressCode}</span>
              </span>
            </li>
          </ul>

          <p className="relative mt-5 font-serif text-lg italic leading-relaxed text-ink/75">{event.description}</p>

          <div className="relative mt-auto grid gap-2 pt-6">
            <a href={event.googleCalendarUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "py-2.5")}>
              <CalendarIcon className="size-3.5" />
              {labels.googleCalendar}
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a href={event.icsUrl} download={`${event.id}.ics`} className={buttonClasses("outline", "whitespace-nowrap px-2 py-2.5 text-[0.6rem] tracking-[0.1em]")}>
                <DownloadIcon className="size-3.5" />
                {labels.ics}
              </a>
              <a href={event.directionsUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "whitespace-nowrap px-2 py-2.5 text-[0.6rem] tracking-[0.1em]")}>
                <MapPinIcon className="size-3.5" />
                {labels.directions}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
