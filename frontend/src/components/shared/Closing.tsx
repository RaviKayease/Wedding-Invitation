import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { GoldDust } from "./GoldDust";
import { Rosette } from "./Rosette";

export function Closing() {
  const { couple, closing, credits } = wedding;

  return (
    <footer id="closing" className="relative overflow-hidden bg-night px-6 pb-36 pt-28 text-center text-ivory md:pt-44">
      <div aria-hidden="true" className="bg-jaali pointer-events-none absolute inset-0 opacity-[0.05]" />
      <Rosette
        drawn
        className="animate-slow-spin pointer-events-none absolute left-1/2 top-[42%] size-[min(130vw,960px)] -translate-x-1/2 -translate-y-1/2 text-gold/10"
      />
      <GoldDust className="absolute inset-0 size-full" density={0.6} />

      <Reveal className="relative">
        <p className="font-caps text-xs uppercase tracking-[0.45em] text-gold md:text-sm">{couple.hashtag}</p>
        <p className="text-gold-foil mx-auto mt-6 font-display text-[clamp(3.5rem,10vw,9.5rem)] italic leading-[1.02]">
          {couple.partnerOne.firstName} &amp; {couple.partnerTwo.firstName}
        </p>
        <p className="mt-8 font-serif text-2xl italic text-ivory/85 md:text-4xl">{closing.message}</p>
        <p className="mt-6 font-caps text-xs uppercase tracking-[0.35em] text-gold-light/80">{closing.signOff}</p>
      </Reveal>

      <div className="relative mx-auto mt-24 max-w-3xl font-serif text-sm leading-relaxed text-ivory/45">
        <p className="font-caps text-[0.6rem] uppercase tracking-[0.3em]">{closing.creditsLabel}</p>
        <ul className="mt-2 space-y-1">
          {credits.map((credit) => (
            <li key={credit.url}>
              {credit.what}:{" "}
              <a href={credit.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/40 underline-offset-2 hover:text-gold-light">
                {credit.title}
              </a>{" "}
              by {credit.author}, {credit.license}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
