import { Reveal } from "./primitives";
import { gallery } from "@/lib/sabali-data";

export function Gallery() {
  return (
    <section className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">05 — Gallery</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display text-[clamp(3.4rem,13vw,13rem)]">
            The most
            <span className="outline-type block">glamorous</span>
            band
          </h2>
        </Reveal>

        <div className="mt-24 grid auto-rows-[240px] grid-cols-2 gap-4 md:auto-rows-[300px] md:grid-cols-4 md:gap-6">
          {gallery.map((g, i) => (
            <Reveal
              key={i}
              delay={(i % 4) * 90}
              className={`overflow-hidden ${g.span}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="img-cinematic h-full w-full object-cover"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
