import Image from "next/image";

const stats = [
  { value: "27", label: "Ani de tradiție" },
  { value: "12", label: "Bucătari și ucenici" },
  { value: "48", label: "Vinuri moldovenești" },
  { value: "1.200", label: "Oaspeți pe lună" },
];

export default function About() {
  return (
    <section
      id="despre"
      className="relative overflow-hidden bg-cream bg-moldovan-pattern py-24 md:py-32"
    >
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-6">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] shadow-xl md:h-[520px]">
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80"
              alt="Bucătar moldovean pregătind sarmale"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-10 -right-4 hidden h-56 w-56 overflow-hidden rounded-3xl border-8 border-cream shadow-xl md:block">
            <Image
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
              alt="Plăcinte calde așezate pe masa rustică"
              fill
              sizes="224px"
              className="object-cover"
            />
          </div>

          <div className="absolute -top-6 -left-6 hidden h-28 w-28 place-items-center rounded-full bg-gold text-ink shadow-xl md:grid">
            <div className="text-center">
              <span className="block font-display text-3xl leading-none">25+</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.25em]">
                Ani de gust
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <span className="section-eyebrow">Despre Hanul Domnesc</span>
          <h2 className="section-title mt-4">
            O poveste cu mălai, vin și{" "}
            <span className="font-script text-bordeaux">ospitalitate</span>.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-ink/75 md:text-lg">
            Hanul Domnesc s-a născut în 1998, când familia Crăciun a transformat
            o casă boierească din centrul Chișinăului într-un loc unde
            moldovenii și oaspeții de departe pot gusta bucate adevărate. Astăzi,
            a doua generație continuă tradiția cu aceleași rețete, dar cu un
            ochi pentru rafinament și produse locale.
          </p>

          <p className="mt-4 text-base leading-relaxed text-ink/75 md:text-lg">
            Lucrăm doar cu producători din Orhei, Hâncești și Cricova. Mălaiul
            îl măcinăm la moara veche din Trebujeni, brânza vine de la stâna
            familiei Lungu, iar vinurile — direct din pivnițele Cricovei.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-bordeaux/10 bg-white/60 p-5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.25em] text-terracotta">
                  {s.label}
                </dt>
                <dd className="mt-2 font-display text-3xl text-bordeaux">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#meniu" className="btn-primary">
              Descoperă bucatele
            </a>
            <p className="font-script text-2xl text-bordeaux">
              „La noi, masa nu se termină până nu vine cântecul.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
