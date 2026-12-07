
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Échange & inspiration",
    description:
      "Nous découvrons vos envies, vos inspirations et les détails de votre projet.",
  },
  {
    number: "02",
    title: "Prise de mesures",
    description:
      "Nous prenons vos mesures pour concevoir un vêtement adapté à votre morphologie.",
  },
  {
    number: "03",
    title: "Confection",
    description:
      "Votre création prend forme grâce à notre savoir-faire et notre attention aux détails.",
  },
  {
    number: "04",
    title: "Finitions",
    description:
      "Nous vérifions chaque détail pour vous remettre une pièce qui vous ressemble.",
  },
];

export function CustomProcess() {
  return (
    <section
      id="sur-mesure"
      className="bg-[#F8F7F4] px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-360">

        <div className="mx-auto mb-16 max-w-2xl text-center">

          <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-stone-500">
            Votre projet, notre savoir-faire
          </p>

          <h2 className="font-serif text-4xl leading-tight text-stone-900 md:text-5xl">
            Le sur mesure, à votre image.
          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-500">
            De votre première inspiration à la pièce finale,
            nous vous accompagnons à chaque étape.
          </p>

        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (
            <div
              key={step.number}
              className="border-t border-stone-300 pt-7"
            >
              <span className="font-serif text-4xl text-stone-400">
                {step.number}
              </span>

              <h3 className="mt-6 font-serif text-2xl text-stone-900">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-stone-500">
                {step.description}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-16 text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-5 bg-stone-900 px-8 py-5 text-[10px] uppercase tracking-[0.18em] text-white transition hover:bg-stone-700"
          >
            Parlons de votre projet
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
