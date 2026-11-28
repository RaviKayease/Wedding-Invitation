import type { ComponentType, SVGProps } from "react";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  CarIcon,
  MapPinIcon,
  PlaneIcon,
  ShuttleIcon,
} from "@/components/ui/Icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import type { VenueNote } from "@/types/wedding";
import { formatTimeRange } from "@/utils/date";
import { mapsEmbedUrl, mapsSearchUrl } from "@/utils/links";

const NOTE_ICONS: Record<
  VenueNote["icon"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  plane: PlaneIcon,
  car: CarIcon,
  shuttle: ShuttleIcon,
};

/** The main venue: a large framed map with directions, travel tips, and the ceremonies held there. */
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

      <div className="mx-auto mt-16 grid max-w-6xl items-start gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        {/* Framed map, with the way there right underneath */}
        <Reveal className="paper rounded-[2rem] p-3 shadow-lift [--paper:#f8f1e6]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] lg:aspect-[16/11]">
            <iframe
              src={mapsEmbedUrl(venue.venue.mapQuery)}
              title={venue.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0 sepia-[0.3] saturate-[0.8]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 pb-3 pt-5">
            <p className="font-display text-2xl italic text-cocoa">
              {venue.venue.name}
            </p>
            <ButtonLink href={mapsSearchUrl(venue.venue.mapQuery)} external>
              <MapPinIcon className="size-4" />
              {venue.directionsLabel}
            </ButtonLink>
          </div>
        </Reveal>

        <div className="space-y-12">
          <div>
            <Reveal>
              <p className="font-caps text-xs uppercase tracking-[0.32em] text-umber md:text-sm">
                {venue.gettingThereLabel}
              </p>
            </Reveal>
            <RevealGroup className="mt-5 grid gap-4">
              {venue.notes.map((note) => {
                const Icon = NOTE_ICONS[note.icon];
                return (
                  <RevealItem
                    key={note.text}
                    className="paper flex items-center gap-5 rounded-2xl px-5 py-4 shadow-paper [--paper:#f8f1e6]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/12 text-gold">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-body text-lg leading-snug text-cocoa">
                      {note.text}
                    </span>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>

          {hosted.length > 0 ? (
            <div>
              <Reveal>
                <p className="font-caps text-xs uppercase tracking-[0.32em] text-umber md:text-sm">
                  {venue.hostingLabel}
                </p>
              </Reveal>
              <RevealGroup className="mt-5 divide-y divide-gold/25 border-y border-gold/25">
                {hosted.map((item) => (
                  <RevealItem key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                    >
                      <span className="font-display text-3xl italic text-cocoa transition-colors group-hover:text-gold">
                        {item.name}
                      </span>
                      <span className="text-right font-body text-base text-umber">
                        {day.format(new Date(item.start))}
                        <span className="block text-sm">
                          {formatTimeRange(item.start, item.end, site)}
                        </span>
                      </span>
                    </a>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
