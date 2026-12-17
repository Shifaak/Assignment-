import type { SiteColor, SiteFont } from "./schemas/onboarding.schema";

export const COLOR_OPTIONS: readonly { value: SiteColor; label: string; color: string }[] = [
  { value: "purple", label: "Purple", color: "var(--color-site-purple)" },
  { value: "charcoal", label: "Charcoal", color: "var(--color-site-charcoal)" },
  { value: "orange", label: "Orange", color: "var(--color-site-orange)" },
  { value: "red", label: "Red", color: "var(--color-site-red)" },
];

export const FONT_OPTIONS: readonly { value: SiteFont; label: string; family: string }[] = [
  { value: "geist", label: "Geist", family: "var(--font-geist-sans)" },
  { value: "figtree", label: "Figtree", family: "var(--font-figtree)" },
  { value: "dm-sans", label: "DM Sans", family: "var(--font-dm-sans)" },
  { value: "urbanist", label: "Urbanist", family: "var(--font-urbanist)" },
];

export const WEBSITE_PERKS = [
  { icon: "image", text: "Post exclusive content for your subscribers" },
  { icon: "card", text: "Sell memberships & one-off unlocks" },
  { icon: "link", text: "Replace every other bio link with this one" },
] as const;
