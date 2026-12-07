
import Link from "next/link";

const collections = [
  {
    title: "Femme",
    subtitle: "Élégance & raffinement",
    href: "/products?category=FEMME",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=85",
  },
  {
    title: "Homme",
    subtitle: "Style & caractère",
    href: "/products?category=HOMME",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&q=85",
  },
  {
    title: "Sur mesure",
    subtitle: "Une création unique",
    href: "/#sur-mesure",
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=900&q=85",
  },
];

export function CollectionsSection() {
  return (
    <section
      id="collections"
      className="bg-[#F8F7F4] px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-360">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-stone-500">
              Explorez notre univers
            </p>

            <h2 className="font-serif text-4xl text-stone-900 md:text-5xl">
              Nos collections
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-stone-500">
            Des pièces imaginées pour toutes les personnalités,
            entre élégance intemporelle et créativité.
          </p>
        </div>

        {/* Collection cards */}
        <div className="grid gap-5 md:grid-cols-3">

          {collections.map((collection) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group relative h-107.5 overflow-hidden bg-stone-200"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${collection.image}')`,
                }}
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent" />

              <div className="absolute bottom-0 left-0 w-full p-7 text-white">

                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/75">
                  {collection.subtitle}
                </p>

                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-3xl">
                    {collection.title}
                  </h3>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-stone-900">
                    →
                  </span>
                </div>

              </div>
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}
