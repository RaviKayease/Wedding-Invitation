import type { ComponentType, SVGProps } from "react";
import { Section } from "@/components/layout/Section";
import {
  CarIcon,
  MapPinIcon,
  PlaneIcon,
  ShuttleIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Drift, SlideIn } from "@/components/ui/ScrollMotion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import type { VenueNote } from "@/types/wedding";
import { formatTimeRange } from "@/utils/date";

const NOTE_ICONS: Record<
  VenueNote["icon"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  plane: PlaneIcon,
  car: CarIcon,
  shuttle: ShuttleIcon,
};

/** The main venue: name and address, how to get there, and the ceremonies held there. No map or links. */
export function Venue() {
  const { venue, events, site } = wedding;
  const day = new Intl.DateTimeFormat(site.locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: site.timeZone,
  });
  const hosted = events.items.filter(
    (item) => item.venue.mapQuery === venue.venue.mapQuery,
  );

  return (
    <Section id="venue" tone="sand" edge seed={4} className="overflow-hidden">
      <SectionTitle eyebrow={venue.eyebrow} title={venue.venue.name} />
      <Reveal className="mt-5 text-center">
        <p className="inline-flex items-start gap-2 font-body text-xl text-umber">
          <MapPinIcon className="mt-1.5 size-4 shrink-0 text-gold" />
          {venue.venue.address}
        </p>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-5xl items-start gap-14 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <p className="font-caps text-xs uppercase tracking-[0.32em] text-umber md:text-sm">
              {venue.gettingThereLabel}
            </p>
          </Reveal>
          <div className="mt-5 grid gap-4">
            {venue.notes.map((note, i) => {
              const Icon = NOTE_ICONS[note.icon];
              return (
                <SlideIn key={note.text} from="left" delay={i * 0.12}>
                  <div className="paper flex items-center gap-5 rounded-2xl px-5 py-4 shadow-paper [--paper:#f8f1e6]">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/12 text-gold">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-body text-lg leading-snug text-cocoa">
                      {note.text}
                    </span>
                  </div>
                </SlideIn>
              );
            })}
          </div>
        </div>

        {hosted.length > 0 ? (
          <div>
            <Reveal>
              <p className="font-caps text-xs uppercase tracking-[0.32em] text-umber md:text-sm">
                {venue.hostingLabel}
              </p>
            </Reveal>
            <div className="mt-5 divide-y divide-gold/25 border-y border-gold/25">
              {hosted.map((item, i) => (
                <SlideIn key={item.id} from="right" delay={i * 0.12}>
                  <Drift
                    x={-24}
                    className="flex items-baseline justify-between gap-4 py-5"
                  >
                    <span className="font-display text-4xl italic text-cocoa">
                      {item.name}
                    </span>
                    <span className="text-right font-body text-base text-umber">
                      {day.format(new Date(item.start))}
                      <span className="block text-sm">
                        {formatTimeRange(item.start, item.end, site)}
                      </span>
                    </span>
                  </Drift>
                </SlideIn>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
