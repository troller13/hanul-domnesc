"use client";

import { useState, FormEvent } from "react";

const occasions = [
  "Cina romantică",
  "Aniversare",
  "Masa de afaceri",
  "Cumetrie",
  "Nuntă",
  "Doar mă bucur de viață",
];

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="rezervare"
      className="relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent"
      />

      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="section-eyebrow">Rezervări</span>
          <h2 className="section-title mt-4">
            Rezervă-ți masa la <span className="font-script text-bordeaux">Han</span>
          </h2>
          <span className="divider-ornament !mx-0" />
          <p className="mt-6 max-w-md text-ink/70">
            Sala mare are 80 de locuri, iar foișorul din grădină găzduiește până
            la 24 de oaspeți. Pentru grupuri de peste 10 persoane, vă recomandăm
            să rezervați cu cel puțin 24 de ore înainte.
          </p>

          <ul className="mt-10 space-y-5 text-ink/80">
            <li className="flex items-start gap-3">
              <Dot /> Rezervări telefonice de luni până duminică, 09:00 – 22:00
            </li>
            <li className="flex items-start gap-3">
              <Dot /> Confirmare în maxim 30 de minute prin SMS
            </li>
            <li className="flex items-start gap-3">
              <Dot /> Anulare gratuită până cu 4 ore înainte
            </li>
            <li className="flex items-start gap-3">
              <Dot /> Parcare proprie pentru oaspeți
            </li>
          </ul>

          <div className="mt-10 rounded-2xl border border-bordeaux/10 bg-white/60 p-6">
            <p className="font-script text-2xl text-bordeaux">
              „Bine-ați venit, ca la voi acasă.”
            </p>
            <p className="mt-3 text-sm text-ink/70">
              — Familia Crăciun, gazdele Hanului
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-bordeaux/10 bg-white p-8 shadow-xl md:p-10">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-bordeaux text-cream">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-3xl text-ink">
                  Mulțumim, vă așteptăm!
                </h3>
                <p className="mt-3 max-w-sm text-ink/70">
                  Vă vom suna în cel mult 30 de minute pentru a confirma rezervarea.
                  Până atunci, poftă bună la lectura meniului!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-ghost mt-8"
                >
                  Fă o nouă rezervare
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Numele dumneavoastră" name="name" placeholder="Ion Popescu" required />
                  <Field label="Telefon" name="phone" type="tel" placeholder="+373 ..." required />
                </div>

                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="ion@example.md"
                />

                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Data" name="date" type="date" required />
                  <Field label="Ora" name="time" type="time" required defaultValue="19:00" />
                  <Field
                    label="Persoane"
                    name="guests"
                    type="number"
                    min={1}
                    max={40}
                    defaultValue={2}
                    required
                  />
                </div>

                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
                    Ocazia
                  </span>
                  <select
                    name="occasion"
                    className="mt-2 w-full rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-ink focus:border-bordeaux focus:outline-none"
                  >
                    {occasions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
                    Mesaj pentru gazde (opțional)
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Ex: dorim o masă lângă fereastră, un meniu fără gluten, tort surpriză..."
                    className="mt-2 w-full resize-none rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-ink focus:border-bordeaux focus:outline-none"
                  />
                </label>

                <div className="mt-2 flex flex-col items-center justify-between gap-4 sm:flex-row">
                  <p className="text-xs text-ink/60">
                    Trimițând formularul, accepți să te contactăm pentru confirmare.
                  </p>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Trimite rezervarea
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return (
    <span className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-gold" />
  );
}

function Field({
  label,
  name,
  ...rest
}: {
  label: string;
  name: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
        {label}
      </span>
      <input
        name={name}
        {...rest}
        className="mt-2 w-full rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-ink placeholder:text-ink/40 focus:border-bordeaux focus:outline-none"
      />
    </label>
  );
}
