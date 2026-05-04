"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#acasa", label: "Acasă" },
  { href: "#despre", label: "Despre noi" },
  { href: "#meniu", label: "Meniu" },
  { href: "#rezervare", label: "Rezervare" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 shadow-[0_4px_30px_rgba(31,26,20,0.08)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between py-4">
        <a href="#acasa" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-bordeaux text-cream">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M4 21V9l8-5 8 5v12" />
              <path d="M9 21v-6h6v6" />
              <path d="M12 4v3" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl text-ink">
              Hanul Domnesc
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.35em] text-terracotta">
              Chișinău · est. 1998
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium uppercase tracking-[0.18em] text-ink/80 transition hover:text-bordeaux"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-bordeaux transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a href="#rezervare" className="hidden md:inline-flex btn-primary">
          Rezervă o masă
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-bordeaux/30 text-bordeaux"
          aria-label="Deschide meniul"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-bordeaux/10 bg-cream">
          <div className="container-x flex flex-col gap-4 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.18em] text-ink/80 hover:text-bordeaux"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#rezervare"
              onClick={() => setOpen(false)}
              className="btn-primary self-start"
            >
              Rezervă o masă
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
