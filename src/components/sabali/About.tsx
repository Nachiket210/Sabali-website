import { Reveal, useParallax } from "./primitives";
import { photos } from "@/lib/sabali-data";

export function About() {
  const { ref, offset } = useParallax<HTMLDivElement>(0.07);

  return (
    <section id="about" className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">01 — About</p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="display text-[clamp(3.4rem,13vw,13rem)]">
            Redefining
            <span className="outline-type block">India's live</span>
            music
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:col-start-1">
            <Reveal>
              <p className="display text-4xl leading-[0.9] md:text-6xl">
                A Pune-based Bollywood and Hip Hop fusion act since 2016.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-10 max-w-md text-base leading-relaxed text-muted-foreground">
                Blending the lyrical energy of hip hop with the timeless appeal of Bollywood, Sabali
                has crafted a signature sound that bridges generations and turns every performance
                into a high-energy, immersive experience.
              </p>
            </Reveal>
          </div>

<div
  ref={ref}
  className="lg:col-span-6 lg:col-start-7"
>
  <Reveal>
    <div className="relative h-[420px] w-full overflow-hidden md:h-[600px] lg:h-auto">
      <img
        src={photos.heroBand}
        alt="Sabali — The Band group portrait in black and white"
        loading="lazy"
        className="h-full w-full object-cover object-center"
        style={{
          transform: `translateY(${offset * 2}px)`,
        }}
      />
    </div>

    <p className="eyebrow mt-5">Sabali — The Band</p>
  </Reveal>
</div>
        </div>

        <div className="mt-28 grid gap-14 border-t border-border pt-14 md:grid-cols-3">
          {[
            {
              k: "Original music",
              v: "Released under Zee Music Company, contributed to the Marathi feature film I'm Sorry.",
            },
            {
              k: "Talaash — 2026",
              v: "A seven-track debut album showcasing the band's songwriting, versatility and fusion of hip hop with contemporary Indian sounds.",
            },
            {
              k: "Recognition",
              v: "Times of India Best Band Award, 2019 — celebrating musical excellence and electrifying stage presence.",
            },
          ].map((b, i) => (
            <Reveal key={b.k} delay={i * 120}>
              <h3 className="display text-3xl md:text-4xl">{b.k}</h3>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{b.v}</p>
            </Reveal>
          ))}
        </div>
      </div>

<div className="mt-20 overflow-hidden border-y border-border py-5 md:mt-28 md:py-6">
  <div className="marquee-track flex w-max whitespace-nowrap">
    {Array.from({ length: 2 }).map((_, r) => (
      <div key={r} className="flex items-center gap-8 pr-8 md:gap-14 md:pr-14">
        {[
          "Weddings",
          "Corporate",
          "Festivals",
          "Colleges",
          "Concerts",
          "Private Events",
        ].map((w) => (
          <span
            key={w}
            className="display text-4xl leading-none text-[#FFFEAF] sm:text-5xl md:text-7xl"
          >
            {w}
            <span
  aria-hidden="true"
  className="mx-4 inline-block text-foreground/25 md:mx-6"
>
  ✦
</span>
          </span>
        ))}
      </div>
    ))}
  </div>
</div>
    </section>
  );
}
