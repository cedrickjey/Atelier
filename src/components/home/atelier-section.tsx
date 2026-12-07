
import Link from "next/link";

export function AtelierSection() {
  return (
    <section
      id="atelier"
      className="overflow-hidden bg-[#EEEAE4]"
    >
      <div className="grid lg:grid-cols-2">

        {/* Atelier image */}
        <div className="relative min-h-112.5 lg:min-h-155">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1200&q=85')",
            }}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center px-7 py-20 sm:px-14 lg:px-20">

          <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-stone-500">
            Notre savoir-faire
          </p>

          <h2 className="max-w-lg font-serif text-4xl leading-tight text-stone-900 md:text-5xl">
            La passion du détail,
            <span className="italic"> l&apos;amour du travail bien fait.</span>
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-8 text-stone-600">
            Derrière chaque création se trouve une passion pour
            la mode, les belles matières et le travail artisanal.
            Notre atelier imagine et confectionne des vêtements
            qui reflètent votre personnalité.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-8 text-stone-600">
            De la première idée aux finitions, chaque étape est
            réalisée avec attention pour vous offrir une pièce
            unique, pensée pour vous.
          </p>

          <Link
            href="/#sur-mesure"
            className="mt-9 inline-flex w-fit items-center gap-4 border-b border-stone-800 pb-3 text-[10px] uppercase tracking-[0.18em] text-stone-900 transition hover:gap-6"
          >
            Découvrir notre approche
            <span aria-hidden="true">→</span>
          </Link>

        </div>
      </div>
    </section>
  );
}
