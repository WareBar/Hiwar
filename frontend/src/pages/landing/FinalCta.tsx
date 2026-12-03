import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-gutter py-section">
        <div className="relative overflow-hidden bg-primary px-6 py-14 text-primary-foreground sm:px-12 sm:py-16">
          <div aria-hidden="true" className="dot-field-inverse absolute inset-0 opacity-60" />
          <span
            aria-hidden="true"
            lang="ar"
            dir="rtl"
            className="pointer-events-none absolute -bottom-14 -right-8 select-none font-mark text-[10rem] font-bold leading-none text-primary-foreground/[0.07] sm:text-[14rem]"
          >
            حوار
          </span>
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic text-5xl leading-none text-primary-foreground/80"
              >
                ابدأ
              </p>
              <h2 className="mt-4 max-w-[16ch] text-balance font-display text-title font-bold">
                Start with one letter.
              </h2>
              <p className="mt-4 max-w-md text-primary-foreground/75">
                Write <span lang="ar" dir="rtl" className="font-arabic">ب</span>,
                hear it back, and see what to fix. Your history is kept so you
                can watch it improve.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button
                asChild
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
              >
                <Link to="/signup">Start learning</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link to="/login">Log in</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
