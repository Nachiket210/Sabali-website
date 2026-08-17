import { Reveal } from "./primitives";
import { contact, photos } from "@/lib/sabali-data";

const reels = [
  { src: photos.live6, label: "Vocals" },
  { src: photos.live4, label: "Crowd" },
  { src: photos.live5, label: "Confetti" },
  { src: photos.live3, label: "Drums" },
  { src: photos.live2, label: "Stage" },
  { src: photos.live7, label: "Guitar" },

];

export function Reels() {
  return (
    <section className="relative overflow-hidden border-y border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display text-[clamp(2.6rem,8vw,8rem)]">Instagram</h2>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="eyebrow transition-colors duration-500 hover:text-foreground"
            >
              @sabalitheband →
            </a>
          </div>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-14 flex snap-x gap-4 overflow-x-auto px-6 md:gap-6 md:px-10">
        {reels.map((r, i) => (
          <a
            key={i}
            href={contact.instagram}
            target="_blank"
            rel="noreferrer"
            className="group relative aspect-[9/16] w-[72vw] shrink-0 snap-start overflow-hidden sm:w-[42vw] lg:w-[22vw]"
          >
            <img
              src={r.src}
              alt={`Sabali reel — ${r.label}`}
              loading="lazy"
              className="img-cinematic h-full w-full object-cover"
            />
            <span className="eyebrow absolute bottom-5 left-5 text-foreground">{r.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
