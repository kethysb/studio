import { DnaSection } from "@/components/sections/dna-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <DnaSection />
      <PortfolioSection />
    </>
  );
}
