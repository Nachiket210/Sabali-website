import { Reveal } from "./primitives";
import { testimonials } from "@/lib/sabali-data";

export function Testimonials() {
  return (
    <section className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">08 — What the room says</p>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.who} delay={(i % 2) * 120}>
              <figure className="flex h-full flex-col justify-between border-t border-border pt-8">
                <blockquote className="display text-[clamp(1.9rem,3.4vw,3.4rem)] leading-[0.95]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="eyebrow mt-10">{t.who}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
