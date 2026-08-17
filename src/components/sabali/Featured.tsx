import { Reveal, useParallax } from "./primitives";
import { photos, contact } from "@/lib/sabali-data";

export function Featured() {
  const { ref, offset } = useParallax<HTMLDivElement>(0.05);

  return (
    <section id="videos" className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-10">04 — Featured performance</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display text-[clamp(3.4rem,13vw,13rem)]">
            Watch
            <span className="outline-type block">the room</span>
            move
          </h2>
        </Reveal>
      </div>

      <Reveal delay={140}>
        <a
          href={contact.instagram}
          target="_blank"
          rel="noreferrer"
          ref={ref as never}
          className="group relative mt-20 block h-[70svh] overflow-hidden md:h-[92svh]"
        >
          <img
            src={photos.live2}
            alt="Sabali performing on a festival main stage with smoke and beams"
            loading="lazy"
            className="h-[118%] w-full object-cover grayscale transition-[filter,transform] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
            style={{ transform: `translateY(${offset}px)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-background/40" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-10">
            <span className="flex h-24 w-24 items-center justify-center rounded-full border border-foreground/50 transition-all duration-700 group-hover:scale-110 group-hover:bg-foreground group-hover:text-background md:h-32 md:w-32">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <p className="display text-center text-[clamp(2.6rem,8vw,8rem)]">Live at the festival</p>
            <p className="eyebrow">Watch on Instagram</p>
          </div>
        </a>
      </Reveal>
    </section>
  );
}
