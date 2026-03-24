import Hero from "@/components/sections/Hero";
import ServicesPreview from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Portfolio from "@/components/sections/Portfolio";
import Contact from "@/components/sections/Contact";
import CalendlyModal from "@/components/CalendlyModal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <Portfolio />
      <Contact />
      <CalendlyModal />
    </>
  );
}