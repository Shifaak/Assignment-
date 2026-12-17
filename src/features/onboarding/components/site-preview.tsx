import { BadgeCheck, ChevronDown, Image as ImageIcon, Pin, Send } from "lucide-react";
import type { CSSProperties } from "react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { COLOR_OPTIONS, FONT_OPTIONS } from "../constants";
import { previewSite as site } from "../mocks/site-preview";
import type { SiteSettings } from "../schemas/onboarding.schema";

interface SitePreviewProps extends SiteSettings {
  name: string;
  username: string;
}

const accentButton =
  "rounded-sm bg-(--accent) font-semibold text-content-inverse transition-colors duration-300";

const Tile = ({ className, children }: { className?: string; children?: React.ReactNode }) => (
  <div className={cn("text-content-secondary bg-preview-tile grid place-items-center", className)}>
    {children ?? <ImageIcon className="size-4" aria-hidden />}
  </div>
);

function MediaGrid({ layout }: { layout: "mosaic" | "trio" }) {
  const mosaic = layout === "mosaic";
  return (
    <div
      className={cn(
        "grid aspect-[1.6] gap-0.5 overflow-hidden rounded-md",
        mosaic ? "grid-cols-[2fr_1fr_1fr]" : "grid-cols-2",
      )}
    >
      <Tile className={mosaic ? "row-span-2" : "row-span-2"} />
      {mosaic ? (
        <>
          <Tile />
          <Tile />
          <Tile />
          <Tile className="text-content-inverse bg-preview-tile-strong">+3</Tile>
        </>
      ) : (
        <>
          <Tile />
          <Tile />
        </>
      )}
    </div>
  );
}

function ProfileColumn({ name }: { name: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="bg-surface-muted overflow-hidden rounded-lg pb-3">
        <div className="bg-cover-sunset h-32 @2xl:h-40" />
        <div className="-mt-9 flex flex-col items-center gap-1 px-3 text-center">
          <Avatar className="size-18 ring-3 ring-(--accent) transition-shadow duration-300" />
          <p className="text-small flex items-center gap-1 font-semibold">
            {name || "Your name"}
            <BadgeCheck className="text-content-secondary size-3.5" aria-hidden />
          </p>
          <p className="text-caption text-content-secondary">{site.bio}</p>
          <div className="text-caption mt-1 grid w-full grid-cols-2 gap-2">
            <span className={cn(accentButton, "py-2")}>Send Enquiry</span>
            <span className="bg-surface flex items-center justify-center gap-1 rounded-sm py-2 font-medium">
              Connect <ChevronDown className="size-3" aria-hidden />
            </span>
          </div>
        </div>
      </div>
      <div className="bg-surface-muted rounded-lg p-3">
        <p className="text-small mb-2 font-semibold">Highlights</p>
        <div className="flex gap-3 overflow-hidden">
          {site.highlights.map((h) => (
            <span
              key={h}
              className="text-content-secondary text-micro flex shrink-0 flex-col items-center gap-1"
            >
              <span className="bg-surface size-11 rounded-md" />
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeedColumn() {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="text-caption flex gap-2 font-medium">
        {site.filters.map((f, i) => (
          <span
            key={f}
            className={cn(
              "rounded-full border px-3 py-1",
              i === 0 && "border-action bg-action text-content-inverse",
            )}
          >
            {f}
          </span>
        ))}
      </div>
      <p className="text-caption font-medium">Recent</p>
      {site.posts.map((post) => (
        <article key={post.id} className="flex flex-col gap-2 border-b pb-3 last:border-0">
          <p className="text-content-secondary text-tiny flex items-center gap-1.5">
            {"pinned" in post && (
              <span className="flex items-center gap-1">
                <Pin className="size-3" aria-hidden />
                Pinned
              </span>
            )}
            <span>{post.age}</span>
          </p>
          {"layout" in post && <MediaGrid layout={post.layout} />}
          <p className="text-caption">{post.caption}</p>
        </article>
      ))}
    </div>
  );
}

function SidebarColumn() {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-content-inverse bg-accent-fade flex min-h-44 flex-col justify-end gap-2 rounded-lg p-3 transition-colors duration-300 @2xl:aspect-[1.15]">
        <span className="bg-on-dark-fill text-micro w-fit rounded-full px-2 py-0.5 font-semibold tracking-wide uppercase">
          Upcoming event
        </span>
        <p className="text-small leading-snug font-semibold">{site.event.title}</p>
        <p className="text-micro opacity-80">{site.event.date}</p>
        <span className="bg-surface text-caption text-content w-fit rounded-sm px-3 py-1.5 font-semibold">
          Set Reminder
        </span>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-small font-semibold">Subscriptions</p>
        <span className="text-caption font-medium">View all ›</span>
      </div>
      {site.plans.map((plan) => (
        <div key={plan.name} className="bg-surface-muted flex flex-col gap-1.5 rounded-lg p-3">
          <p className="text-caption font-semibold">{plan.name}</p>
          <p className="text-subheading font-semibold">
            ₹{plan.price}
            <span className="text-caption text-content-secondary font-normal"> /mo</span>
          </p>
          <p className="text-content-secondary text-tiny">{plan.perks}</p>
          <span className={cn(accentButton, "text-caption mt-1 py-2 text-center")}>Subscribe</span>
        </div>
      ))}
    </div>
  );
}

export function SitePreview({ color, font, name, username }: SitePreviewProps) {
  const accent = COLOR_OPTIONS.find((c) => c.value === color)!.color;
  const family = FONT_OPTIONS.find((f) => f.value === font)!.family;

  return (
    <div
      role="img"
      aria-label={`Preview of creators.app/${username}`}
      style={{ "--accent": accent, fontFamily: family } as CSSProperties}
      className="bg-surface @container overflow-hidden rounded-lg border shadow-md"
    >
      <div className="bg-surface-muted flex items-center gap-2 border-b px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="bg-border size-2.5 rounded-full" />
          ))}
        </span>
        <span className="bg-surface text-caption text-content-secondary truncate rounded-full px-3 py-1">
          creators.app/{username}
        </span>
      </div>
      <div className="text-caption flex items-center justify-between border-b px-4 py-2.5">
        <span className="flex gap-4 font-semibold">
          <span className="border-content border-b-2 pb-1">Home</span>
          <span className="text-content-secondary">Exclusive</span>
        </span>
        <span className="flex items-center gap-3">
          <span className="font-medium">Log In</span>
          <span className={cn(accentButton, "px-3 py-1.5")}>Join</span>
          <Send className="text-content-secondary size-4" aria-hidden />
        </span>
      </div>
      <div className="grid gap-4 p-4 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)]">
        <ProfileColumn name={name} />
        <FeedColumn />
        <SidebarColumn />
      </div>
    </div>
  );
}
