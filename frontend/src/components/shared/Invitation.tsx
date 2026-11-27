import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import { Rosette } from "./Rosette";
import { ScrollRevealText } from "./ScrollRevealText";

export function Invitation() {
  const { invitation, couple } = wedding;

  return (
    <Section id="invitation" tone="forest" className="py-28 md:py-44">
      {/* Lattice borders fading in from the top and bottom edges */}
      <div aria-hidden="true" className="bg-jaali pointer-events-none absolute -inset-x-12 -top-24 h-40 opacity-25 mask-b-from-0% md:-top-32" />
      <div aria-hidden="true" className="bg-jaali pointer-events-none absolute -inset-x-12 -bottom-24 h-40 opacity-25 mask-t-from-0% md:-bottom-32" />
      <Rosette drawn className="animate-slow-spin pointer-events-none absolute -right-40 top-1/2 size-[520px] -translate-y-1/2 text-gold/10 max-md:hidden" />
      <Rosette drawn className="animate-slow-spin pointer-events-none absolute -left-40 top-1/2 size-[520px] -translate-y-1/2 text-gold/10 max-md:hidden" />

      <div className="relative mx-auto max-w-5xl text-center">
        <SectionTitle eyebrow={invitation.eyebrow} title={`${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`} />
        <ScrollRevealText
          text={invitation.message}
          className="mt-12 font-serif text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[1.4] text-ivory"
        />
        <Reveal className="mt-12">
          <p className="font-serif text-xl italic text-gold-light md:text-2xl">{invitation.closing}</p>
        </Reveal>
      </div>
    </Section>
  );
}
