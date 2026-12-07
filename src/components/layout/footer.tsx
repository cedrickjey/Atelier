
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export function Footer() {

    const Copyright = () => {
      const [year, setYear] = useState<number | null>(null);

      useEffect(() => {
        setYear(new Date().getFullYear());
      }, []);

      return (
        <p>
          © {year ?? "2026"} ATELIER. Tous droits réservés.
        </p>
      );
  }
  return (
    <footer id="contact" className="bg-[#242321] px-5 py-16 text-white md:px-10 lg:px-16">

      <div className="mx-auto max-w-360">

        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-3">

          <div>
            <Link href="/" className="font-serif text-3xl tracking-[0.12em]">
              ATELIER.
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">
              Des créations uniques et un savoir-faire artisanal
              au service de votre style.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/50">
              Navigation
            </h3>

            <div className="flex flex-col gap-4 text-sm text-white/80">
              <Link href="/">Accueil</Link>
              <Link href="/products">Nos collections</Link>
              <Link href="/#atelier">Notre atelier</Link>
              <Link href="/#sur-mesure">Sur mesure</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/50">
              Contact
            </h3>

            <p className="text-sm leading-7 text-white/70">
              Une question ou un projet personnalisé ?
              Notre équipe sera ravie d&apos;échanger avec vous.
            </p>

            <a
              href="mailto:contact@atelier.com"
              className="mt-5 inline-block border-b border-white/50 pb-2 text-sm"
            >
              contact@atelier.com
            </a>
          </div>

        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/40 sm:flex-row">
        <div>
          {Copyright()}
        </div>
          <p>Création & Couture sur mesure</p>
        </div>

      </div>
    </footer>
  );
}
