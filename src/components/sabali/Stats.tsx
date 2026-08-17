import stageSmoke from "@/assets/stage-smoke.jpg";
import { Counter, Reveal, useParallax } from "./primitives";
import { stats } from "@/lib/sabali-data";

export function Stats() {
  const { ref, offset } = useParallax<HTMLDivElement>(0.06);

  return (
    <section className="grain relative overflow-hidden border-y border-border py-28 md:py-40">
      <div ref={ref} className="absolute inset-0 z-0">
        <img
          src={stageSmoke}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1920}
          height={1200}
          className="h-[120%] w-full object-cover opacity-35 blur-[4px]"
          style={{ transform: `translateY(${offset}px)` }}
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-16">By the numbers</p>
        </Reveal>

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 110}>
              <div className="border-t border-border pt-6">
                <p className="display text-[clamp(4rem,9vw,9.5rem)]">
                  <Counter to={s.value} suffix={s.suffix} display={s.display} />
                </p>
                <p className="display mt-4 text-2xl tracking-[0.06em]">{s.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
