import { ArrowUpRight, CalendarDays, Handshake } from "lucide-react";
import { GuardedLink } from "@/components/dashboard/navigation-guard";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { BOOKINGS_ROUTES } from "@/config/routes";

function HeroPreview() {
  return (
    <div aria-hidden className="relative hidden h-75 w-90 shrink-0 lg:block">
      {[420, 300, 180].map((size, i) => (
        <span
          key={size}
          className="border-on-dark-line absolute rounded-full border"
          style={{ width: size, height: size, left: [20, 80, 140][i], top: [-60, 0, 60][i] }}
        />
      ))}
      <div className="animate-step-in rounded-card bg-surface shadow-float absolute top-17.5 left-8.5 w-65 rotate-3 p-4">
        <div className="flex items-center gap-2">
          <span className="bg-surface-muted text-content text-nano grid size-6 place-items-center rounded-full font-semibold">
            P
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="text-compact text-action font-semibold">Priya Sharma</span>
            <span className="text-tiny text-content-secondary">Video · 30 min · Thu 4:00 PM</span>
          </span>
          <span className="text-compact text-action font-semibold">₹1,500</span>
        </div>
        <div className="text-compact mt-2.5 grid grid-cols-2 gap-1.5 font-semibold">
          <span className="rounded-button text-action border px-3.5 py-2 text-center">Decline</span>
          <span className="rounded-button bg-action text-content-inverse px-3.5 py-2 text-center">
            Accept
          </span>
        </div>
      </div>
      <span className="bg-surface text-tiny text-action shadow-float absolute top-52.5 left-37.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-semibold">
        <Handshake className="size-3" />
        Nike wants a collab call
      </span>
    </div>
  );
}

const STEP_TITLE = "text-lead font-semibold text-action";
const STEP_COPY = "text-small leading-5.25 text-content-secondary";
const STEP_NUMBER =
  "grid size-7.5 place-items-center rounded-sm bg-surface-muted text-compact font-semibold text-content";

/** First-time Bookings screen (C0), measured from Figma: 24px hero radius, 56×52 padding, 38px headline. */
export function FirstTimeIntro() {
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-1">
        <h1 className="text-heading-lg text-action font-semibold">Bookings</h1>
        <p className="text-small text-content-secondary">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      <section className="bg-action flex items-center gap-10 overflow-hidden rounded-3xl px-6 py-10 sm:px-14 sm:py-13">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-4.5">
          <p className="text-caption text-ink-muted/90 tracking-eyebrow font-semibold uppercase">
            Bookings · 1:1 calls
          </p>
          <h2 className="text-title text-content-inverse sm:text-hero max-w-lg font-semibold">
            Get paid for your time, and let brands come to you
          </h2>
          <p className="text-body text-ink-muted max-w-130 leading-6.25">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
            the hours and prices — and approve every request.
          </p>
          <GuardedLink
            href={BOOKINGS_ROUTES.settings}
            className="bg-surface text-medium text-action hover:bg-surface-muted inline-flex items-center justify-center gap-2 rounded-md px-5.5 py-3.5 font-semibold transition-colors"
          >
            Set up bookings
            <ArrowUpRight className="size-4" aria-hidden />
          </GuardedLink>
          <p className="text-compact text-ink-faint">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <HeroPreview />
      </section>

      <section
        aria-labelledby="get-started"
        className="bg-surface rounded-panel overflow-hidden border"
      >
        <div className="flex items-center gap-2.5 border-b px-7 py-4.5">
          <h2
            id="get-started"
            className="text-caption text-content-secondary tracking-steps font-semibold uppercase"
          >
            Get started · 2 steps
          </h2>
          <p className="text-caption text-content-secondary ml-auto flex items-center gap-2.5 font-medium">
            <span aria-hidden className="flex gap-1">
              <span className="bg-border h-1 w-7 rounded-xs" />
              <span className="bg-border h-1 w-7 rounded-xs" />
            </span>
            0 of 2 done
          </p>
        </div>
        <ol className="grid md:grid-cols-2">
          <li className="flex flex-col items-start gap-2.5 px-7 pt-6 pb-7 md:border-r">
            <span className={STEP_NUMBER}>1</span>
            <h3 className={STEP_TITLE}>Set your hours &amp; prices</h3>
            <p className={STEP_COPY}>
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <GuardedLink
              href={BOOKINGS_ROUTES.settings}
              className={buttonStyles({ size: "sm", className: "mt-1" })}
            >
              <CalendarDays className="size-3.5" aria-hidden />
              Set hours &amp; prices
            </GuardedLink>
          </li>
          <li className="flex flex-col items-start gap-2.5 border-t px-7 pt-6 pb-7 md:border-t-0">
            <span className={STEP_NUMBER}>2</span>
            <h3 className="text-lead text-action flex items-center gap-2 font-semibold">
              Let AI take brand calls <Badge>Optional</Badge>
            </h3>
            <p className={STEP_COPY}>
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a
              summary.
            </p>
          </li>
        </ol>
      </section>
    </div>
  );
}
