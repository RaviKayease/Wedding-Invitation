import Image from "next/image";
import type { CSSProperties } from "react";
import { Section } from "@/components/layout/Section";
import { Botanical } from "@/components/ui/Botanical";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

// Fixed values (not random) so server and browser render the same HTML.
const PETALS = [
  { left: 8, size: 12, duration: 17, delay: 0, drift: 60, spin: 240 },
  { left: 22, size: 9, duration: 20, delay: 6, drift: -40, spin: -200 },
  { left: 41, size: 11, duration: 18, delay: 11, drift: 50, spin: 280 },
  { left: 58, size: 8, duration: 22, delay: 3, drift: -60, spin: -260 },
  { left: 73, size: 12, duration: 19, delay: 9, drift: 40, spin: 220 },
  { left: 90, size: 10, duration: 21, delay: 14, drift: -30, spin: 300 },
];

export function Closing() {
  const { couple, closing, credits, images } = wedding;

  return (
    <Section
      id="closing"
      tone="paper"
      edge
      seed={5}
      className="overflow-hidden pb-36 md:pb-40"
      innerClassName="max-w-none"
    >
      {/* Photo fading softly into the paper */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <Image
          src={images.hero.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[60%_50%] opacity-60 sepia-[0.3] saturate-[0.8] mask-t-from-80% mask-b-from-75% mask-l-from-40% max-lg:opacity-25"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {PETALS.map((p) => (
          <span
            key={p.left}
            className="petal"
            style={
              {
                left: `${p.left}%`,
                "--size": `${p.size}px`,
                "--duration": `${p.duration}s`,
                "--delay": `${p.delay}s`,
                "--drift": `${p.drift}px`,
                "--spin": `${p.spin}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <Botanical
        name="olive"
        rotate={205}
        pivot="50% 100%"
        duration={9}
        parallax={40}
        className="absolute -right-8 -top-10 z-10 w-40 md:w-56"
      />

      <div className="relative mx-auto max-w-[1400px] py-10 md:py-20">
        <Reveal className="max-w-2xl text-center lg:text-left">
          <p className="font-caps text-xs uppercase tracking-[0.35em] text-umber md:text-sm">
            {couple.hashtag}
          </p>
          <h2 className="mt-4 font-display text-[clamp(4rem,10vw,8.5rem)] font-medium italic leading-none text-cocoa">
            {closing.title}
          </h2>
          <p className="mt-6 font-body text-2xl italic text-umber md:text-3xl">
            {closing.message}
          </p>
          <p className="mt-8 font-display text-4xl font-medium italic text-cocoa md:text-5xl">
            {couple.partnerOne.firstName}{" "}
            <span className="text-gold not-italic">&amp;</span>{" "}
            {couple.partnerTwo.firstName}
          </p>
          <p className="mt-3 font-caps text-xs uppercase tracking-[0.3em] text-umber">
            {closing.signOff}
          </p>
        </Reveal>

        <div className="mt-24 max-w-2xl font-body text-sm leading-relaxed text-umber/80 max-lg:mx-auto max-lg:text-center">
          <p className="font-caps text-[0.65rem] uppercase tracking-[0.3em]">
            {closing.creditsLabel}
          </p>
          <ul className="mt-2 space-y-1">
            {credits.map((credit) => (
              <li key={credit.url}>
                {credit.what}: <span className="italic">{credit.title}</span> by{" "}
                {credit.author}, {credit.license}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
