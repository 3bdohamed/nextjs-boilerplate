import Image from "next/image";

const stays = [
  {
    title: "The City Residence",
    arabic: "إقامة المدينة",
    description:
      "A double-height lobby of marble, walnut, and crystal light opens onto residences with planted terraces above the boulevard.",
    image: "/images/lobby.png",
    alt: "The Faradis lobby with tall chandeliers, a green marble reception desk, and teal velvet lounge seating",
  },
  {
    title: "The Beach Villas",
    arabic: "فلل الشاطئ",
    description:
      "Low travertine villas step down to the sand, each with an infinity pool, shaded cabanas, and an uninterrupted sunset.",
    image: "/images/beach.png",
    alt: "Faradis beach villas with an infinity pool, timber boardwalk, and cabanas facing the sea at sunset",
  },
];

export function Destinations() {
  return (
    <section id="stays" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="text-sm uppercase tracking-[0.3em] text-accent">Our stays</p>
        <h2 className="text-balance font-serif text-4xl leading-tight text-primary md:text-5xl">
          Two addresses, one way of living.
        </h2>
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {stays.map((stay) => (
          <article key={stay.title} className="flex flex-col gap-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src={stay.image}
                alt={stay.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-accent/60 pb-3">
              <h3 className="font-serif text-2xl text-foreground">{stay.title}</h3>
              <span lang="ar" dir="rtl" className="text-lg text-primary">
                {stay.arabic}
              </span>
            </div>
            <p className="leading-relaxed text-muted-foreground">{stay.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
