import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { SignatureDishes } from "@/components/SignatureDishes";
import { ChefRecommendation } from "@/components/ChefRecommendation";
import { Experience } from "@/components/Experience";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Reservation } from "@/components/Reservation";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Story />
        <SignatureDishes />
        <ChefRecommendation />
        <Experience />
        <Gallery />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
