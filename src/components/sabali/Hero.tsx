import { MagneticLink, useParallax } from "./primitives";
import { contact, photos } from "@/lib/sabali-data";

export function Hero() {
  const { ref, offset } = useParallax<HTMLDivElement>(0.08);

  return (
    <section
      id="home"
      className="grain relative min-h-[100svh] w-full overflow-hidden"
    >
      {/* =========================
          HERO BACKGROUND
      ========================== */}
      <div
        ref={ref}
        className="absolute inset-0 z-0 h-full w-full overflow-hidden"
      >
        {/* MOBILE IMAGE */}
        <img
          src={photos.bandmob}
          alt="Sabali — the five-piece band"
          className="
            absolute
            inset-0
            block
            h-full
            w-full
            object-cover
            object-center
            opacity-90
            md:hidden
          "
          style={{
            transform: `translateY(${offset}px)`,
          }}
        />

        {/* DESKTOP IMAGE */}
        <img
          src={photos.heroBand}
          alt="Sabali — the five-piece band in black, studio portrait"
          width={1920}
          height={1536}
          className="
            absolute
            inset-0
            hidden
            h-[115%]
            w-full
            object-cover
            object-center
            opacity-90
            md:block
          "
          style={{
            transform: `translateY(${offset}px)`,
          }}
        />

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/20 to-background" />
      </div>

      {/* =========================
          HERO CONTENT
      ========================== */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-[100svh]
          max-w-[1600px]
          flex-col
          justify-end
          px-6
          pb-16
          pt-40
          md:px-10
          md:pb-20
        "
      >
        <p className="eyebrow mb-10 animate-fade-in">
          Bollywood Fusion × Hip Hop · Pune, India · Since 2016
        </p>

        <h1 className="display text-[clamp(3.6rem,15.5vw,15rem)]">
          <span className="block animate-fade-in [animation-delay:120ms] [animation-fill-mode:backwards]">
            We don't
          </span>

          <span className="block animate-fade-in [animation-delay:240ms] [animation-fill-mode:backwards]">
            play music.
          </span>

          <span className="outline-type block animate-fade-in [animation-delay:360ms] [animation-fill-mode:backwards]">
            We create
          </span>

          <span className="block animate-fade-in [animation-delay:480ms] [animation-fill-mode:backwards]">
            moments.
          </span>
        </h1>

        <div
          className="
            mt-14
            flex
            flex-col
            gap-10
            border-t
            border-border
            pt-10
            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <div className="flex flex-wrap gap-4">
            <MagneticLink
              href="#book"
              className="
                bg-foreground
                px-10
                py-5
                text-[0.6875rem]
                uppercase
                tracking-[0.32em]
                text-background
                hover:bg-foreground/85
              "
            >
              Book Sabali
            </MagneticLink>

            <MagneticLink
              href="#videos"
              className="
                border
                border-foreground/30
                px-10
                py-5
                text-[0.6875rem]
                uppercase
                tracking-[0.32em]
                hover:bg-foreground
                hover:text-background
              "
            >
              Watch Live
            </MagneticLink>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            2,000+ live shows across concerts, college festivals, corporate
            events and weddings throughout India.
          </p>
        </div>
      </div>

      {/* =========================
          WHATSAPP
      ========================== */}
      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Sabali on WhatsApp"
        className="
          fixed
          bottom-6
          right-6
          z-50
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-foreground
          text-background
          shadow-lg
          transition-transform
          duration-500
          hover:scale-110
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.09c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.13.07-1.82-.11-.42-.11-.96-.31-1.65-.6-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36l.56.01c.18.01.42-.07.66.5.24.58.83 2.01.9 2.16.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.75 1.24 1.61 2 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.09 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      </a>
    </section>
  );
}