import { useEffect, useState } from "react";
import { contact } from "@/lib/sabali-data";

const links = [
  { label: "Home", href: "#home" },
  
  { label: "Shows", href: "#shows" },
  { label: "Videos", href: "#videos" },
  { label: "About", href: "#about" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? "bg-background/60 backdrop-blur-xl py-4" : "bg-transparent py-7"
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
        <a href="#home" className="display text-2xl tracking-[0.18em] md:text-3xl">
          Sabali
        </a>

        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="eyebrow text-foreground/70 transition-colors duration-500 hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#book"
            className="hidden border border-foreground/30 px-6 py-3 text-[0.6875rem] uppercase tracking-[0.32em] transition-colors duration-500 hover:bg-foreground hover:text-background md:inline-block"
          >
            Book
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
          >
            <span
              className={`h-px w-6 bg-foreground transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-foreground transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden bg-background/95 backdrop-blur-xl transition-[max-height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-8">
          {[...links, { label: "Book", href: "#book" }].map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="display block py-2 text-5xl text-foreground/80"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-6">
            <a href={`mailto:${contact.email}`} className="eyebrow">
              {contact.email}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
