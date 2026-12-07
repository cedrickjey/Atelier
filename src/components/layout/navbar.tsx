
import Link from "next/link";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Collections", href: "/#collections" },
  { label: "La maison", href: "/#atelier" },
  { label: "Sur mesure", href: "/#sur-mesure" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#F8F7F4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-19 max-w-360 items-center justify-between px-5 md:px-10 lg:px-16">

        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="font-serif text-2xl tracking-[0.12em] text-stone-900">
            ATELIER<span className="text-stone-400">.</span>
          </span>
          <span className="text-[9px] uppercase tracking-[0.28em] text-stone-500">
            Création & Couture
          </span>
        </Link>

        {/* Navigation desktop */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-stone-600 transition-colors hover:text-stone-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <Link
            href="/products"
            className="hidden text-[11px] uppercase tracking-[0.15em] text-stone-700 transition hover:text-black sm:block"
          >
            Boutique
          </Link>

          <Link
            href="/cart"
            aria-label="Voir le panier"
            className="relative flex items-center gap-2 text-stone-800"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
            >
              <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
            </svg>
            <span className="hidden text-[10px] uppercase tracking-widest sm:block">
              Panier
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
