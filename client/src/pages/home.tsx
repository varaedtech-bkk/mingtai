import { useState } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { MissionSection } from "@/components/mission-section";
import { ServicesSection } from "@/components/services-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import type { ServiceKey } from "@/components/types";
import "@/landing.css";

export default function Home() {
  const [enquiry, setEnquiry] = useState<{ service: ServiceKey }>();

  return (
    <div id="top" className="mingtai-home min-h-screen">
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ServicesSection onEnquire={(service) => setEnquiry({ service })} />
        <MissionSection />
        <TestimonialsSection />
        <ContactSection enquiry={enquiry} />
      </main>
      <Footer />
    </div>
  );
}
