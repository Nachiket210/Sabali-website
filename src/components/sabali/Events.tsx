import { Reveal } from "./primitives";
import { events } from "@/lib/sabali-data";

export function Events() {
  return (
    <section id="shows" className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">03 — Where we play</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display text-[clamp(3.4rem,13vw,13rem)]">
            Every
            <span className="outline-type block">kind of</span>
            room
          </h2>
        </Reveal>

        <div className="mt-24 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={(i % 3) * 100}>
              <article className="group relative h-full overflow-hidden bg-background">
                <div className="absolute inset-0 opacity-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100">
                  <img
                    src={e.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-full w-full scale-110 object-cover grayscale transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-background/55" />
                </div>

                <div className="relative flex h-full flex-col justify-between p-8 md:p-12">
                  <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  <div className="pt-24">
                    <h3 className="display text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.85]">
                      {e.title}
                    </h3>
                    <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                      {e.copy}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
