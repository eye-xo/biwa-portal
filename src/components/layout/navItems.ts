import {
  Bell,
  BookUser,
  Home,
  type LucideIcon,
  MessagesSquare,
  Settings,
  Sparkles,
  User,
  UserPlus,
  Users2,
} from "lucide-react";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  /** Match nested routes (e.g. /slips/new/referral highlights Slips). */
  match?: string;
}

/** Primary navigation — the 5 bottom tabs / sidebar items (PRD §4). */
export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", to: "/", icon: Home },
  { label: "Slips", to: "/slips", icon: BookUser, match: "/slips" },
  { label: "Community", to: "/community", icon: MessagesSquare, match: "/community" },
  { label: "Visitors", to: "/visitors", icon: UserPlus, match: "/visitors" },
  { label: "Members", to: "/members", icon: Users2, match: "/members" },
];

/** Secondary "More" menu items. */
export const MORE_NAV: NavItem[] = [
  { label: "My Profile", to: "/profile", icon: User },
  { label: "Notifications", to: "/notifications", icon: Bell },
  { label: "Tips", to: "/tips", icon: Sparkles },
  { label: "Account Settings", to: "/settings", icon: Settings },
];
