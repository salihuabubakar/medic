import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import HiringGap from "@/components/sections/HiringGap";
import PlatformShowcase from "@/components/sections/PlatformShowcase";
import FlexibleWork from "@/components/sections/FlexibleWork";
import HowItWorks from "@/components/sections/HowItWorks";
import FindAndHire from "@/components/sections/FindAndHire";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HiringGap />
      <PlatformShowcase />
      <FlexibleWork />
      <HowItWorks />
      <FindAndHire />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
