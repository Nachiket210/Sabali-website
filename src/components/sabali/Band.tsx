import { Reveal } from "./primitives";
import { members } from "@/lib/sabali-data";

export function Band() {
  return (
    <section className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">07 — The line-up</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display text-[clamp(3.4rem,13vw,13rem)]">
            Meet
            <span className="outline-type block">the band</span>
          </h2>
        </Reveal>

        <div className="mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {members.map((m, i) => (
            <Reveal key={m.role} delay={i * 90} className={i % 2 === 1 ? "lg:mt-20" : ""}>
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={m.image}
                  alt={`Sabali — ${m.role}`}
                  loading="lazy"
                  className="img-cinematic h-full w-full object-cover"
                />
              </div>
              <h3 className="display mt-6 text-4xl">{m.role}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.line}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
