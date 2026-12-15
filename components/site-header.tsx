import { LogoMark } from "@/components/logo-mark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-3" aria-label="Faradis home">
          <LogoMark className="h-11 w-11" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl tracking-[0.2em] text-primary">FARADIS</span>
            <span lang="ar" dir="rtl" className="text-sm text-primary/80">
              فاراديس
            </span>
          </span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm">
          <a href="#stays" className="hidden text-muted-foreground transition-colors hover:text-primary sm:inline">
            Stays
          </a>
          <a
            href="#book"
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book now
          </a>
        </nav>
      </div>
    </header>
  );
}
