import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SponsorshipModule } from "@/components/SponsorshipModule";
import { CityZonesSection } from "@/components/CityZonesSection";
import { SponsorshipLedger } from "@/components/SponsorshipLedger";
import { TeamSection } from "@/components/TeamSection";
import { ProcessAndFaq } from "@/components/ProcessAndFaq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SponsorshipModule />
        <CityZonesSection />
        <SponsorshipLedger />
        <ProcessAndFaq />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
