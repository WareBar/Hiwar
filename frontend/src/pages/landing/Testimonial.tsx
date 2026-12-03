import { cn } from "@/lib/utils";

export type TestimonialProps = {
  quote: string;
  name: string;
  detail: string;
  placeholder?: boolean;
  className?: string;
};

export default function Testimonial({
  quote,
  name,
  detail,
  placeholder = false,
  className,
}: TestimonialProps) {
  return (
    <figure className={cn("relative border-l border-border pl-5 sm:pl-6", className)}>
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-0 size-1.5 rounded-full bg-accent"
      />
      {placeholder ? (
        <span className="mb-3 inline-block rounded-pill border border-accent/40 px-2 py-0.5 text-xs text-accent">
          Placeholder muna
        </span>
      ) : null}
      <blockquote className="text-balance font-display text-xl leading-relaxed">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="font-medium">{name}</span>
        <span className="mt-0.5 block text-muted-foreground">{detail}</span>
      </figcaption>
    </figure>
  );
}
