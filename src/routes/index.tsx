import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/sabali/Nav";
import { Hero } from "@/components/sabali/Hero";
import { Stats } from "@/components/sabali/Stats";
import { About } from "@/components/sabali/About";
import { CallWidget } from "@/components/sabali/CallWidget";
import { Events } from "@/components/sabali/Events";
import { Featured } from "@/components/sabali/Featured";
import { Gallery } from "@/components/sabali/Gallery";
import { Timeline } from "@/components/sabali/Timeline";
import { Band } from "@/components/sabali/Band";
import { Testimonials } from "@/components/sabali/Testimonials";

import { Booking } from "@/components/sabali/Booking";
import { Footer } from "@/components/sabali/Footer";

const title = "Sabali — The Band | Bollywood Fusion × Hip Hop, India";
const description =
  "Sabali — The Band: Pune-based Bollywood fusion and Hip Hop act with 2,000+ live shows, Times of India Best Band 2019 and the 2026 debut album Talaash.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background">
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Events />
      <Featured />
      <Gallery />
      <Timeline />
      <Band />
      <Testimonials />

      <Booking />
      <Footer />
      <Toaster />
      <CallWidget />
    </main>
  );
}
