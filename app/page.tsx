import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Why from "@/components/Why";
import Team from "@/components/Team";
import CtaSection from "@/components/CtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Clients />
      <Services />
      <Work />
      <Why />
      <Team />
      <CtaSection />
    </>
  );
}
