import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStats } from "@/components/TrustStats";
import { AboutDuane } from "@/components/AboutDuane";
import { Services } from "@/components/Services";
import { ReadinessTool } from "@/components/ReadinessTool";
import { IndustryAndTestimonials } from "@/components/IndustryAndTestimonials";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <AboutDuane />
        <Services />
        <ReadinessTool />
        <IndustryAndTestimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
