# Hanul Domnesc — Restaurant moldovenesc (Next.js)

Site one-page pentru un restaurant fictiv din Republica Moldova — **Hanul Domnesc**, situat pe Strada Ștefan cel Mare 42, Chișinău. Construit cu **Next.js 14 (App Router)**, **TypeScript** și **Tailwind CSS**.

## Secțiuni

- **Hero** — imagine de fundal, slogan, cartelă cu specialitatea casei
- **Despre noi** — istoria locului, statistici, citate
- **Meniu** — 5 categorii cu filtru interactiv (gustări, ciorbe, principale, deserturi, vinuri), fiecare cu preparate moldovenești tradiționale și prețuri în lei (MDL)
- **Rezervare** — formular complet (nume, telefon, email, dată, oră, persoane, ocazie, mesaj) cu state de confirmare
- **Contact** — adresă, telefon, email, program, hartă OpenStreetMap embed, social links
- **Footer** — newsletter, navigare, branding

## Cum rulezi proiectul

```bash
npm install
npm run dev
```

Apoi deschide [http://localhost:3000](http://localhost:3000).

## Structura

```
Restaurant/
├── app/
│   ├── globals.css       # Tailwind + tokens
│   ├── layout.tsx        # Root layout, fonturi Google
│   └── page.tsx          # Home page (assembly)
├── components/
│   ├── Navbar.tsx        # Bar fix cu meniu mobil
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Menu.tsx          # Tab-uri interactive
│   ├── Reservation.tsx   # Formular cu confirmare
│   ├── Contact.tsx       # Hartă + social
│   └── Footer.tsx
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.mjs
```

## Paletă

| Token        | HEX       | Folosință                   |
| ------------ | --------- | --------------------------- |
| `cream`      | `#F8F1E4` | fundal principal            |
| `bordeaux`   | `#7A1F1F` | accent primar (vin roșu)    |
| `terracotta` | `#B5563A` | hover / accent cald         |
| `gold`       | `#C8A24A` | detalii decorative          |
| `ink`        | `#1F1A14` | text și fundal contrastant  |

## Notă

Imaginile sunt încărcate de pe **Unsplash** prin `next/image` (configurat în `next.config.mjs`). Înlocuiește-le cu imagini reale ale restaurantului tău în producție. Toate textele, prețurile și meniul sunt **fictive**, gândite ca șablon pentru un restaurant moldovenesc autentic.
