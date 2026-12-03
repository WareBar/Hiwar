import { Mic, PenLine, RotateCcw, TrendingUp } from "lucide-react";

const features = [
  {
    icon: PenLine,
    title: "Writing practice",
    description:
      "Draw letters and words on screen. Each try gets a score, stroke feedback, and one tip.",
  },
  {
    icon: Mic,
    title: "Pronunciation practice",
    description:
      "Listen to a reference, record yourself, and see how your voice compares.",
  },
  {
    icon: TrendingUp,
    title: "Progress",
    description:
      "Accuracy per letter, score trends, and streaks, saved to your account.",
  },
  {
    icon: RotateCcw,
    title: "Review queue",
    description:
      "Items you miss return sooner, so practice follows what needs work.",
  },
];

const comingSoon = ["AI conversation", "Air writing"];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-gutter py-section">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[18ch] text-balance font-display text-title font-bold">
            Practice, not a curriculum.
          </h2>
          <p className="max-w-sm text-muted-foreground">
            Four tools that share one history, so every try counts toward the
            next one.
          </p>
        </div>

        <ul className="mt-10 divide-y divide-border border-y border-border">
          {features.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group grid grid-cols-[auto_1fr] gap-4 py-6 sm:gap-6"
            >
              <Icon
                aria-hidden="true"
                className="mt-1 size-5 text-accent transition-transform duration-300 group-hover:-rotate-6"
              />
              <div>
                <h3 className="font-display text-xl font-bold transition-colors duration-200 group-hover:text-accent">
                  {title}
                </h3>
                <p className="mt-1 max-w-prose text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-5 border border-dashed border-accent/50 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div aria-hidden="true" className="mb-3 flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-accent/60" />
              <span className="size-1.5 rounded-full bg-accent/35" />
              <span className="size-1 rounded-full bg-accent/20" />
            </div>
            <h3 className="font-display text-xl font-bold">Coming soon</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Two features still in development.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {comingSoon.map((item) => (
              <li
                key={item}
                className="rounded-pill border border-border px-3 py-1 text-sm text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
