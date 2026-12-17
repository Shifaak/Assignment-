# Creators.app

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind 4.
Built from the Figma file `direct-sales-flow` → page **assignment**.
Website link: https://assessment-chi-indol.vercel.app/ 

| Status | Flow                                                                                                                              |
| ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Done   | Landing page, auth (email / phone OTP / Google / Apple, password reset), onboarding (profile with photo crop, website customizer) |
| Done   | Bookings: requests, upcoming calls, call notifications, availability & pricing, past calls                                        |

## How to run

### Prerequisites

- Node.js **20.9 or newer** (developed on Node 22) and npm
- `openssl`, used once to generate the session secret

### 1. Install

```bash
git clone https://github.com/Shifaak/Assignment-.git
cd Assignment-
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
openssl rand -hex 32          # paste the output as SESSION_SECRET in .env.local
```

| Variable                    | Required | Purpose                                                      |
| --------------------------- | -------- | ------------------------------------------------------------ |
| `SESSION_SECRET`            | yes      | Signs session cookies (32+ characters)                       |
| `NEXT_PUBLIC_APP_URL`       | no       | Public site URL, default `http://localhost:3000`             |
| `MOCK_NEXT_CALL_IN_MINUTES` | no       | Mock only: minutes until the next call (`135`, `8`, or `-2`) |

### 3. Start

```bash
npm run dev                   # development → http://localhost:3000
```

```bash
npm run build && npm start    # production build
```

Log in with `existing@example.com` / `Password@123`, or sign up with any other email (see the mock credentials below).

### Scripts

| Script                    | What it does                                   |
| ------------------------- | ---------------------------------------------- |
| `dev`                     | Development server with Turbopack              |
| `build` / `start`         | Production build and server                    |
| `lint` / `lint:fix`       | ESLint                                         |
| `typecheck`               | TypeScript check                               |
| `format` / `format:check` | Prettier                                       |
| `analyze`                 | Bundle analyzer                                |
| `mock:reset`              | Deletes `.data/` so the mock data is re-seeded |

### Mock credentials

| Case             | Value                                                                |
| ---------------- | -------------------------------------------------------------------- |
| Existing account | `existing@example.com` / `Password@123` → goes straight to dashboard |
| New account      | any other email + a strong password → onboarding                     |
| Phone OTP        | any `[6-9]xxxxxxxxx` number, code `123456`                           |
| Taken usernames  | `admin`, `creators`, `support`, `priya`, `aanya`, `existing`         |
| Social           | creates a mock new user → onboarding                                 |

Mock data lives in memory (`src/server/db/*`) and is mirrored to `.data/*.json` (gitignored), so it survives dev-server restarts and existing session cookies stay valid. Run `npm run mock:reset` to start fresh.

## Bookings

Routes (all behind login + finished onboarding): `/dashboard` · `/bookings` · `/bookings/settings` (availability & pricing) · `/bookings/past` · `/call/[id]`.
Other sidebar items open a "Coming soon" page.

| Figma frame(s)                                                   | Where                                                                                         |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| C0 first-time intro                                              | `features/bookings/components/first-time-intro.tsx` (shown until availability is first saved) |
| C1 landing, C32 after decline, C36 decline modal, C23 side panel | `bookings-dashboard.tsx`, `request-card.tsx`, `decline-dialog.tsx`, `call-details-sheet.tsx`  |
| C48 join window, C50 call started, C49 cancel all                | `upcoming-row.tsx`, `next-call-card.tsx`, `upcoming-list.tsx`                                 |
| C51 / C51b notifications (any page)                              | `call-notifications.tsx`, mounted in the dashboard shell                                      |
| C5, C25, C26/C26b, C27, C40/C40b, C41, C42                       | `features/availability/components/*`                                                          |

Call phase logic lives in `lib/call-phase.ts`: more than 10 min away = scheduled, within 10 min = join window, after the start time = live.
To see each state, set `MOCK_NEXT_CALL_IN_MINUTES` (135 / 8 / -2), run `npm run mock:reset`, and restart `npm run dev`.

Decisions to confirm with design:

