import { Reveal } from "./primitives";
import { milestones } from "@/lib/sabali-data";

export function Timeline() {
  return (
    <section className="relative overflow-hidden border-y border-border py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">06 — Awards &amp; milestones</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display text-[clamp(3.4rem,13vw,13rem)]">
            Ten years
            <span className="outline-type block">on stage</span>
          </h2>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-20 flex snap-x snap-mandatory gap-px overflow-x-auto bg-border">
        {milestones.map((m, i) => (
          <article
            key={m.title}
            className="min-w-[82vw] snap-start bg-background p-8 md:min-w-[38vw] md:p-14 lg:min-w-[26vw]"
          >
            <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
            <p className="display mt-10 text-[clamp(3.6rem,7vw,7rem)]">{m.year}</p>
            <h3 className="display mt-6 text-3xl md:text-4xl">{m.title}</h3>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">{m.copy}</p>
          </article>
        ))}
      </div>

      <p className="eyebrow mx-auto mt-10 max-w-[1600px] px-6 md:px-10">Scroll horizontally →</p>
    </section>
  );
}
