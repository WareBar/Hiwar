const steps = [
  {
    numeral: "١",
    title: "Write a letter",
    description: "Draw it on screen. Get a score and one tip on what to fix.",
  },
  {
    numeral: "٢",
    title: "Listen and record",
    description: "Hear a clear reference, record your voice, and compare the two.",
  },
  {
    numeral: "٣",
    title: "Review weak items",
    description: "The letters you miss come back sooner, until they stick.",
  },
  {
    numeral: "٤",
    title: "Track progress",
    description: "See accuracy per letter and how your scores change over time.",
  },
];

export default function WhatItDoes() {
  return (
    <section id="what" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-gutter py-section lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-title font-bold">What it does</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">
            A short loop, repeated with letters and words until they feel
            familiar.
          </p>
        </div>

        <ol className="relative">
          <div
            aria-hidden="true"
            className="ink-rule absolute inset-y-0 left-0 w-px"
          />
          {steps.map((step, index) => (
            <li key={step.title} className="group relative pb-10 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent ring-4 ring-background transition-transform duration-300 group-hover:scale-125"
              />
              <span
                aria-hidden="true"
                lang="ar"
                dir="rtl"
                className="font-arabic text-xl leading-none text-accent"
              >
                {step.numeral}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold transition-colors duration-200 group-hover:text-accent">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 max-w-prose text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