- The UX notes disagree on when the "call coming up" notification appears (10 min in the frame title, 30 min in one note). It is one constant, `NOTIFY_BEFORE_MINUTES`.
- No Figma frame for: the Pricing tab, the Brands tab contents, the ⋯ menu items (View details / Cancel call), the cancel confirmations, Past calls, the call lobby. They are minimal versions in the same style.
- Unsaved changes are guarded for in-app links (via `GuardedLink`) and for tab close / reload (`beforeunload`). The browser Back button can't be intercepted by the App Router.

## Structure

```
src/
├── app/                    routes only (thin pages) + API route handlers
│   ├── (dashboard)/        authenticated shell: dashboard, bookings, call, coming-soon sections
│   ├── api/                mock backend, one route handler per endpoint
│   └── login/ onboarding/
├── features/<domain>/      auth · onboarding · bookings · availability
│   ├── api/                typed client calls (the only place that knows URLs)
│   ├── components/ hooks/ lib/ schemas/ constants.ts types.ts mocks/
├── components/
│   ├── ui/                 design-system primitives (see below)
│   ├── dashboard/          shell, sidebar, page header, navigation guard
│   └── layout/             landing page, auth shell
├── server/                 server-only: session, route helper, rate limit, mock repositories
├── config/                 env, routes, navigation, site, fonts
├── hooks/ lib/ providers/
├── styles/tokens.css       every design token
└── proxy.ts                optimistic auth redirects
```

Rules: `features/*` never import each other's internals; client code can't import `@/server/*` (ESLint-enforced);
pages stay thin and compose feature components.

## Figma measurements

Dashboard components use the exact Figma values, taken from the design context: 13/14px body text (15px names, 11px chips, 10px date labels),
10px button corners with padding-based sizes (`sm` 14×8 at 13px, `md` 18×11 at 14px), 14px card corners, 18px modal corners, 12px toast.
They live in `src/styles/tokens.css` (`text-compact`, `text-medium`, `rounded-card`, `rounded-button`, `rounded-modal`, …) so nothing is hard-coded in components.

## Design tokens

All tokens are in [`src/styles/tokens.css`](src/styles/tokens.css) (Tailwind `@theme`), taken from Figma variables.
Change a value there and the whole app follows.

- Colours:
  - UI: `surface*`, `border*`, `content*` (text), `action*`, `ink-*` (dark cards), `danger` / `warning` / `success`, `stat-*`
  - Website preview: `site-*` (creator accent choices), `preview-*`, `cover-*`
- Type: `nano 9` · `micro 10` · `tiny 11` · `caption 12` · `note 12/17` · `compact 13` · `small 14` · `medium 15` · `body 16` · `lead 17` · `title 19` · `subheading 20` · `heading 24` · `heading-lg 28` · `hero 38`. The font is Geist.
- Radius: `checkbox 5` · `chip-sm 6` · `stat 7` · `sm 8` · `button 10` · `md 12` · `card 14` · `modal 18` · `panel 20`
- Letter-spacing: `tracking-label | date | overline | steps | eyebrow`
- Shadow: `sm · md · lg · notification · float`
- Motion: `animate-step-in | fade-in | shake | dialog-in/out | sheet-in/out | toast-in`, all switched off under `prefers-reduced-motion`.
- Gradients: `bg-cover-sunset` and `bg-accent-fade` are utilities in `globals.css` built from tokens.

Components contain no hex colours or raw palette classes; add a token instead. The only literal is the browser `themeColor` in `config/site.ts`, because metadata can't read CSS variables.

## Reusable components (`components/ui`)

