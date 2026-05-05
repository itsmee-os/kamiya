import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { MenuPreview } from "@/components/MenuPreview";
import { Experience } from "@/components/Experience";
import { ReservationCTA } from "@/components/ReservationCTA";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <MenuPreview />
        <Experience />
        <ReservationCTA />
        <Location />
      </main>
      <Footer />
    </>
  );
}
