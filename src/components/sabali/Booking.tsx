import { useState } from "react";
import { toast } from "sonner";
import { MagneticLink, Reveal } from "./primitives";
import { contact } from "@/lib/sabali-data";

export function Booking() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = String(data.get("message") ?? "").trim();
    const text = [
      "Booking enquiry — Sabali The Band",
      "",
      `Name: ${data.get("name")}`,
      `Event type: ${data.get("event")}`,
      `Date: ${data.get("date") || "—"}`,
      `City: ${data.get("city") || "—"}`,
      `Details: ${message || "—"}`,
    ].join("\n");
    window.open(
      `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
    toast("Opening WhatsApp with your enquiry.");
  };

  const field =
    "w-full border-b border-border bg-transparent py-4 text-lg placeholder:text-muted-foreground focus:border-foreground focus:outline-none transition-colors duration-500";

  return (
    <section id="book" className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <h2 className="display text-[clamp(3.2rem,12.5vw,13rem)]">
            Ready to create
            <span className="outline-type block">an unforgettable</span>
            event?
          </h2>
        </Reveal>

        <div className="mt-24 grid gap-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="display text-[clamp(4rem,9vw,10rem)] leading-[0.8]">
              Book
              <span className="block">Sabali</span>
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <MagneticLink
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="bg-foreground px-10 py-5 text-[0.6875rem] uppercase tracking-[0.32em] text-background hover:bg-foreground/85"
              >
                WhatsApp us
              </MagneticLink>
              <MagneticLink
                href={`tel:${contact.phonePrimary.replace(/\s/g, "")}`}
                className="border border-foreground/30 px-10 py-5 text-[0.6875rem] uppercase tracking-[0.32em] hover:bg-foreground hover:text-background"
              >
                {contact.phonePrimary}
              </MagneticLink>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={onSubmit} className="grid gap-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <input name="name" required placeholder="Name" className={field} />
                <input name="event" required placeholder="Event type" className={field} />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <input name="date" placeholder="Date" className={field} />
                <input name="city" placeholder="City" className={field} />
              </div>
              <textarea name="message" rows={3} placeholder="Tell us about the event" className={field} />
              <button
                type="submit"
                className="mt-4 w-full bg-foreground px-10 py-6 text-[0.6875rem] uppercase tracking-[0.32em] text-background transition-colors duration-500 hover:bg-foreground/85"
              >
                {sent ? "Enquiry ready" : "Send enquiry"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
