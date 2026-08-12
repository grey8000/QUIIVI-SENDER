import type { ContactList } from "@/lib/types";
import { daysAgo } from "@/lib/mock/clock";

/**
 * Listes écrites à la main : ce sont des segments métier, pas des données
 * générées. Le nombre de membres se calcule depuis les contacts
 * (cf. `listSize` dans `contacts.ts`) pour ne jamais diverger.
 */
export const contactLists: ContactList[] = [
  {
    id: "list_vip",
    name: "Clients VIP",
    description: "Plus de 5 commandes sur les 12 derniers mois.",
    color: "bg-violet-500",
    createdAt: daysAgo(312),
  },
  {
    id: "list_newsletter",
    name: "Newsletter",
    description: "Inscrits aux actualités et aux offres du mois.",
    color: "bg-fuchsia-500",
    createdAt: daysAgo(287),
  },
  {
    id: "list_prospects",
    name: "Prospects",
    description: "Contacts collectés en boutique, jamais commandé.",
    color: "bg-amber-500",
    createdAt: daysAgo(154),
  },
  {
    id: "list_cart",
    name: "Paniers abandonnés",
    description: "Panier laissé en ligne il y a moins de 30 jours.",
    color: "bg-rose-500",
    createdAt: daysAgo(98),
  },
  {
    id: "list_lyon",
    name: "Boutique Lyon",
    description: "Clients rattachés au point de vente lyonnais.",
    color: "bg-emerald-500",
    createdAt: daysAgo(61),
  },
  {
    id: "list_beta",
    name: "Bêta-testeurs",
    description: "Volontaires pour tester les nouveautés avant tout le monde.",
    color: "bg-orange-500",
    createdAt: daysAgo(24),
  },
];

export function getContactList(id: string): ContactList | undefined {
  return contactLists.find((list) => list.id === id);
}
