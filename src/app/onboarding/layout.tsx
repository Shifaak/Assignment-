import type { ReactNode } from "react";
import { siteFonts } from "@/config/fonts";

export const metadata = { robots: { index: false } };

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return <div className={`${siteFonts} flex flex-1 flex-col`}>{children}</div>;
}
