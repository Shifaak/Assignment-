import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Handshake,
  Home,
  Images,
  MessageCircle,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Home", href: "/dashboard", icon: Home },
      { label: "Bookings", href: "/bookings", icon: CalendarDays },
      { label: "Messages", href: "/messages", icon: MessageCircle },
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Main",
    items: [
      { label: "Brands & Work", href: "/brands-work", icon: Handshake, badge: 3 },
      { label: "DM Automation", href: "/dm-automation", icon: Zap },
      { label: "Scheduling Posts", href: "/scheduling-posts", icon: Images },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Wallet & Earnings", href: "/wallet-earnings", icon: Wallet },
      { label: "Learn & Earn", href: "/learn-earn", icon: BookOpen },
    ],
  },
];

const BUILT_ROUTES = ["/dashboard", "/bookings"];

export const PLACEHOLDER_SECTIONS = NAV_GROUPS.flatMap((g) => g.items)
  .filter((item) => !BUILT_ROUTES.includes(item.href))
  .map((item) => ({ slug: item.href.slice(1), title: item.label }));
