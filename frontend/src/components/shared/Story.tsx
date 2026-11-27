import { Section } from "@/components/layout/Section";
import { Botanical } from "@/components/ui/Botanical";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";

export function Story() {
  const { story } = wedding;

  return (
    <Section id="story" tone="sand" edge seed={2} className="overflow-hidden">
      <Botanical name="jasmine" rotate={-20} pivot="50% 100%" duration={7} parallax={50} className="absolute -left-10 top-10 w-44 md:-left-4 md:w-56 lg:w-64" />
      <Botanical name="olive" rotate={200} flip pivot="50% 100%" duration={8.5} delay={2} parallax={-40} className="absolute -right-12 -top-10 w-44 md:w-60 max-sm:hidden" />

      <SectionTitle eyebrow={story.eyebrow} title={story.title} subtitle={story.subtitle} />

      <RevealGroup className="relative mx-auto mt-20 grid max-w-6xl gap-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10" stagger={0.18}>
        {story.moments.map((moment) => (
          <RevealItem key={moment.year} className="text-center">
            <p className="font-display text-6xl font-medium italic text-gold/90 md:text-7xl">{moment.year}</p>
            <p className="mt-4 font-caps text-sm uppercase tracking-[0.25em] text-cocoa">{moment.title}</p>
            <p className="mx-auto mt-3 max-w-xs font-body text-lg leading-relaxed text-umber">{moment.text}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
