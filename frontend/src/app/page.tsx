import { FloatingNav } from "@/components/layout/FloatingNav";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Closing } from "@/components/shared/Closing";
import { Countdown } from "@/components/shared/Countdown";
import { Events } from "@/components/shared/Events";
import { Gate } from "@/components/shared/Gate";
import { Hero } from "@/components/shared/Hero";
import { IntroProvider } from "@/components/shared/IntroProvider";
import { Invitation } from "@/components/shared/Invitation";
import { MusicToggle } from "@/components/shared/MusicToggle";
import { TapSparkles } from "@/components/shared/TapSparkles";
import { Venue } from "@/components/shared/Venue";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

export default function Home() {
  const { weddingDate, site } = wedding;

  return (
    <IntroProvider>
      <SmoothScroll>
        <Gate />
        <ScrollProgress />
        <main className="overflow-x-clip">
          <Hero />
          <Invitation />
          <Countdown dateLabel={formatLongDate(weddingDate, site)} />
          <Events />
          <Venue />
          <Closing />
        </main>
        <MusicToggle />
        <FloatingNav />
        <TapSparkles />
      </SmoothScroll>
    </IntroProvider>
  );
}
