import type { SavingSuggestion, Subscription } from "./types";
import { daysUntil, formatCurrency, toMonthly, toYearly } from "./utils";

interface Input { subscriptions: Subscription[]; currency: string; }

/**
 * Moteur de règles déterministe : aucune donnée inventée.
 * Les montants proviennent uniquement des abonnements saisis par l'utilisateur.
 */
export function buildSavingsSuggestions({ subscriptions, currency }: Input): SavingSuggestion[] {
  const active = subscriptions.filter((s) => s.status === "active");
  const out: SavingSuggestion[] = [];

  for (const s of active) {
    const lastUsed = s.last_used_at ? daysUntil(s.last_used_at) : null;
    if (lastUsed !== null && lastUsed <= -45) {
      const monthly = toMonthly(s.price, s.billing_cycle);
      out.push({
        id: `unused-${s.id}`,
        title: `${s.name} semble peu utilisé`,
        description: `Dernière utilisation déclarée il y a ${Math.abs(lastUsed)} jours. Si tu ne l'utilises plus, résilier économiserait ${formatCurrency(toYearly(s.price, s.billing_cycle), currency)} par an.`,
        monthly_saving: monthly,
        yearly_saving: monthly * 12,
        action_link: "/subscriptions",
        action_label: "Voir l'abonnement",
        origin: "rules"
      });
    }
  }

  const known = new Map<string, Subscription[]>();
  for (const s of active) {
    const key = s.name.trim().toLowerCase().replace(/\s+/g, " ");
    known.set(key, [...(known.get(key) ?? []), s]);
  }
  for (const group of Array.from(known.values())) {
    if (group.length > 1) {
      const sorted = [...group].sort((a, b) => toMonthly(a.price, a.billing_cycle) - toMonthly(b.price, b.billing_cycle));
      const duplicates = sorted.slice(1);
      const monthly = duplicates.reduce((acc, s) => acc + toMonthly(s.price, s.billing_cycle), 0);
      out.push({
        id: `duplicate-${group[0].id}`,
        title: `${group.length} abonnements « ${group[0].name} » en double`,
        description: `Plusieurs lignes actives portent le même nom. Vérifie s'il s'agit d'un doublon ou de plusieurs formules : garder la moins chère (${formatCurrency(toMonthly(sorted[0].price, sorted[0].billing_cycle), currency)}/mois) et supprimer les autres ferait économiser ${formatCurrency(monthly * 12, currency)} par an.`,
        monthly_saving: monthly,
        yearly_saving: monthly * 12,
        action_link: "/subscriptions",
        action_label: "Vérifier les doublons",
        origin: "rules"
      });
    }
  }

  const groups: Record<string, string[]> = { "Streaming": ["streaming", "svod"], "Musique": ["musique", "music"], "Cloud & stockage": ["cloud", "stockage"] };
  for (const label of Object.keys(groups)) {
    const items = active.filter((s) => s.category === label);
    if (items.length > 1) {
      const sorted = [...items].sort((a, b) => toMonthly(a.price, a.billing_cycle) - toMonthly(b.price, b.billing_cycle));
      const monthly = sorted.slice(1).reduce((acc, s) => acc + toMonthly(s.price, s.billing_cycle), 0);
      out.push({
        id: `category-${label}`,
        title: `${items.length} services dans « ${label} »`,
        description: `Tu cumules ${items.length} abonnements dans la même catégorie. En ne gardant que le moins cher (${sorted[0].name}, ${formatCurrency(toMonthly(sorted[0].price, sorted[0].billing_cycle), currency)}/mois), l'économie potentielle est de ${formatCurrency(monthly * 12, currency)} par an, à condition que les autres ne te servent plus.`,
        monthly_saving: monthly,
        yearly_saving: monthly * 12,
        action_link: "/subscriptions",
        action_label: "Comparer",
        origin: "rules"
      });
    }
  }

  const yearlyCharges = active.filter((s) => s.billing_cycle === "yearly" && s.next_payment_date && (daysUntil(s.next_payment_date) ?? 999) >= 0 && (daysUntil(s.next_payment_date) ?? 999) <= 30);
  for (const s of yearlyCharges) {
    out.push({
      id: `annual-${s.id}`,
      title: `Échéance annuelle proche : ${s.name}`,
      description: `${formatCurrency(s.price, currency)} seront prélevés le ${s.next_payment_date}. Si tu n'utilises plus ce service, résilier avant cette date évite ce prélèvement annuel.`,
      monthly_saving: 0,
      yearly_saving: s.price,
      action_link: "/subscriptions",
      action_label: "Voir l'échéance",
      origin: "rules"
    });
  }

  return out.sort((a, b) => b.yearly_saving - a.yearly_saving);
}

export function totalsFromSubscriptions(subscriptions: Subscription[], currency: string) {
  const active = subscriptions.filter((s) => s.status === "active");
  const monthly = active.reduce((acc, s) => acc + toMonthly(s.price, s.billing_cycle), 0);
  return { monthly, yearly: monthly * 12, activeCount: active.length, currency };
}
