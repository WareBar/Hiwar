import creativeDrawing from "@/assets/svg/creative-drawing.svg"


const principles = [
  ["Do", "Start with one letter, not a lecture."],
  ["Hear", "Listen to a model, then record your own voice."],
  ["Return", "What you miss comes back sooner."],
];

export default function Purpose() {
  return (
    <section id="purpose" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-gutter py-section lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <div aria-hidden="true" className="mb-6 flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-accent" />
            <span className="size-1.5 rounded-full bg-accent/45" />
            <span className="size-1 rounded-full bg-accent/25" />
          </div>
          <h2 className="max-w-[18ch] text-balance font-display text-title font-bold">
            You don&apos;t learn a script by reading about it.
          </h2>

        <div className="mx-auto aspect-square w-full max-w-72 sm:max-w-80 lg:max-w-100">
          <img 
          className="w-full h-full  object-contain"
          src={creativeDrawing} alt="creative-drawing" />
        </div>

        </div>



        <div>
          <p className="max-w-prose text-lead text-muted-foreground">
            Most courses begin with lessons. Hiwar begins with a letter. You
            write it, hear it, and try again until the shape and the sound stay
            with you.
          </p>

          <dl className="mt-8 divide-y divide-border border-y border-border">
            {principles.map(([term, description]) => (
              <div key={term} className="flex gap-4 py-4">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <dt className="w-16 shrink-0 font-medium">{term}</dt>
                <dd className="text-muted-foreground">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
