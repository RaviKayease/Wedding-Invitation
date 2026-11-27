import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapPinIcon } from "@/components/ui/Icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { mapsEmbedUrl, mapsSearchUrl } from "@/utils/links";
import { VenueImage } from "./VenueImage";

export function Venue() {
  const { venue, images } = wedding;

  return (
    <section id="venue" className="relative bg-ivory text-ink">
      {/* Full-width photo with the venue name over it */}
      <div className="relative h-[92svh] min-h-[560px] w-full bg-night">
        <VenueImage image={images.venue} />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/45 to-night/10" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-night/70 via-transparent to-transparent max-md:hidden" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-16 md:px-12 md:pb-24">
          <Reveal className="mx-auto max-w-7xl">
            <p className="font-caps text-xs uppercase tracking-[0.45em] text-gold md:text-sm">{venue.eyebrow}</p>
            <h2 className="text-gold-foil mt-4 font-display text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.95]">{venue.title}</h2>
            <p className="mt-5 flex items-start gap-3 font-serif text-xl text-ivory/85 md:text-2xl">
              <MapPinIcon className="mt-1.5 size-5 shrink-0 text-gold" />
              {venue.venue.address}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Details and map */}
      <div className="relative overflow-hidden px-6 py-20 md:px-12 md:py-28">
        <div aria-hidden="true" className="bg-jaali pointer-events-none absolute -inset-24 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <RevealGroup className="space-y-6">
              {venue.notes.map((note) => (
                <RevealItem key={note} className="flex items-start gap-4 border-b border-gold/30 pb-6 font-serif text-2xl text-ink md:text-3xl">
                  <span aria-hidden="true" className="mt-3 size-2 shrink-0 rotate-45 bg-gold" />
                  {note}
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal delay={0.3} className="mt-10">
              <ButtonLink href={mapsSearchUrl(venue.venue.mapQuery)} external>
                <MapPinIcon className="size-4" />
                {venue.directionsLabel}
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-gold/50 shadow-deep lg:aspect-[16/11]">
            <iframe
              src={mapsEmbedUrl(venue.venue.mapQuery)}
              title={venue.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[15%]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
