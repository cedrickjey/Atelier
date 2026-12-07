
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-162.5 overflow-hidden bg-[#D8D0C4]md:min-h-187.5">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=2000&q=90')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-162.5 max-w-360 items-center px-6 py-24md:min-h-187.5 md:px-16">

        <div className="max-w-2xl text-white">

          <span className="mb-7 block text-[10px] uppercase tracking-[0.35em] text-white/80 md:text-xs">
            L&apos;élégance à votre mesure
          </span>

          <h1 className="font-serif text-5xl leading-[1.12] sm:text-6xl md:text-7xl lg:text-[88px]">
            L&apos;art de porter
            <br />
            <span className="italic font-light">
              votre personnalité.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/85 md:text-base">
            Des créations uniques, imaginées avec passion et
            confectionnées avec précision. Parce que chaque
            personne mérite un style qui lui ressemble.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/products"
              className="inline-flex items-center gap-5 bg-white px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-900 transition hover:bg-stone-200"
            >
              Découvrir la boutique
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/#sur-mesure"
              className="inline-flex items-center gap-5 border border-white/70 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-stone-900"
            >
              Le sur mesure
            </Link>

          </div>
        </div>
      </div>

      {/* Bottom information */}
      <div className="absolute bottom-7 right-8 hidden text-[10px] uppercase tracking-[0.2em] text-white/75 md:block">
        Créations pensées pour vous
      </div>
    </section>
  );
}
