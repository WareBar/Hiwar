import { Link } from "react-router-dom";
import UserProfile from "@/components/user-profile";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import Hero from "./Hero";
import Purpose from "./Purpose";
import WhatItDoes from "./WhatItDoes";
import Features from "./Features";
import Testimonials from "./Testimonials";
import FinalCta from "./FinalCta";
import Footer from "./Footer";

export default function LandingPage() {
  const { user, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-gutter">
          <Link to="/" className="flex items-baseline gap-3" aria-label="Hiwar home">
            <span lang="ar" dir="rtl" className="font-arabic text-2xl leading-none">
              حوار
            </span>
            <span className="text-sm text-muted-foreground">Hiwar</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            {isLoading ? (
              <span className="px-2 text-sm text-muted-foreground">Loading…</span>
            ) : user ? (
              <UserProfile user={user} />
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild size="sm" className="hidden sm:inline-flex">
                  <Link to="/signup">Start learning</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main">
        <Hero />
        <Purpose />
        <WhatItDoes />
        <Features />
        <Testimonials />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
