export function SiteFooter() {
  return (
    <footer className="bg-foreground text-primary-foreground/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          <span className="font-serif tracking-[0.2em] text-primary-foreground">FARADIS</span>{" "}
          <span lang="ar" dir="rtl">
            فاراديس
          </span>
        </p>
        <p>&copy; {new Date().getFullYear()} Faradis. All rights reserved.</p>
      </div>
    </footer>
  );
}