| Component                                                                                                      | Notes                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button` / `buttonStyles`                                                                                      | Variants `primary`, `secondary`, `danger`, `light`, `brand`, `ghost`, `link`. Sizes `sm` (14×8, 13px), `md` (18×11, 14px), `lg` (auth). A loading button keeps its colours, and hover never applies to disabled buttons.   |
| `Select`                                                                                                       | Radix Select in the app's style. Variants `filled` (booking rules), `outlined` (time zone), `compact` (time pickers). Supports disabled options with hints ("In use") and a footer note. Replaces every native `<select>`. |
| `Dialog`, `ConfirmDialog`, `Sheet`, `Popover`, `DropdownMenu`                                                  | Radix, focus-trapped, animated                                                                                                                                                                                             |
| `Input`, `PasswordInput`, `OtpInput`, `Textarea`, `Checkbox`, `ChoiceGroup`                                    | Accessible form controls with shared `FieldMessage` errors                                                                                                                                                                 |
| `Card`                                                                                                         | `elevated` (auth) and `outline` (dashboard)                                                                                                                                                                                |
| `Badge` · `Avatar` · `SegmentedTabs` · `Skeleton` · `EmptyState` · `ErrorState` · `Alert` · `Spinner` · `Logo` |                                                                                                                                                                                                                            |
| Toasts                                                                                                         | `notify.success/error` in `lib/notify.tsx`. Matches the Figma toast: 12px radius, sized to its content, centred 32px above the bottom.                                                                                     |

Shared hooks: `useCopyToClipboard`, `useDebouncedValue`, `useCountdown`, `useZodField`.

## Auth flow

`/login` is one client state machine (`useAuthFlow`) with animated steps, so the email/phone never enters the URL:

```
identify ─ email exists ─▶ login ─▶ (forgot ─▶ forgot-sent)
         ├ email new ────▶ signup ─▶ /onboarding/profile ─▶ /onboarding/website ─▶ /dashboard
         └ phone ────────▶ otp ────▶ (existing → /dashboard, new → onboarding)
```

Existing, fully-onboarded users skip profile + website (per Figma dev note). The server decides `next` and the
client just follows it.

Every Figma frame in the _assignment → Creator Registration & Login_ section is covered, including the fallback row:
invalid email/phone, wrong password, weak password, wrong/expired/locked OTP with resend timer, profile photo required,
username taken (live availability + "Try:" suggestions), invalid / too-large / too-small image, crop modal, **Upload failed**
modal with retry, network error, rate limited, expired session, loading skeletons, 404 and error boundaries.

The landing page (`/`) and the website preview (`features/onboarding/components/site-preview.tsx`, mock content in `features/onboarding/mocks/`) follow the Figma frames; cover and avatar images are placeholders until real assets exist.

The auth card sits over a blurred copy of the lo-fi landing page (`components/layout/landing-preview.tsx`), as in the design.
A profile photo is required before Continue enables (enforced server-side too).

## Swapping the mock for a real API

1. Delete `src/app/api/*`, `src/server/db`, `src/server/auth/password.ts` when the real backend is ready.
2. Point `api()` in [`src/lib/api-client.ts`](src/lib/api-client.ts) at the backend base URL.
3. Keep the contract: success `{ data }`, failure `{ error: { code, message, fields? } }`.

Components only call `features/*/api/*.api.ts`, so nothing else changes. Endpoints:
`POST /auth/{identify,login,register,otp/send,otp/verify,password-reset,social,logout}` ·
`POST /onboarding/{profile,avatar,website}` · `GET /onboarding/username?username=`.

## Security

- Session: HMAC-signed, `httpOnly`, `SameSite=Lax`, `Secure` + `__Host-` prefix in production, 7-day expiry.
- Passwords hashed (scrypt in the mock; use argon2/bcrypt for real), constant-time compare, dummy hash for unknown users.
- Every API route: same-origin check (CSRF), zod validation, body-size cap, per-IP rate limit (in-memory → use Redis in production), generic 500s.
- Password reset never reveals whether an account exists. `identify` does (required by the design) and is rate limited.
- Avatar upload: type, size and magic-byte checks.
- Headers: CSP, HSTS, `X-Frame-Options: DENY`, nosniff, referrer and permissions policies (`next.config.ts`).
  CSP allows inline scripts because nonces would force every page dynamic; tighten with a proxy nonce if you drop Cache Components.
- Auth gates: `proxy.ts` (cheap cookie check) + `requireUser()` in server components (real check, step-aware).
- Server code can't leak into client bundles (ESLint `no-restricted-imports`).

## Performance

Static shell + streamed user data (Partial Prerendering) · fonts self-hosted via `next/font`, extra website fonts loaded only on
`/onboarding` · crop dialog (`react-easy-crop`) lazy-loaded · zero animation libraries (CSS only) · icons tree-shaken.

## Notes

- Dashboard redirects for users who haven't finished onboarding happen during streaming, so the HTTP status is 200 rather than 307.
- Safari doesn't accept `Secure` cookies on `http://localhost` in production mode; use `npm run dev` locally.
- A hydration warning about `cz-shortcut-listen` comes from a browser extension, not the app. `<body>` has `suppressHydrationWarning` for that.
