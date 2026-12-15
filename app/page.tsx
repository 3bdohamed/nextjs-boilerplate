import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Destinations } from "@/components/destinations";
import { BookingSection } from "@/components/booking-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Destinations />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
