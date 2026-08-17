import { contact } from "@/lib/sabali-data";

export function Footer() {
  const links = [
    { label: "Instagram", href: contact.instagram },
    { label: "Spotify", href: contact.spotify },
    { label: "YouTube", href: contact.youtube },
    { label: "Facebook", href: contact.facebook },
  ];

  return (
    <footer className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="display text-[clamp(4rem,18vw,18rem)] leading-[0.78]">Sabali</p>

        <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-3">
          <div>
            <p className="eyebrow mb-5">Follow</p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-muted-foreground transition-colors duration-500 hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors duration-500 hover:text-foreground">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phonePrimary.replace(/\s/g, "")}`} className="transition-colors duration-500 hover:text-foreground">
                  {contact.phonePrimary}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phoneSecondary.replace(/\s/g, "")}`} className="transition-colors duration-500 hover:text-foreground">
                  {contact.phoneSecondary}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:text-right">
            <p className="eyebrow mb-5">Sabali — The Band</p>
            <p className="text-sm text-muted-foreground">
              Bollywood Fusion × Hip Hop · Pune, India
            </p>
            <p className="mt-6 text-xs text-muted-foreground">
              © {new Date().getFullYear()} Sabali — The Band. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
