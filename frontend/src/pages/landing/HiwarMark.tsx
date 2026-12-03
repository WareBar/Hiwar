import { cn } from "@/lib/utils";
import Rosette from "./Rosette";

type HiwarMarkProps = {
  className?: string;
};

const letters = [
  ["ا", "alif"], ["ب", "ba"], ["ت", "ta"], ["ث", "tha"], ["ج", "jim"], ["ح", "ḥa"], ["خ", "kha"],
  ["د", "dal"], ["ذ", "dhal"], ["ر", "ra"], ["ز", "zay"], ["س", "sin"], ["ش", "shin"], ["ص", "ṣad"],
  ["ض", "ḍad"], ["ط", "ṭa"], ["ظ", "ẓa"], ["ع", "ʿayn"], ["غ", "ghayn"], ["ف", "fa"], ["ق", "qaf"],
  ["ك", "kaf"], ["ل", "lam"], ["م", "mim"], ["ن", "nun"], ["ه", "ha"], ["و", "waw"], ["ي", "ya"],
] as const;

// The letters that spell حوار
const highlighted = new Set<string>(["ح", "و", "ا", "ر"]);

export default function HiwarMark({ className }: HiwarMarkProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[34rem]", className)}>
      <div className="overflow-hidden border border-border">
        {/* Arch and wordmark */}
        <div className="relative aspect-[5/4] overflow-hidden">
          <Rosette className="animate-ornament absolute left-1/2 top-1/2 w-[110%] -translate-x-1/2 -translate-y-1/2 text-accent/15" />

          <svg
            viewBox="0 0 500 400"
            className="absolute inset-0 h-full w-full text-border"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="arch-stroke"
              d="M250 28C170 92 104 150 104 232V376H396V232C396 150 330 92 250 28"
              stroke="currentColor"
              strokeWidth="1.5"
              pathLength={1}
            />
            <path
              d="M250 70C190 122 134 170 134 244V352H366V244C366 170 310 122 250 70"
              stroke="currentColor"
              strokeWidth="0.75"
              opacity="0.5"
            />
            {/* Side lines that carry the extra width */}
            <path
              d="M24 376H104M396 376H476M48 352H134M366 352H452"
              stroke="currentColor"
              strokeWidth="0.75"
              opacity="0.5"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pb-4 pt-12 text-center">
            <span
              lang="ar"
              dir="rtl"
              className="ink-reveal font-mark text-mark font-bold leading-none text-foreground"
            >
              حوار
            </span>
            <svg
              viewBox="0 0 220 34"
              className="mt-2 w-[42%] text-accent"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="swash-stroke"
                d="M208 10C168 26 88 30 20 16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={1}
              />
              <circle className="swash-dot" cx="20" cy="16" r="4" fill="currentColor" />
            </svg>
            <span className="sr-only">Hiwar means dialogue.</span>
          </div>
        </div>

        {/* Alphabet, read right to left */}
        <ul
          dir="rtl"
          aria-label="The 28 letters of the Arabic alphabet"
          className="grid grid-cols-7 gap-px border-t border-border bg-border"
        >
          {letters.map(([letter, name]) => (
            <li
              key={letter}
              className={cn(
                "flex flex-col items-center gap-1 bg-card py-2.5 transition-colors hover:bg-accent/10",
                highlighted.has(letter) && "bg-[linear-gradient(hsl(var(--accent)/0.12),hsl(var(--accent)/0.12))]",
              )}
            >
              <span
                lang="ar"
                className={cn(
                  "flex h-8 items-center font-arabic text-2xl leading-none text-foreground",
                  highlighted.has(letter) && "font-bold text-accent",
                )}
              >
                {letter}
              </span>
              <span dir="ltr" className="text-[0.625rem] leading-none text-muted-foreground">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
        <span lang="ar" dir="rtl" className="font-arabic">
          حوار
        </span>
        <span aria-hidden="true">·</span>
        <span>dialogue</span>
      </p>
    </div>
  );
}
