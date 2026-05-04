const hours = [
  { day: "Luni – Joi", value: "12:00 – 23:00" },
  { day: "Vineri – Sâmbătă", value: "12:00 – 01:00" },
  { day: "Duminică", value: "11:00 – 22:00" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bordeaux py-24 text-cream md:py-32"
    >
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="section-eyebrow text-gold">Contact</span>
          <h2 className="section-title mt-4 text-cream">
            Vă așteptăm cu drag, <br />
            <span className="font-script text-gold">la oricare oră</span>
          </h2>

          <div className="mt-10 space-y-6">
            <Info title="Adresă">
              Str. Ștefan cel Mare 42 <br />
              MD-2001, Chișinău, Republica Moldova
            </Info>
            <Info title="Telefon">
              <a href="tel:+37322000000" className="hover:text-gold">
                +373 22 000 000
              </a>{" "}
              ·{" "}
              <a href="tel:+37369000000" className="hover:text-gold">
                +373 69 000 000
              </a>
            </Info>
            <Info title="Email">
              <a href="mailto:salut@hanuldomnesc.md" className="hover:text-gold">
                salut@hanuldomnesc.md
              </a>
            </Info>
          </div>

          <div className="mt-10 grid gap-3">
            <h3 className="font-display text-2xl text-cream">Program</h3>
            <ul className="divide-y divide-cream/15 rounded-2xl border border-cream/15 bg-cream/[0.03]">
              {hours.map((h) => (
                <li key={h.day} className="flex items-center justify-between px-5 py-3 text-sm">
                  <span className="text-cream/80">{h.day}</span>
                  <span className="font-display text-base text-gold">{h.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <Social label="Facebook" href="#">
              <path d="M13 22V12h3l1-4h-4V5.5C13 4.7 13.4 4 14.6 4H17V0h-3.4C10.7 0 9 1.7 9 4.6V8H6v4h3v10h4z" />
            </Social>
            <Social label="Instagram" href="#">
              <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4 1 .5.4.8.8 1 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-1 1.4-.4.5-.8.8-1.4 1-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-1-.5-.4-.8-.8-1-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 1-1.4.4-.5.8-.8 1.4-1 .4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 2c-3.2 0-3.5 0-4.7.1-1 .1-1.6.2-2 .4-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.2.4-.3 1-.4 2-.1 1.2-.1 1.5-.1 4.7s0 3.5.1 4.7c.1 1 .2 1.6.4 2 .2.5.4.8.7 1.1.3.3.6.5 1.1.7.4.2 1 .3 2 .4 1.2.1 1.5.1 4.7.1s3.5 0 4.7-.1c1-.1 1.6-.2 2-.4.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.2-.4.3-1 .4-2 .1-1.2.1-1.5.1-4.7s0-3.5-.1-4.7c-.1-1-.2-1.6-.4-2-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.4-.2-1-.3-2-.4-1.2-.1-1.5-.1-4.7-.1zm0 3.4a4.4 4.4 0 110 8.8 4.4 4.4 0 010-8.8zm0 7.2a2.8 2.8 0 100-5.6 2.8 2.8 0 000 5.6zm5.6-7.4a1 1 0 11-2 0 1 1 0 012 0z" />
            </Social>
            <Social label="TikTok" href="#">
              <path d="M19.6 6.7a4.8 4.8 0 01-2.8-1V15a5.5 5.5 0 11-5.5-5.5v2.8a2.7 2.7 0 102.7 2.7V2h2.8a4.8 4.8 0 002.8 4.7z" />
            </Social>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative h-[520px] overflow-hidden rounded-3xl border border-cream/15 shadow-2xl">
            <iframe
              title="Harta Hanului Domnesc"
              src="https://www.openstreetmap.org/export/embed.html?bbox=28.825%2C47.020%2C28.855%2C47.040&layer=mapnik&marker=47.030%2C28.840"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Mini icon="🚗" label="Parcare gratuită" />
            <Mini icon="🌿" label="Foișor în grădină" />
            <Mini icon="🎵" label="Taraf vinerea seara" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
        {title}
      </h3>
      <p className="mt-2 font-display text-xl leading-snug text-cream">{children}</p>
    </div>
  );
}

function Social({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 text-cream transition hover:border-gold hover:bg-gold hover:text-ink"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        {children}
      </svg>
    </a>
  );
}

function Mini({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-cream/15 bg-cream/[0.04] px-4 py-3">
      <span className="text-xl">{icon}</span>
      <span className="text-sm text-cream/85">{label}</span>
    </div>
  );
}
