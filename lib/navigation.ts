import {
  Contact,
  FileText,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Layers,
  Megaphone,
  MessageSquare,
  Send,
  TerminalSquare,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

export interface NavItem {
  href: string;
  icon: LucideIcon;
  label: (d: Dictionary) => string;
  /** Clé du compteur affiché à droite du libellé. */
  badge?: "unread";
}

export interface NavGroup {
  title?: (d: Dictionary) => string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    items: [
      {
        href: "/dashboard",
        icon: LayoutDashboard,
        label: (d) => d.dash.nav.overview,
      },
    ],
  },
  {
    title: (d) => d.dash.nav.messaging,
    items: [
      { href: "/messages", icon: MessageSquare, label: (d) => d.dash.nav.messages },
      { href: "/inbox", icon: Inbox, label: (d) => d.dash.nav.inbox, badge: "unread" },
      { href: "/batches", icon: Layers, label: (d) => d.dash.nav.batches },
      { href: "/campaigns", icon: Megaphone, label: (d) => d.dash.nav.campaigns },
    ],
  },
  {
    title: (d) => d.dash.nav.audience,
    items: [
      { href: "/contacts", icon: Contact, label: (d) => d.dash.nav.contacts },
      { href: "/templates", icon: FileText, label: (d) => d.dash.nav.templates },
    ],
  },
  {
    title: (d) => d.dash.nav.developers,
    items: [
      { href: "/flows", icon: Send, label: (d) => d.dash.nav.flows },
      { href: "/api-keys", icon: KeyRound, label: (d) => d.dash.nav.apiKeys },
      { href: "/webhooks", icon: Webhook, label: (d) => d.dash.nav.webhooks },
      {
        href: "/playground",
        icon: TerminalSquare,
        label: (d) => d.dash.nav.playground,
      },
    ],
  },
];
