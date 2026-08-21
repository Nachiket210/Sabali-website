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

const title =
  "Sabali The Band | Live Band for Weddings, Corporate & Events";

const description =
  "Sabali The Band is a Pune-based Bollywood fusion and Hip Hop live band performing across India for weddings, corporate events, college fests and concerts.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title,
      },
      {
        name: "description",
        content: description,
      },
      {
        name: "keywords",
        content:
          "Sabali The Band, Sabali Band, Pune Band, Live Band Pune, Wedding Band India, Corporate Band India, College Fest Band, Live Music Band, Bollywood Fusion Band, Hip Hop Band India",
      },
      {
        name: "author",
        content: "Sabali The Band",
      },
      {
        name: "robots",
        content: "index, follow",
      },

      // Open Graph — WhatsApp, Facebook, LinkedIn etc.
      {
        property: "og:title",
        content: title,
      },
      {
        property: "og:description",
        content: description,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "https://www.sabali.in/",
      },
      {
        property: "og:site_name",
        content: "Sabali The Band",
      },

      // Twitter / X
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: title,
      },
      {
        name: "twitter:description",
        content: description,
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://www.sabali.in/",
      },
      {
         rel: "icon",
         href: "/favicon.PNG",
         type: "image/x-icon",
},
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
