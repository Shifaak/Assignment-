"use client";

import { useMutation } from "@tanstack/react-query";
import { CreditCard, Image, Link2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { errorMessage } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import { onboardingApi } from "../api/onboarding.api";
import { COLOR_OPTIONS, FONT_OPTIONS, WEBSITE_PERKS } from "../constants";
import type { SiteSettings } from "../schemas/onboarding.schema";
import { SitePreview } from "./site-preview";

const PERK_ICONS = { image: Image, card: CreditCard, link: Link2 };

export function WebsiteCustomizer({ name, username }: { name: string; username: string }) {
  const router = useRouter();
  const [settings, setSettings] = useState<SiteSettings>({ color: "purple", font: "geist" });
  const mutation = useMutation({
    mutationFn: onboardingApi.saveWebsite,
    onSuccess: ({ next }) => router.replace(next),
  });
  const set =
    <K extends keyof SiteSettings>(key: K) =>
    (value: SiteSettings[K]) =>
      setSettings((s) => ({ ...s, [key]: value }));
  const pendingAction = mutation.isPending
    ? Object.keys(mutation.variables ?? {}).length
      ? "save"
      : "skip"
    : null;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
      <header className="text-center">
        <h1 className="text-heading font-semibold">Here&apos;s your website</h1>
        <p className="text-small text-content-secondary">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <SitePreview {...settings} name={name} username={username} />
        <div className="flex flex-col gap-4">
          <Card variant="outline" className="flex flex-col gap-6 p-6">
            <div>
              <h2 className="text-body font-semibold">Make it yours</h2>
              <p className="text-small text-content-secondary">
                Pick a look for your site. You can change this anytime.
              </p>
            </div>
            <ChoiceGroup
              label="Color"
              name="color"
              value={settings.color}
              options={COLOR_OPTIONS}
              onChange={set("color")}
              className="flex gap-4"
              renderOption={(option, checked) => (
                <span className="text-caption text-content-secondary flex w-14 flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-full border-2 transition-colors",
                      checked ? "border-content" : "border-transparent",
                    )}
                  >
                    <span
                      className="size-7 rounded-full"
                      style={{
                        background: COLOR_OPTIONS.find((c) => c.value === option.value)!.color,
                      }}
                    />
                  </span>
                  {option.label}
                </span>
              )}
            />
            <ChoiceGroup
              label="Font"
              name="font"
              value={settings.font}
              options={FONT_OPTIONS}
              onChange={set("font")}
              className="flex flex-col gap-2"
              renderOption={({ label, value }, checked) => (
                <span
                  style={{ fontFamily: FONT_OPTIONS.find((f) => f.value === value)!.family }}
                  className={cn(
                    "text-small flex h-11 items-center gap-3 rounded-sm border px-4 transition-colors",
                    checked
                      ? "border-content bg-surface-muted"
                      : "bg-surface-subtle hover:bg-surface-muted",
                  )}
                >
                  <span className="text-content-secondary">Aa</span>
                  {label}
                </span>
              )}
            />
          </Card>
          <Card variant="outline" className="flex flex-col gap-3 p-6">
            {WEBSITE_PERKS.map(({ icon, text }) => {
              const Icon = PERK_ICONS[icon];
              return (
                <p key={text} className="text-small text-content-secondary flex items-center gap-3">
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {text}
                </p>
              );
            })}
          </Card>
        </div>
      </div>

      {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          variant="brand"
          loading={pendingAction === "save"}
          disabled={mutation.isPending}
          onClick={() => mutation.mutate(settings)}
        >
          Complete Building the Website
        </Button>
        <Button
          variant="secondary"
          loading={pendingAction === "skip"}
          disabled={mutation.isPending}
          onClick={() => mutation.mutate({})}
        >
          Skip to Dashboard
        </Button>
      </div>
    </div>
  );
}
