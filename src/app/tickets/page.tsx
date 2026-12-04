import type { Metadata } from "next";
import EveningSection from "@/components/tickets/EveningSection";
import FactsBand from "@/components/tickets/FactsBand";
import FaqSection from "@/components/tickets/FaqSection";
import Hero from "@/components/tickets/Hero";
import MoreShows from "@/components/tickets/MoreShows";
import SiteFooter from "@/components/tickets/SiteFooter";
import StickyBuyButton from "@/components/tickets/StickyBuyButton";
import TeaserVideo, { TEASER_ID } from "@/components/tickets/TeaserVideo";
import TicketsSection from "@/components/tickets/TicketsSection";
import VenueSection from "@/components/tickets/VenueSection";
import { event } from "@/data/event";

// Hidden until the client confirms other shows; set to true to bring it back.
const SHOW_MORE_SHOWS = false;

export const metadata: Metadata = {
  title: "Tickets — DIPMALA at New York Fashion Week",
  description: `${event.subtitle}. ${event.dateLong}, ${event.showTime} at ${event.venue.name}, ${event.venue.city}. Book on Runway.`,
};

export default function TicketsPage() {
  return (
    <div className="w-full overflow-x-clip bg-page">
      <main>
        <Hero />
        <FactsBand />
        <TeaserVideo />
        <TicketsSection />
        <EveningSection />
        <VenueSection />
        <FaqSection />
        {SHOW_MORE_SHOWS && <MoreShows />}
      </main>
      <div className="h-[72px]" />
      <SiteFooter />
      <StickyBuyButton afterId={TEASER_ID} hideOnId="site-footer" />
    </div>
  );
}
