import { Link } from "react-router-dom";

const explore = [
  { label: "What it does", href: "#what" },
  { label: "Features", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto w-full max-w-6xl px-gutter py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-baseline gap-3" aria-label="Hiwar home">
              <span lang="ar" dir="rtl" className="font-arabic text-2xl leading-none">
                حوار
              </span>
              <span className="text-sm text-muted-foreground">Hiwar</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Learn Arabic by writing and speaking, one letter at a time.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="text-sm font-medium">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {explore.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <h2 className="text-sm font-medium">Account</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/signup" className="hover:text-foreground">
                  Start learning
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-foreground">
                  Log in
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Hiwar</p>
          <p>Terms and privacy policy coming soon.</p>
        </div>
      </div>
    </footer>
  );
}
