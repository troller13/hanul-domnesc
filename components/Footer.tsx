"use client";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 bg-bordeaux text-cream">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M4 21V9l8-5 8 5v12" />
                <path d="M9 21v-6h6v6" />
              </svg>
            </span>
            <div>
              <p className="font-display text-xl text-cream">Hanul Domnesc</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                Restaurant tradițional · Chișinău
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
            Un colț de Moldova adevărată în inima capitalei. Bucate gătite cu
            suflet, vinuri locale, ospitalitate moștenită din bunici.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
            Navigare
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#acasa" className="hover:text-gold">Acasă</a></li>
            <li><a href="#despre" className="hover:text-gold">Despre noi</a></li>
            <li><a href="#meniu" className="hover:text-gold">Meniu</a></li>
            <li><a href="#rezervare" className="hover:text-gold">Rezervare</a></li>
            <li><a href="#contact" className="hover:text-gold">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
            Newsletter
          </h4>
          <p className="mt-4 text-sm text-cream/60">
            Rețete de sezon și evenimente — în cutia ta o dată pe lună.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex overflow-hidden rounded-full border border-cream/20 bg-cream/[0.04]"
          >
            <input
              type="email"
              required
              placeholder="email@exemplu.md"
              className="flex-1 bg-transparent px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-gold px-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink hover:bg-cream"
            >
              Abonare
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} Hanul Domnesc S.R.L. Toate drepturile rezervate.</p>
          <p>
            Făcut cu <span className="text-bordeaux">♥</span> în Chișinău, Republica Moldova
          </p>
        </div>
      </div>
    </footer>
  );
}
