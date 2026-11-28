import type { CSSProperties } from "react";
import { Botanical } from "@/components/ui/Botanical";
import { DeckleEdge } from "@/components/ui/DeckleEdge";
import { CalendarIcon, ClockIcon, MapPinIcon } from "@/components/ui/Icons";
import { Drift, SlideIn } from "@/components/ui/ScrollMotion";
import type { FloralName } from "@/types/wedding";
import { cx } from "@/utils/cx";

/** Everything one ceremony shows, already formatted on the server. */
export interface CeremonyData {
  id: string;
  name: string;
  tagline: string;
  description: string;
  wash: string;
  flower: FloralName;
  venueName: string;
  venueAddress: string;
  shortDate: string;
  dateLabel: string;
  timeLabel: string;
}

const PAPER = "#f5ecdf";

/**
 * One ceremony, as its own full-width section: a big name on one side and a paper card of details on the other.
 * Sections alternate sides, each tinted with its ceremony's colour and decorated with its own flower.
 * The name slides in from its side and drifts slowly while the section scrolls; the card slides in from the other side.
 */
export function Ceremony({
  item,
  index,
}: {
  item: CeremonyData;
  index: number;
}) {
  const flip = index % 2 === 1;
  const tint = `color-mix(in srgb, ${item.wash} 42%, transparent)`;

  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="paper relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
      style={{ "--paper": PAPER } as CSSProperties}
    >
      <DeckleEdge color={PAPER} seed={index + 6} />
      {/* soft wash of the ceremony's colour behind the name */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(55% 75% at ${flip ? "78%" : "22%"} 45%, ${tint}, transparent 72%)`,
        }}
      />
      <Botanical
        name={item.flower}
        rotate={flip ? -16 : 16}
        flip={flip}
        pivot="50% 100%"
        duration={7 + index}
        delay={index * 0.7}
        parallax={70}
        className={cx(
          "absolute -bottom-16 w-[min(46vw,300px)] md:w-[min(26vw,340px)]",
          flip ? "left-[4vw]" : "right-[4vw]",
        )}
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <SlideIn
          from={flip ? "right" : "left"}
          className={cx(
            "text-center",
            flip ? "lg:order-2 lg:text-right" : "lg:text-left",
          )}
        >
          <Drift x={flip ? -60 : 60}>
            <p className="font-caps text-xs uppercase tracking-[0.35em] text-umber md:text-sm">
              {String(index + 1).padStart(2, "0")}
              <span aria-hidden="true" className="mx-3 text-gold">
                ·
              </span>
              {item.shortDate}
            </p>
            <h3
              id={`${item.id}-title`}
              className="mt-4 font-display text-[clamp(3.6rem,9vw,8rem)] font-medium italic leading-[0.9] text-cocoa"
            >
              {item.name}
            </h3>
            <p className="mt-4 font-body text-2xl italic text-umber md:text-3xl">
              {item.tagline}
            </p>
            <div
              aria-hidden="true"
              className={cx(
                "mt-7 flex items-center gap-3",
                flip
                  ? "justify-center lg:justify-end"
                  : "justify-center lg:justify-start",
              )}
            >
              <span className="h-px w-14 bg-linear-to-r from-transparent to-gold/60" />
              <span className="size-1.5 rotate-45 bg-gold/80" />
              <span className="h-px w-14 bg-linear-to-l from-transparent to-gold/60" />
            </div>
          </Drift>
        </SlideIn>

        <SlideIn from={flip ? "left" : "right"} delay={0.15}>
          <Drift
            y={50}
            className="paper relative rounded-[2rem] p-8 shadow-lift [--paper:#f8f1e6] md:p-10"
          >
            <ul className="space-y-5 font-body text-xl text-cocoa">
              <li className="flex items-start gap-4">
                <CalendarIcon className="mt-1 size-5 shrink-0 text-gold" />
                {item.dateLabel}
              </li>
              <li className="flex items-start gap-4">
                <ClockIcon className="mt-1 size-5 shrink-0 text-gold" />
                {item.timeLabel}
              </li>
              <li className="flex items-start gap-4">
                <MapPinIcon className="mt-1 size-5 shrink-0 text-gold" />
                <span>
                  {item.venueName}
                  <span className="mt-1 block text-base text-umber">
                    {item.venueAddress}
                  </span>
                </span>
              </li>
            </ul>
            <p className="mt-7 border-t border-gold/25 pt-6 font-body text-lg italic leading-relaxed text-umber">
              {item.description}
            </p>
          </Drift>
        </SlideIn>
      </div>
    </section>
  );
}
