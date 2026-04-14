import { BookingSection } from "@/components/sections/BookingSection";
import { FilmHub } from "@/components/sections/FilmHub";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ImpactCounter } from "@/components/sections/ImpactCounter";
import { MinistryPillars } from "@/components/sections/MinistryPillars";
import { OutreachImpact } from "@/components/sections/OutreachImpact";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <MinistryPillars />
        <FilmHub />
        <OutreachImpact />

        <ImpactCounter />
        <BookingSection />
      </main>
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-[#D4AF37]">RESTODRAM INT&apos;L</span> — The
              Illuminator
            </div>
            <div>© {new Date().getFullYear()} All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
