import { z } from "zod";

export const SITE_COLORS = ["purple", "charcoal", "orange", "red"] as const;
export const SITE_FONTS = ["geist", "figtree", "dm-sans", "urbanist"] as const;

const nameSchema = z.string().trim().min(1, "Required").max(40, "Max 40 characters");

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Use at least 3 characters")
  .max(20, "Use at most 20 characters")
  .regex(/^[a-z0-9._]+$/, "Only letters, numbers, . and _");

export const profileSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  username: usernameSchema,
});

export const siteSettingsSchema = z.object({
  color: z.enum(SITE_COLORS).default("purple"),
  font: z.enum(SITE_FONTS).default("geist"),
});

export type ProfileValues = z.infer<typeof profileSchema>;
export type SiteSettings = z.infer<typeof siteSettingsSchema>;
export type SiteColor = SiteSettings["color"];
export type SiteFont = SiteSettings["font"];

export const AVATAR = {
  maxBytes: 5 * 1024 * 1024,
  minSize: 300,
  types: ["image/png", "image/jpeg"],
} as const;
