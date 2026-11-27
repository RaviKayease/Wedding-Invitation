"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { EASE_SOFT } from "@/lib/motion";
import { cx } from "@/utils/cx";
import { EventCard, type EventCardData, type EventCardLabels } from "./EventCard";

interface Heading {
  eyebrow: string;
  title: string;
  subtitle: string;
  scrollHint: string;
}

interface ShowcaseProps {
  cards: EventCardData[];
  labels: EventCardLabels;
  heading: Heading;
}

/** Large screens: the section pins and the cards glide sideways as you scroll down. */
function PinnedTrack({ cards, labels, heading }: ShowcaseProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => setDistance(Math.max(0, track.scrollWidth - window.innerWidth)));
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  return (
    <div ref={wrapRef} className="relative max-lg:hidden" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-10 px-[7vw]">
          <div className="w-[min(36vw,560px)] shrink-0 pr-8">
            <SectionTitle eyebrow={heading.eyebrow} title={heading.title} subtitle={heading.subtitle} align="left" />
            <p className="mt-10 flex items-center gap-4 font-caps text-xs uppercase tracking-[0.4em] text-gold-light">
              {heading.scrollHint}
              <motion.span animate={{ x: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
                →
              </motion.span>
            </p>
          </div>
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="h-[min(74vh,640px)] w-[min(28vw,430px)] shrink-0"
              initial={{ opacity: 0, y: 80, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE_SOFT, delay: index * 0.05 }}
            >
              <EventCard event={card} labels={labels} />
            </motion.div>
          ))}
        </motion.div>

        <div className="absolute inset-x-[7vw] bottom-10 h-px bg-gold/20">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-gold" />
        </div>
      </div>
    </div>
  );
}

/** Phones and tablets: swipe through the cards. */
function SwipeDeck({ cards, labels, heading }: ShowcaseProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const scroller = scrollerRef.current;
    const first = scroller?.firstElementChild as HTMLElement | null;
    if (!scroller || !first) return;
    const step = first.offsetWidth + 20;
    setActive(Math.min(cards.length - 1, Math.round(scroller.scrollLeft / step)));
  }

  function goTo(index: number) {
    const scroller = scrollerRef.current;
    const target = scroller?.children[index] as HTMLElement | undefined;
    target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <div className="py-24 lg:hidden">
      <div className="px-6">
        <SectionTitle eyebrow={heading.eyebrow} title={heading.title} subtitle={heading.subtitle} />
      </div>
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="scrollbar-none mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[9vw] pb-4 md:px-[20vw]"
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className="h-[min(72svh,600px)] min-h-[480px] w-[82vw] max-w-[440px] shrink-0 snap-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE_SOFT, delay: index * 0.08 }}
          >
            <EventCard event={card} labels={labels} />
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {cards.map((card, index) => (
          <button
            key={card.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={card.name}
            aria-current={active === index}
            className={cx(
              "h-1.5 rounded-full transition-all duration-500 active:scale-90",
              active === index ? "w-8 bg-gold" : "w-1.5 bg-gold/35",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function EventsShowcase(props: ShowcaseProps) {
  return (
    <section id="events" className="relative bg-night text-ivory">
      <div aria-hidden="true" className="bg-jaali pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_50%,rgb(27_84_69/0.55),transparent_70%)]"
      />
      <PinnedTrack {...props} />
      <SwipeDeck {...props} />
    </section>
  );
}
