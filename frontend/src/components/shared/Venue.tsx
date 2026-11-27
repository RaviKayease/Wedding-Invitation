import { Section } from "@/components/layout/Section";
import { ArchPhoto } from "@/components/ui/ArchPhoto";
import { Botanical } from "@/components/ui/Botanical";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapPinIcon } from "@/components/ui/Icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { mapsEmbedUrl, mapsSearchUrl } from "@/utils/links";

export function Venue() {
  const { venue, images } = wedding;

  return (
    <Section id="venue" tone="sand" edge seed={4} className="overflow-hidden">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative mx-auto w-full max-w-[540px]">
          <ArchPhoto image={images.venue} className="h-[62svh] w-full lg:h-[80svh]" sizes="(min-width: 1024px) 40vw, 90vw" />
          <Botanical name="rose" rotate={-18} pivot="50% 100%" duration={8} parallax={40} className="absolute -bottom-16 -left-16 w-48 md:w-64 lg:-left-24 lg:w-80" />
        </div>

        <div className="text-center lg:text-left">
          <Reveal>
            <p className="font-caps text-xs uppercase tracking-[0.32em] text-umber md:text-sm">{venue.eyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[1.02] text-cocoa">{venue.venue.name}</h2>
            <p className="mt-5 inline-flex items-start gap-2 font-body text-xl text-umber">
              <MapPinIcon className="mt-1.5 size-4 shrink-0 text-gold" />
              {venue.venue.address}
            </p>
          </Reveal>

          <RevealGroup className="mx-auto mt-10 max-w-md space-y-4 text-left lg:mx-0">
            {venue.notes.map((note) => (
              <RevealItem key={note} className="flex items-start gap-4 font-body text-xl text-cocoa">
                <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-sage" />
                {note}
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mt-10">
            <ButtonLink href={mapsSearchUrl(venue.venue.mapQuery)} external>
              <MapPinIcon className="size-4" />
              {venue.directionsLabel}
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.3} className="paper mx-auto mt-12 max-w-xl rounded-[1.75rem] p-2.5 shadow-lift [--paper:#f8f1e6] lg:mx-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem]">
              <iframe
                src={mapsEmbedUrl(venue.venue.mapQuery)}
                title={venue.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0 sepia-[0.3] saturate-[0.8]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
