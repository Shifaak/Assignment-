import { env } from "./env";

export const siteConfig = {
  name: "Creators.app",
  description: "Your personal website and 1:1 calls, in one place.",
  url: env.NEXT_PUBLIC_APP_URL,
  /** Browser UI colour; mirrors `--color-surface` in styles/tokens.css. */
  themeColor: "#ffffff",
} as const;
