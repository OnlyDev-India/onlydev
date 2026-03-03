import { LINKS } from "@/lib/constants";
import type { LucideIcon } from "lucide-react";
import { Store, User, Settings as SettingsIcon } from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const mainNavLinks: NavItem[] = [
  { title: "My stores", href: LINKS.DASHBOARD, icon: Store },
];

export const accountNavLinks: NavItem[] = [
  { title: "Profile", href: LINKS.PROFILE, icon: User },
  { title: "Account", href: LINKS.ACCOUNT_SETTINGS, icon: SettingsIcon },
];

export const allNavLinks: NavItem[] = [...mainNavLinks, ...accountNavLinks];
