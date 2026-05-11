import Benefits from "@/components/Benefits";
import Countdown from "@/components/Countdown";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Problem from "@/components/Problem";
import CtaSection from "@/components/CtaSection";
import Solution from "@/components/Solution";
import SvgSymbols from "@/components/SvgSymbols";

export default function Home() {
  return (
    <>
      <SvgSymbols />
      <Nav />
      <Hero />
      <Countdown />
      <Problem />
      <Solution />
      <HowItWorks />
      <Benefits />
      <CtaSection />
      <Footer />
    </>
  );
}
