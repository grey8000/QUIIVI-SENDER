import type { TeamMember } from "@/lib/types";
import { daysAgo, hoursAgo, minutesAgo } from "@/lib/mock/clock";
import { account } from "@/lib/mock/account";

/**
 * Équipe du compte. Le premier membre est le titulaire du compte : son rôle
 * est verrouillé côté interface, une plateforme ne laisse jamais un
 * propriétaire se rétrograder tout seul.
 */
export const team: TeamMember[] = [
  {
    id: "usr_camille",
    name: account.name,
    email: account.email,
    initials: account.initials,
    role: "owner",
    status: "active",
    lastActiveAt: minutesAgo(2),
    joinedAt: daysAgo(214),
  },
  {
    id: "usr_lucas",
    name: "Lucas Berthier",
    email: "lucas@maisonriviere.fr",
    initials: "LB",
    role: "admin",
    status: "active",
    lastActiveAt: hoursAgo(3),
    joinedAt: daysAgo(180),
  },
  {
    id: "usr_anais",
    name: "Anaïs Fournet",
    email: "anais@maisonriviere.fr",
    initials: "AF",
    role: "member",
    status: "active",
    lastActiveAt: hoursAgo(26),
    joinedAt: daysAgo(96),
  },
  {
    id: "usr_marc",
    name: "Marc Delaunay",
    email: "marc@maisonriviere.fr",
    initials: "MD",
    role: "member",
    status: "active",
    lastActiveAt: daysAgo(6),
    joinedAt: daysAgo(51),
  },
  {
    id: "usr_sofia",
    name: "Sofia Ricci",
    email: "sofia@maisonriviere.fr",
    initials: "SR",
    role: "member",
    status: "invited",
    joinedAt: daysAgo(2),
  },
];

export const teamStats = {
  total: team.length,
  active: team.filter((member) => member.status === "active").length,
  invited: team.filter((member) => member.status === "invited").length,
};
