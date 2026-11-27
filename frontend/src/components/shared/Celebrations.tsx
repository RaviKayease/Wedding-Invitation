"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Botanical } from "@/components/ui/Botanical";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { CalendarIcon, ClockIcon, DownloadIcon, MapPinIcon, SparkleIcon } from "@/components/ui/Icons";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { EASE_SOFT } from "@/lib/motion";
import type { FloralName } from "@/types/wedding";
import { cx } from "@/utils/cx";

/** Everything an event shows, already formatted on the server. */
export interface CelebrationData {
  id: string;
  name: string;
  tagline: string;
  description: string;
  dressCode: string;
  wash: string;
  flower: FloralName;
  venueName: string;
  venueAddress: string;
  shortDate: string;
  dateLabel: string;
  timeLabel: string;
  googleCalendarUrl: string;
  icsUrl: string;
  directionsUrl: string;
}

export interface CelebrationLabels {
  openHint: string;
  close: string;
  dressCode: string;
  googleCalendar: string;
  ics: string;
  directions: string;
}

interface CelebrationsProps {
  items: CelebrationData[];
  labels: CelebrationLabels;
  heading: { eyebrow: string; title: string; subtitle: string };
}

/** Arched window with a watercolour wash and a swaying flower. */
function ArchWindow({ item, index, active, onToggle, hint }: { item: CelebrationData; index: number; active: boolean; onToggle: () => void; hint: string }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-expanded={active}
      aria-controls="celebration-details"
      className="group flex flex-col items-center text-center focus-visible:outline-none"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_SOFT, delay: index * 0.12 } },
      }}
      whileTap={{ scale: 0.97 }}
    >
      <span
        className={cx(
          "paper block w-full rounded-t-full p-2 shadow-paper transition-[box-shadow,transform] duration-500 [--paper:#f8f1e6] group-hover:-translate-y-1.5 group-hover:shadow-lift group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-cocoa md:p-2.5",
          active && "-translate-y-1.5 shadow-lift ring-1 ring-gold/60",
        )}
      >
        <motion.span
          className="relative block aspect-[3/4] overflow-hidden rounded-t-full"
          variants={{
            hidden: { clipPath: "inset(100% 0% 0% 0%)" },
            show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.5, ease: EASE_SOFT, delay: 0.15 + index * 0.12 } },
          }}
        >
          {/* Watercolour wash soaking into the paper */}
          <span
            className="absolute inset-0"
            style={{
              background: `radial-gradient(110% 80% at 50% 100%, ${item.wash}d9, ${item.wash}66 55%, transparent 85%), radial-gradient(70% 50% at 30% 20%, ${item.wash}40, transparent 70%)`,
            }}
          />
          <span className="paper absolute inset-0 opacity-90 mix-blend-multiply [--paper:transparent]" />
          <Botanical
            name={item.flower}
            rotate={index % 2 ? -6 : 6}
            flip={index % 2 === 1}
            pivot="50% 100%"
            duration={6 + index}
            delay={index}
            className="absolute inset-x-[12%] -bottom-[8%] transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width: 1024px) 18vw, 40vw"
          />
        </motion.span>
      </span>
      <span className="mt-5 font-display text-3xl font-medium text-cocoa md:text-4xl">{item.name}</span>
      <span className="mt-1 font-caps text-[0.7rem] uppercase tracking-[0.25em] text-umber">{item.shortDate}</span>
      <span className="mt-3 inline-flex items-center gap-1.5 font-caps text-[0.65rem] uppercase tracking-[0.25em] text-sage-deep underline decoration-sage/50 underline-offset-4 transition-colors group-hover:text-cocoa">
        {hint}
        <motion.span animate={{ rotate: active ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE_SOFT }} className="inline-block">
          +
        </motion.span>
      </span>
    </motion.button>
  );
}

function Details({ item, labels, onClose }: { item: CelebrationData; labels: CelebrationLabels; onClose: () => void }) {
  return (
    <div className="paper mt-14 grid gap-10 rounded-[2rem] p-8 shadow-lift [--paper:#f8f1e6] md:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
      <div>
        <p className="font-caps text-xs uppercase tracking-[0.3em] text-umber">{item.tagline}</p>
        <h3 className="mt-2 font-display text-5xl font-medium text-cocoa md:text-6xl">{item.name}</h3>
        <p className="mt-4 max-w-xl font-body text-xl italic leading-relaxed text-umber">{item.description}</p>
        <ul className="mt-8 grid gap-4 font-body text-lg text-cocoa sm:grid-cols-2">
          <li className="flex gap-3">
            <CalendarIcon className="mt-1 size-4 shrink-0 text-gold" />
            {item.dateLabel}
          </li>
          <li className="flex gap-3">
            <ClockIcon className="mt-1 size-4 shrink-0 text-gold" />
            {item.timeLabel}
          </li>
          <li className="flex gap-3">
            <MapPinIcon className="mt-1 size-4 shrink-0 text-gold" />
            <span>
              {item.venueName}
              <br />
              <span className="text-base text-umber">{item.venueAddress}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <SparkleIcon className="mt-1 size-4 shrink-0 text-gold" />
            <span>
              {labels.dressCode}: <span className="italic">{item.dressCode}</span>
            </span>
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-3 lg:items-stretch">
        <a href={item.googleCalendarUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary")}>
          <CalendarIcon className="size-4" />
          {labels.googleCalendar}
        </a>
        <a href={item.icsUrl} download={`${item.id}.ics`} className={buttonClasses("outline")}>
          <DownloadIcon className="size-4" />
          {labels.ics}
        </a>
        <a href={item.directionsUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline")}>
          <MapPinIcon className="size-4" />
          {labels.directions}
        </a>
        <button type="button" onClick={onClose} className="mt-2 font-caps text-[0.7rem] uppercase tracking-[0.25em] text-umber underline underline-offset-4 hover:text-cocoa active:scale-95">
          {labels.close}
        </button>
      </div>
    </div>
  );
}

export function Celebrations({ items, labels, heading }: CelebrationsProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const openItem = items.find((item) => item.id === openId) ?? null;

  function toggle(id: string) {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      window.setTimeout(() => {
        if (detailsRef.current) lenis?.scrollTo(detailsRef.current, { offset: -120, duration: 1.2 });
      }, 250);
    }
  }

  return (
    <>
      <SectionTitle eyebrow={heading.eyebrow} title={heading.title} subtitle={heading.subtitle} />
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-x-5 gap-y-14 md:gap-x-10 lg:grid-cols-4">
        {items.map((item, index) => (
          <ArchWindow
            key={item.id}
            item={item}
            index={index}
            active={openId === item.id}
            onToggle={() => toggle(item.id)}
            hint={labels.openHint}
          />
        ))}
      </div>
      <div ref={detailsRef} id="celebration-details" className="mx-auto max-w-6xl" aria-live="polite">
        <AnimatePresence mode="wait">
          {openItem ? (
            <motion.div
              key={openItem.id}
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              transition={{ duration: 0.6, ease: EASE_SOFT }}
            >
              <Details item={openItem} labels={labels} onClose={() => setOpenId(null)} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
