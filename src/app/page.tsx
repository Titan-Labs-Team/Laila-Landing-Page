import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Schedule } from "@/components/Schedule";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Location } from "@/components/Location";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Schedule />
        <Gallery />
        <Testimonials />
        <Location />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
