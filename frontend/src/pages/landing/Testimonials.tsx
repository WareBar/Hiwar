import Testimonial from "./Testimonial";

const placeholders = [
  {
    quote: "The flow is quite nice, i like the approach of teaching arabic",
    name: "Barry",
    detail: "Long time customer",
    className: "md:col-span-6",
  },
  {
    quote: "The flow is quite nice, i like the approach of teaching arabic",
    name: "Barry",
    detail: "Long time customer",
    className: "md:col-span-5 md:col-start-8 md:mt-12",
  },
  {
    quote: "The flow is quite nice, i like the approach of teaching arabic",
    name: "Barry",
    detail: "Long time customer",
    className: "md:col-span-6 md:col-start-3",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-gutter py-section">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-title font-bold">What learners say</h2>
          <p className="max-w-md text-sm text-muted-foreground">
            These are placeholders. Replace them with real learner feedback
            before launch.
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-12">
          {placeholders.map((item) => (
            <Testimonial
              key={item.quote}
              quote={item.quote}
              name={item.name}
              detail={item.detail}
              placeholder
              className={item.className}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
