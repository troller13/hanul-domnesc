"use client";

import { useState } from "react";
import Image from "next/image";

type Item = {
  name: string;
  description: string;
  price: string;
  highlight?: string;
};

type Category = {
  id: string;
  label: string;
  tagline: string;
  image: string;
  items: Item[];
};

const menu: Category[] = [
  {
    id: "gustari",
    label: "Gustări reci",
    tagline: "De la masa moșilor",
    image:
      "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=900&q=80",
    items: [
      {
        name: "Răcituri de cocoș",
        description:
          "Aspic limpede din cocoș crescut în Trebujeni, cu usturoi proaspăt și pâine de casă.",
        price: "85 lei",
      },
      {
        name: "Salată de vinete cu nucă",
        description:
          "Vinete coapte pe vatră, ulei de floarea-soarelui presat la rece, nuci din Codrii Orheiului.",
        price: "95 lei",
        highlight: "vegetarian",
      },
      {
        name: "Platou de brânzeturi de la stâna Lungu",
        description:
          "Telemea de oi, cașcaval afumat, urdă proaspătă, miere de salcâm și nuci confiate.",
        price: "165 lei",
      },
      {
        name: "Slănină afumată cu ceapă roșie",
        description:
          "Slănină de Mangaliță afumată 14 zile, ceapă murată, mujdei și pâine de secară.",
        price: "110 lei",
      },
    ],
  },
  {
    id: "supe",
    label: "Ciorbe și supe",
    tagline: "Calde, ca îmbrățișarea bunicii",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    items: [
      {
        name: "Zeamă de cocoș cu tăieței de casă",
        description:
          "Zeamă acrită cu borș de tărâțe, leuștean proaspăt, tăieței întinși la vergea.",
        price: "95 lei",
        highlight: "specialitate",
      },
      {
        name: "Borș roșu cu carne de vită",
        description:
          "Sfeclă coaptă, vită fragedă, smântână de la stână și mărar din grădină.",
        price: "105 lei",
      },
      {
        name: "Ciorbă de burtă a Hanului",
        description:
          "Burtă de vițel fiartă 6 ore, usturoi, ardei iute, oțet de mere de Soroca.",
        price: "115 lei",
      },
      {
        name: "Ciorbă de fasole în pâine",
        description:
          "Fasole albă, costiță afumată, ceapă rumenită, servită în franzelă rotundă.",
        price: "98 lei",
      },
    ],
  },
  {
    id: "principale",
    label: "Bucate principale",
    tagline: "Inima mesei moldovenești",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    items: [
      {
        name: "Mămăligă cu tochitură domnească",
        description:
          "Mălai aurit, brânză de oi, tochitură de porc cu vin roșu de Cricova, ou ochi.",
        price: "189 lei",
        highlight: "specialitatea casei",
      },
      {
        name: "Sarmale în foi de viță",
        description:
          "Carne de porc și vită, orez, mărar, foi de viță murate de toamnă, smântână.",
        price: "165 lei",
      },
      {
        name: "Friptură de miel la cuptor",
        description:
          "Pulpă de miel din Hâncești, cartofi noi, rozmarin, mujdei de usturoi copt.",
        price: "245 lei",
      },
      {
        name: "Mușchi de vită pe lemn de fag",
        description:
          "200g mușchi de vită Black Angus, sos de vin Negru de Purcari, legume coapte.",
        price: "320 lei",
      },
      {
        name: "Plăcintă cu varză și mărar",
        description:
          "Coajă subțire întinsă pe masă, varză călită cu ceapă, ulei și mărar proaspăt.",
        price: "75 lei",
        highlight: "vegetarian",
      },
      {
        name: "Pește dunărean la grătar",
        description:
          "Crap de Dunăre marinat în vin alb, mămăliguță, mujdei, lămâie.",
        price: "215 lei",
      },
    ],
  },
  {
    id: "deserturi",
    label: "Deserturi",
    tagline: "Dulciuri ca la nunta din sat",
    image:
      "https://images.unsplash.com/photo-1567015533-bdfa7d2b14b1?auto=format&fit=crop&w=900&q=80",
    items: [
      {
        name: "Plăcintă cu brânză și stafide",
        description:
          "Foaie subțire, brânză dulce de vaci, stafide de Purcari, vanilie naturală.",
        price: "65 lei",
      },
      {
        name: "Papanași cu dulceață de vișine",
        description:
          "Fierți, cu smântână grasă și dulceață de vișine de la Cojușna.",
        price: "85 lei",
      },
      {
        name: "Tort cu nuci și miere de salcâm",
        description:
          "Blat fraged, cremă de unt cu miere, nuci caramelizate.",
        price: "75 lei",
      },
      {
        name: "Înghețată artizanală cu vin roșu",
        description:
          "Reducție de Cabernet de Purcari, frișcă naturală, fructe de pădure.",
        price: "70 lei",
      },
    ],
  },
  {
    id: "bauturi",
    label: "Vinuri & băuturi",
    tagline: "Direct din podgoriile țării",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80",
    items: [
      {
        name: "Negru de Purcari (sticlă)",
        description:
          "Cupaj iconic moldovenesc — Cabernet, Saperavi, Rară Neagră. Recolta 2019.",
        price: "650 lei",
        highlight: "iconic",
      },
      {
        name: "Fetească Albă, Cricova (pahar)",
        description:
          "Vin alb sec, note de măr verde și flori de salcâm.",
        price: "85 lei",
      },
      {
        name: "Rachiu de prune Bardar",
        description:
          "Distilat tradițional, învechit 5 ani în butoaie de stejar moldovenesc.",
        price: "95 lei / 50ml",
      },
      {
        name: "Compot de cireșe amare",
        description:
          "Cireșe culese din livada bunicii, gata făcut în casă.",
        price: "45 lei",
      },
      {
        name: "Limonadă cu cătină și mentă",
        description:
          "Cătină de la Cahul, mentă proaspătă, miere polifloră.",
        price: "55 lei",
      },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState<string>(menu[0].id);
  const current = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section
      id="meniu"
      className="relative overflow-hidden bg-ink py-24 text-cream md:py-32"
    >
      <div className="container-x">
        <div className="text-center">
          <span className="section-eyebrow text-gold">Meniul Hanului</span>
          <h2 className="section-title mt-4 text-cream">
            Bucate ca la <span className="font-script text-gold">mama acasă</span>
          </h2>
          <span className="divider-ornament" />
          <p className="mx-auto mt-4 max-w-2xl text-cream/70">
            Toate prețurile sunt în lei moldovenești (MDL). Bucatele se pregătesc
            la comandă, din ingrediente proaspete, achiziționate zilnic de la
            producătorii noștri parteneri.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {menu.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "border-gold bg-gold text-ink shadow-[0_8px_24px_rgba(200,162,74,0.3)]"
                    : "border-cream/20 text-cream/70 hover:border-gold/60 hover:text-cream"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <aside className="lg:col-span-5">
            <div className="relative h-[420px] overflow-hidden rounded-3xl border border-gold/20 lg:sticky lg:top-28">
              <Image
                src={current.image}
                alt={current.label}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <span className="section-eyebrow text-gold">{current.tagline}</span>
                <h3 className="mt-2 font-display text-3xl text-cream">
                  {current.label}
                </h3>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-cream/10">
              {current.items.map((item) => (
                <li key={item.name} className="group py-6 first:pt-0">
                  <div className="flex items-baseline justify-between gap-6">
                    <h4 className="font-display text-2xl text-cream transition group-hover:text-gold">
                      {item.name}
                    </h4>
                    <span className="ml-4 hidden flex-1 border-b border-dashed border-cream/15 sm:block" />
                    <span className="font-display text-2xl text-gold">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/70 md:text-base">
                    {item.description}
                  </p>
                  {item.highlight && (
                    <span className="mt-3 inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
                      {item.highlight}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-2xl border border-gold/20 bg-cream/[0.04] p-6">
              <p className="text-sm leading-relaxed text-cream/70">
                <span className="font-semibold text-gold">Notă:</span> Avem
                opțiuni vegetariene, fără gluten și pentru copii. Pentru evenimente
                private și meniuri tematice (nuntă, cumetrii, masa de Crăciun), vă
                rugăm să ne contactați cu cel puțin 7 zile înainte.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
