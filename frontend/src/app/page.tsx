import { FloatingNav } from "@/components/layout/FloatingNav";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CardOpening } from "@/components/shared/CardOpening";
import { Closing } from "@/components/shared/Closing";
import { Events } from "@/components/shared/Events";
import { Hero } from "@/components/shared/Hero";
import { IntroProvider } from "@/components/shared/IntroProvider";
import { MusicToggle } from "@/components/shared/MusicToggle";
import { Countdown } from "@/components/shared/Countdown";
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
        <MusicToggle />
        <FloatingNav />
      </SmoothScroll>
    </IntroProvider>
  );
}
