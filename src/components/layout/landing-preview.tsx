import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { ROUTES } from "@/config/routes";

const SECTIONS = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"].map((label, i) => ({
  label,
  id: `section-${i + 1}`,
}));
const joinStyles = buttonStyles({ size: "md", className: "h-9 px-4 text-small" });

export function LandingPreview() {
  return (
    <div className="bg-surface-subtle flex min-h-dvh flex-col">
      <header className="bg-surface-muted/80 sticky top-0 z-40 flex items-center justify-between gap-4 border-b px-4 py-3 backdrop-blur-md sm:px-8">
        <span aria-label="Creators.app" className="bg-border h-5 w-24 rounded-xs" />
        <nav
          aria-label="Primary"
          className="text-small text-content-secondary hidden gap-6 md:flex"
        >
          {SECTIONS.map(({ label, id }) => (
            <a key={id} href={`#${id}`} className="hover:text-content transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link href={ROUTES.login} className="text-small font-medium hover:underline">
            Sign In
          </Link>
          <Link href={ROUTES.login} className={joinStyles}>
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-20 px-4 pt-14 pb-20 sm:pt-24">
        <section className="flex flex-col items-center gap-5 text-center">
          <p className="text-content-tertiary text-tiny tracking-widest uppercase">
            Placeholder eyebrow text
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Lo-Fi Dummy Headline Goes Here
          </h1>
          <p className="text-body text-content-secondary max-w-md">
            Placeholder supporting copy for the dummy landing page. This text stands in for real
            messaging until content is finalized.
          </p>
          <div className="flex gap-3">
            <Link href={ROUTES.login} className={joinStyles}>
              Get Started
            </Link>
            <span className="bg-surface text-small inline-flex h-9 items-center rounded-sm border px-4">
              Learn More
            </span>
          </div>
          <div className="text-small text-content-tertiary bg-placeholder-block mt-2 grid aspect-[2.2] w-full place-items-center tracking-wide uppercase">
            Image placeholder
          </div>
        </section>

        {SECTIONS.map(({ label, id }) => (
          <section key={id} id={id} className="flex w-full scroll-mt-24 flex-col gap-6">
            <h2 className="text-heading font-semibold">{label} section headline</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-surface flex flex-col gap-3 rounded-lg border p-4">
                  <div className="bg-placeholder-block aspect-video rounded-sm" />
                  <p className="text-small font-semibold">Placeholder card {n}</p>
                  <p className="text-caption text-content-secondary">
                    Supporting copy for this lo-fi block.
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="bg-action text-content-inverse flex w-full flex-col items-center gap-4 rounded-xl px-6 py-14 text-center">
          <h2 className="text-heading font-semibold">Ready to build your page?</h2>
          <Link href={ROUTES.login} className={buttonStyles({ variant: "light", size: "md" })}>
            Join as a Creator
          </Link>
        </section>
      </main>

      <footer className="text-caption text-content-tertiary border-t px-4 py-6 text-center">
        Placeholder footer
      </footer>
    </div>
  );
}
