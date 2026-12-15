import Image from "next/image";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[85vh] items-end overflow-hidden">
      <Image
        src="/images/exterior.png"
        alt="The Faradis residence at dusk, a stone and glass building with planted balconies and a lantern-lit café terrace"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-foreground/45" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 pb-16 pt-32 text-primary-foreground md:pb-24">
        <p className="animate-rise text-sm uppercase tracking-[0.3em] text-accent">
          Residences &middot; Beach Villas
        </p>
        <h1 className="animate-rise max-w-3xl text-balance font-serif text-5xl leading-tight md:text-7xl [animation-delay:120ms]">
          A quieter kind of luxury, from the city to the shore.
        </h1>
        <p className="animate-rise max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85 [animation-delay:240ms]">
          Stone, timber, and warm light. Faradis is a collection of homes designed for long
          evenings and unhurried mornings.
        </p>
        <div className="animate-rise flex flex-wrap gap-3 [animation-delay:360ms]">
          <a
            href="#book"
            className="rounded-md bg-accent px-6 py-3 font-medium text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Reserve your stay
          </a>
          <a
            href="#stays"
            className="rounded-md border border-primary-foreground/50 px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Explore the spaces
          </a>
        </div>
      </div>
    </section>
  );
}
