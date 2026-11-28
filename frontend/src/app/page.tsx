import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CardOpening } from "@/components/shared/CardOpening";
import { Closing } from "@/components/shared/Closing";
import { Countdown } from "@/components/shared/Countdown";
import { Events } from "@/components/shared/Events";
import { Hero } from "@/components/shared/Hero";
import { HeroCurtain } from "@/components/shared/HeroCurtain";
import { IntroProvider } from "@/components/shared/IntroProvider";
import { MusicToggle } from "@/components/shared/MusicToggle";
import { Venue } from "@/components/shared/Venue";

export default function Home() {
  return (
    <IntroProvider>
      <SmoothScroll>
        <CardOpening />
        <ScrollProgress />
        <main className="overflow-x-clip">
          <Hero />
          <Countdown />
          <Events />
          <Venue />
          <Closing />
        </main>
        {/* The curtains stay on screen for the whole invitation */}
        <HeroCurtain />
        <MusicToggle />
      </SmoothScroll>
    </IntroProvider>
  );
}
