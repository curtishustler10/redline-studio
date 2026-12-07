import { FunnelNav } from "@/components/funnel/nav";
import { FunnelHero } from "@/components/funnel/hero";
import { FunnelServices } from "@/components/funnel/services";
import { FunnelDiagnostic } from "@/components/funnel/diagnostic";
import { FunnelBriques } from "@/components/funnel/briques";
import { FunnelSimulator } from "@/components/funnel/simulator";
import { FunnelCases } from "@/components/funnel/cases";
import { FunnelMethod } from "@/components/funnel/method";
import { FunnelOffers } from "@/components/funnel/offers";
import { FunnelFooter } from "@/components/funnel/footer";
import { StickyDiagnostic } from "@/components/funnel/sticky-diagnostic";
import { ScrollThread } from "@/components/motion/scroll-thread";

export default function Home() {
  return (
    <div className="min-h-screen">
      <FunnelNav />
      {/* isolate: the scroll thread sits at z -10, above the page background, under the content. */}
      <main className="relative isolate">
        <ScrollThread />
        {/* The three service families right after the promise, then proof and offers: visitors from a prospection email
            decide on these two; the diagnostic and simulator follow for the curious. */}
        <FunnelHero />
        <FunnelServices />
        <FunnelCases />
        <FunnelOffers />
        <FunnelDiagnostic />
        <FunnelBriques />
        <FunnelSimulator />
        <FunnelMethod />
      </main>
      <FunnelFooter />
      <StickyDiagnostic />
    </div>
  );
}
