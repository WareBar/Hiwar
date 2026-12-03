import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import HiwarMark from "./HiwarMark";
import { ArrowRight, Mic, PenLine, Lightbulb } from "lucide-react";

const steps = [
  { icon: PenLine, label: "Write it" },
  { icon: Mic, label: "Say it" },
  { icon: Lightbulb, label: "Get one tip" },
];

export default function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl justify-items-center gap-10 px-gutter py-section text-center lg:grid-cols-[1fr_minmax(0,24rem)_1fr] lg:items-center lg:gap-x-12 lg:gap-y-14">
        {/* Headline: spans the top */}
        <h1 className="max-w-[18ch] text-balance font-display text-display font-bold tracking-[-0.01em] lg:col-span-3">
          Learn Arabic by writing and speaking.
        </h1>

        {/* Intro and actions: right of the mark on desktop */}
        <div className="flex flex-col items-center lg:order-3 lg:items-start lg:justify-self-start lg:text-left">
          <p className="max-w-md text-lead text-muted-foreground lg:max-w-xs">
            Write a letter, say it out loud, and get one clear tip to improve.
          </p>
          <div className="mt-8 w-full flex flex-col flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button asChild size="lg" className="group shadow-lg shadow-primary/25 w-full">
              <Link to="/signup">
                Start learning
                <ArrowRight
                  aria-hidden="true"
                  className="ml-2 size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline"
            className="w-full"
            >
              <Link to="/login">Log in</Link>
            </Button>
          </div>
        </div>

        {/* Mark: the centrepiece */}
        <div className="w-full max-w-[24rem] lg:order-2">
          <HiwarMark />
        </div>

        {/* Steps: a vertical path left of the mark on desktop */}
        <ol className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium lg:order-1 lg:flex-col lg:items-start lg:justify-self-end">
          {steps.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center gap-3 lg:flex-col lg:items-start">
              <span className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-full bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                {label}
              </span>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-px w-6 bg-border sm:block lg:ml-4 lg:h-10 lg:w-px"
                />
              )}
            </li>
          ))}
        </ol>

        {/* Closing line: spans the bottom */}
        <p className="w-full border-border pt-6 text-sm text-muted-foreground lg:order-4 lg:col-span-3">
          No classes. No assignments. Just practice.
        </p>
      </div>
    </section>
  );
}
