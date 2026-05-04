import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hanul Domnesc — Restaurant tradițional moldovenesc | Chișinău",
  description:
    "Hanul Domnesc — bucătărie autentică moldovenească în inima Chișinăului. Mămăligă, sarmale, plăcinte și vinuri locale, gătite cu suflet.",
  keywords: [
    "restaurant moldovenesc",
    "Chișinău",
    "mămăligă",
    "sarmale",
    "Hanul Domnesc",
    "bucătărie tradițională",
  ],
  openGraph: {
    title: "Hanul Domnesc — Bucătărie tradițională moldovenească",
    description:
      "Un han modern în Chișinău, unde rețetele bunicii întâlnesc vinurile podgoriilor moldovenești.",
    type: "website",
    locale: "ro_MD",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Dancing+Script:wght@600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
