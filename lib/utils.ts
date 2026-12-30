import type { BillingCycle } from "./types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number, currency = "EUR", compact = false): string {
  try {
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: currency || "EUR", maximumFractionDigits: compact ? 0 : 2, minimumFractionDigits: compact ? 0 : 2 }).format(Number.isFinite(amount) ? amount : 0);
  } catch { return `${amount.toFixed(2)} ${currency}`; }
}

export function formatDate(value?: string | null, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }): string {
  if (!value) return "—";
  const d = new Date(value.length <= 10 ? `${value}T00:00:00` : value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("fr-FR", opts).format(d);
}

export const BILLING_CYCLES: { value: BillingCycle; label: string; short: string }[] = [
  { value: "weekly", label: "Par semaine", short: "sem." },
  { value: "monthly", label: "Par mois", short: "mois" },
  { value: "quarterly", label: "Par trimestre", short: "trim." },
  { value: "semiannual", label: "Tous les 6 mois", short: "6 mois" },
  { value: "yearly", label: "Par an", short: "an" }
];

export function cycleLabel(cycle: BillingCycle): string {
  return BILLING_CYCLES.find((c) => c.value === cycle)?.label ?? cycle;
}

export function toMonthly(price: number, cycle: BillingCycle): number {
  const p = Number(price) || 0;
  switch (cycle) {
    case "weekly": return (p * 52) / 12;
    case "quarterly": return p / 3;
    case "semiannual": return p / 6;
    case "yearly": return p / 12;
    default: return p;
  }
}

export function toYearly(price: number, cycle: BillingCycle): number { return toMonthly(price, cycle) * 12; }

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, "0")}-${`${d.getDate()}`.padStart(2, "0")}`;
}
export function parseISODate(value: string): Date { return new Date(`${value}T00:00:00`); }
export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, "0")}-${`${d.getDate()}`.padStart(2, "0")}`;
}
export function addDays(value: string, days: number): string { const d = parseISODate(value); d.setDate(d.getDate() + days); return toISODate(d); }
export function addMonths(value: string, months: number): string {
  const d = parseISODate(value); const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + months);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last)); return toISODate(d);
}
export function daysUntil(value?: string | null): number | null {
  if (!value) return null;
  const target = parseISODate(value.length > 10 ? value.slice(0, 10) : value);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - parseISODate(todayISO()).getTime()) / 86400000);
}
export function relativeDeadline(days: number | null): string {
  if (days === null) return "Sans date";
  if (days < 0) return `Expiré depuis ${Math.abs(days)} j`;
  if (days === 0) return "Aujourd'hui";
  if (days === 1) return "Demain";
  return `Dans ${days} j`;
}
export function sanitizeFileName(name: string): string {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9._-]+/g, "-").slice(-80);
}
export function safeRedirectPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/dashboard";
  return next;
}

export const SUBSCRIPTION_CATEGORIES = ["Streaming", "Musique", "Logiciels", "Jeux", "Sport & santé", "Cloud & stockage", "Téléphonie & internet", "Presse & médias", "Banque & assurance", "Éducation", "Autre"];
export const PURCHASE_CATEGORIES = ["Alimentation", "High-tech", "Mode", "Maison & ameublement", "Électroménager", "Beauté & santé", "Sport & loisirs", "Enfants", "Automobile", "Livres & médias", "Autre"];
export const PROMO_CATEGORIES = ["Alimentation", "High-tech", "Mode", "Maison", "Sport & loisirs", "Électroménager", "Beauté & santé", "Abonnements", "Automobile", "Autre"];
