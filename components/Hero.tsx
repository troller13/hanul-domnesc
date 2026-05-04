import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="acasa"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-cream"
    >
      <Image
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80"
        alt="Interior cald de restaurant moldovenesc"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-ink/80 via-ink/60 to-ink/90" />

      <div className="container-x relative z-10 grid gap-10 py-32 lg:grid-cols-12 lg:py-40">
        <div className="lg:col-span-8">
          <span className="section-eyebrow text-gold">
            Bun venit la Hanul Domnesc
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-cream md:text-7xl lg:text-[88px]">
            Bucate de acasă, <br />
            cu gust de{" "}
            <span className="font-script text-gold">Moldova</span>.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
            De peste 25 de ani, în inima Chișinăului, gătim după rețetele
            bunicii: mămăligă fierbinte, sarmale în foi de viță și plăcinte
            coapte la cuptor de lut. Vinurile sunt din podgoriile Cricovei,
            povestea — de la masa noastră la a dumneavoastră.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#rezervare" className="btn-primary bg-gold text-ink hover:bg-cream">
              Rezervă o masă
            </a>
            <a href="#meniu" className="btn-ghost border-cream/40 text-cream hover:bg-cream hover:text-ink">
              Vezi meniul
            </a>
          </div>

          <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/15 pt-8 text-cream/80">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-gold">
                Deschis
              </dt>
              <dd className="mt-1 font-display text-xl text-cream">
                12:00 – 23:00
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-gold">
                Adresă
              </dt>
              <dd className="mt-1 font-display text-xl text-cream">
                Str. Ștefan cel Mare 42
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-gold">
                Rezervări
              </dt>
              <dd className="mt-1 font-display text-xl text-cream">
                +373 22 000 000
              </dd>
            </div>
          </dl>
        </div>

        <aside className="hidden lg:col-span-4 lg:block">
          <div className="relative ml-auto max-w-xs rounded-3xl border border-gold/30 bg-cream/[0.06] p-6 backdrop-blur-md">
            <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink">
              Specialitatea casei
            </span>
            <h3 className="mt-4 font-display text-2xl text-cream">
              Mămăligă cu tochitură domnească
            </h3>
            <p className="mt-3 text-sm text-cream/75">
              Mălai de aur, brânză de oi din Orhei, tochitură de porc rumenită
              cu vin roșu și usturoi. Servită în ceaun de fontă.
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-cream/15 pt-4">
              <span className="text-xs uppercase tracking-[0.2em] text-cream/60">
                Felul nostru
              </span>
              <span className="font-display text-2xl text-gold">189 lei</span>
            </div>
          </div>
        </aside>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/50">
        <span className="block text-[10px] uppercase tracking-[0.4em]">
          Scroll
        </span>
        <span className="mx-auto mt-2 block h-10 w-px bg-gradient-to-b from-cream/60 to-transparent" />
      </div>
    </section>
  );
}
