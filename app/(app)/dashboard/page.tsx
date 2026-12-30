import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ArrowUpRight, Bell, CalendarClock, FileText, PiggyBank, Plus, ReceiptText, RotateCcw, ShieldAlert, ShoppingBag, Wallet, type LucideIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { buildSavingsSuggestions, totalsFromSubscriptions } from "@/lib/savings";
import type { AppNotification, Profile, Purchase, ReturnDeadline, SavedDocument, Subscription, Warranty } from "@/lib/types";
import { formatCurrency, formatDate, relativeDeadline, daysUntil, todayISO } from "@/lib/utils";

export const metadata = { title: "Tableau de bord" };
export const dynamic = "force-dynamic";

function StatCard({ icon: Icon, label, value, hint, accent = false }: { icon: LucideIcon; label: string; value: string; hint: string; accent?: boolean }) {
  return (
    <div className={accent ? "card relative overflow-hidden p-5 border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.14] via-white/[0.03] to-transparent" : "card card-hover p-5"}>
      <div className="flex items-center justify-between"><p className="text-[13px] font-medium text-slate-400">{label}</p><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20"><Icon className="h-4 w-4" /></span></div>
      <p className="mt-3 text-[28px] font-semibold leading-none tracking-tight text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </div>
  );
}

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [profileRes, subsRes, purchasesRes, docsRes, warrantiesRes, returnsRes, notifsRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.from("subscriptions").select("*").order("created_at", { ascending: false }),
    supabase.from("purchases").select("*").order("purchase_date", { ascending: false }),
    supabase.from("documents").select("*").order("created_at", { ascending: false }),
    supabase.from("warranties").select("*").order("end_date", { ascending: true, nullsFirst: false }),
    supabase.from("return_deadlines").select("*").order("deadline_date", { ascending: true }),
    supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(6)
  ]);

  const profile = (profileRes.data ?? null) as Profile | null;
  const currency = profile?.currency ?? "EUR";
  const subscriptions = (subsRes.data ?? []) as Subscription[];
  const purchases = (purchasesRes.data ?? []) as Purchase[];
  const documents = (docsRes.data ?? []) as SavedDocument[];
  const warranties = (warrantiesRes.data ?? []) as Warranty[];
  const returns = (returnsRes.data ?? []) as ReturnDeadline[];
  const notifications = (notifsRes.data ?? []) as AppNotification[];

  const totals = totalsFromSubscriptions(subscriptions, currency);
  const activeSubs = subscriptions.filter((s) => s.status === "active");
  const upcomingPayments = activeSubs.filter((s) => s.next_payment_date && (daysUntil(s.next_payment_date) ?? -1) >= 0 && (daysUntil(s.next_payment_date) ?? 999) <= 30).sort((a, b) => (a.next_payment_date ?? "").localeCompare(b.next_payment_date ?? ""));
  const invoicesCount = documents.filter((d) => d.kind === "invoice").length;
  const receiptsCount = documents.filter((d) => d.kind === "receipt").length;
  const expiringWarranties = warranties.filter((w) => { const d = daysUntil(w.end_date); return d !== null && d >= 0 && d <= 30; });
  const upcomingReturns = returns.filter((r) => { const d = daysUntil(r.deadline_date); return d !== null && d >= 0 && d <= 14; });
  const suggestions = buildSavingsSuggestions({ subscriptions, currency }).slice(0, 3);
  const monthlySpend = purchases.filter((p) => p.purchase_date.slice(0, 7) === todayISO().slice(0, 7)).reduce((acc, p) => acc + Number(p.price || 0), 0);
  const totalSpend = purchases.reduce((acc, p) => acc + Number(p.price || 0), 0);
  const byCategory = new Map<string, number>();
  for (const p of purchases) byCategory.set(p.category || "Autre", (byCategory.get(p.category || "Autre") ?? 0) + Number(p.price || 0));
  const topCategories = Array.from(byCategory.entries()).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const maxCat = topCategories[0]?.[1] ?? 1;
  const firstName = (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ? user.user_metadata.full_name.trim().split(" ")[0] : "";
  const savingsYearly = suggestions.reduce((acc, s) => acc + s.yearly_saving, 0);

  return (
    <div className="animate-fade-in">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-emerald-300/80">{formatDate(todayISO(), { weekday: "long", day: "numeric", month: "long" })}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-[30px]">Bonjour {firstName || "à toi"} 👋</h1>
          <p className="mt-1.5 text-sm text-slate-400">Voici la vue d&apos;ensemble de tes dépenses et échéances.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/subscriptions?new=1" className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-[#03130d] shadow-[0_8px_30px_-10px_rgba(16,185,129,0.8)] transition hover:bg-emerald-400"><Plus className="h-4 w-4" /> Abonnement</Link>
          <Link href="/purchases?new=1" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-sm font-semibold text-white transition hover:bg-white/[0.09]"><Plus className="h-4 w-4" /> Achat</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard icon={Wallet} label="Abonnements / mois" value={formatCurrency(totals.monthly, currency)} hint={`${totals.activeCount} actif${totals.activeCount > 1 ? "s" : ""} · ${formatCurrency(totals.yearly, currency)} par an`} accent />
        <StatCard icon={CalendarClock} label="Estimation annuelle" value={formatCurrency(totals.yearly, currency)} hint="Sur la base de tes abonnements actifs" />
        <StatCard icon={ShoppingBag} label="Achats enregistrés" value={String(purchases.length)} hint={`${formatCurrency(totalSpend, currency)} au total`} />
        <StatCard icon={FileText} label="Factures sauvegardées" value={String(invoicesCount)} hint={`${receiptsCount} ticket${receiptsCount > 1 ? "s" : ""} · ${documents.length} document${documents.length > 1 ? "s" : ""}`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <section className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="text-[15px] font-semibold text-white">Prochaines échéances</h2><Link href="/subscriptions" className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 hover:text-emerald-200">Tout voir <ArrowRight className="h-3.5 w-3.5" /></Link></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-300"><Bell className="h-3.5 w-3.5" /> Paiements (30 j)</div>
              <p className="mt-2 text-2xl font-semibold text-white">{upcomingPayments.length}</p>
              <div className="mt-2 space-y-1.5">{upcomingPayments.slice(0, 3).map((s) => <p key={s.id} className="truncate text-xs text-slate-400">{s.name} · {formatDate(s.next_payment_date)}</p>)}{upcomingPayments.length === 0 && <p className="text-xs text-slate-500">Aucun paiement prévu.</p>}</div>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300"><ShieldAlert className="h-3.5 w-3.5" /> Garanties (30 j)</div>
              <p className="mt-2 text-2xl font-semibold text-white">{expiringWarranties.length}</p>
              <div className="mt-2 space-y-1.5">{expiringWarranties.slice(0, 3).map((w) => <p key={w.id} className="truncate text-xs text-slate-400">{w.product_name} · {formatDate(w.end_date)}</p>)}{expiringWarranties.length === 0 && <p className="text-xs text-slate-500">Aucune garantie bientôt expirée.</p>}</div>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-sky-300"><RotateCcw className="h-3.5 w-3.5" /> Retours (14 j)</div>
              <p className="mt-2 text-2xl font-semibold text-white">{upcomingReturns.length}</p>
              <div className="mt-2 space-y-1.5">{upcomingReturns.slice(0, 3).map((r) => <p key={r.id} className="truncate text-xs text-slate-400">{r.product_name ?? "Achat"} · {formatDate(r.deadline_date)}</p>)}{upcomingReturns.length === 0 && <p className="text-xs text-slate-500">Aucune date de retour proche.</p>}</div>
            </div>
          </div>
          {upcomingPayments.length === 0 && expiringWarranties.length === 0 && upcomingReturns.length === 0 && (
            <p className="mt-4 rounded-2xl border border-dashed border-white/10 px-4 py-3 text-xs leading-relaxed text-slate-500">Rien d&apos;urgent pour l&apos;instant. Ajoute un abonnement avec sa date de paiement ou une garantie avec sa date de fin pour recevoir des alertes ici.</p>
          )}
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between"><h2 className="text-[15px] font-semibold text-white">Notifications récentes</h2><Link href="/notifications" className="text-xs font-medium text-emerald-300 hover:text-emerald-200">Centre</Link></div>
          <div className="mt-4 space-y-2.5">
            {notifications.length === 0 ? <p className="rounded-2xl border border-dashed border-white/10 p-4 text-xs leading-relaxed text-slate-500">Aucune notification pour l&apos;instant. Elles apparaissent avant tes paiements, fins de garantie et dates de retour.</p> : notifications.slice(0, 5).map((n) => (
              <Link key={n.id} href={n.link ?? "/notifications"} className="block rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 transition hover:border-emerald-400/20 hover:bg-white/[0.05]">
                <div className="flex items-start gap-2.5"><span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.is_read ? "bg-slate-600" : "bg-emerald-400"}`} /><div className="min-w-0"><p className="text-[13px] font-medium leading-snug text-white">{n.title}</p><p className="mt-0.5 text-[11px] text-slate-500">{formatDate(n.created_at, { day: "numeric", month: "short" })}</p></div></div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <div className="flex items-center justify-between"><div className="flex items-center gap-2"><PiggyBank className="h-4 w-4 text-emerald-300" /><h2 className="text-[15px] font-semibold text-white">Suggestions d&apos;économies</h2></div><Link href="/promotions" className="text-xs font-medium text-emerald-300 hover:text-emerald-200">Tout voir</Link></div>
          {suggestions.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/10 p-5 text-sm leading-relaxed text-slate-400">Aucune piste détectée pour l&apos;instant. Ajoute tes abonnements avec leur prix et, si tu veux, la date de dernière utilisation : SAVELY repérera les doublons et ceux que tu n&apos;utilises plus.{totals.monthly > 0 && <span className="mt-2 block text-xs text-slate-500">Total actuel : {formatCurrency(totals.monthly, currency)} par mois.</span>}</div>
          ) : (
            <>
              <p className="mt-3 text-xs text-slate-500">Économie potentielle cumulée : <span className="font-semibold text-emerald-300">{formatCurrency(savingsYearly, currency)} / an</span> — estimation basée sur tes données.</p>
              <div className="mt-3 space-y-2.5">{suggestions.map((s) => (
                <div key={s.id} className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-3"><p className="text-sm font-medium text-white">{s.title}</p>{s.yearly_saving > 0 && <span className="shrink-0 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">jusqu&apos;à {formatCurrency(s.yearly_saving, currency)}/an</span>}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{s.description}</p>
                </div>
              ))}</div>
            </>
          )}
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between"><div className="flex items-center gap-2"><ReceiptText className="h-4 w-4 text-emerald-300" /><h2 className="text-[15px] font-semibold text-white">Résumé des dépenses</h2></div><Link href="/purchases" className="text-xs font-medium text-emerald-300 hover:text-emerald-200">Achats</Link></div>
          {purchases.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/10 p-5 text-sm leading-relaxed text-slate-400">Aucun achat enregistré pour l&apos;instant. Ajoute ton premier achat ou importe un ticket pour voir la répartition de tes dépenses.</div>
          ) : (
            <>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4"><p className="text-xs text-slate-500">Ce mois-ci</p><p className="mt-1 text-xl font-semibold text-white">{formatCurrency(monthlySpend, currency)}</p></div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4"><p className="text-xs text-slate-500">Total enregistré</p><p className="mt-1 text-xl font-semibold text-white">{formatCurrency(totalSpend, currency)}</p></div>
              </div>
              <div className="mt-4 space-y-3">{topCategories.map(([cat, amount]) => (
                <div key={cat}><div className="flex items-center justify-between text-xs"><span className="text-slate-300">{cat}</span><span className="font-medium text-slate-400">{formatCurrency(amount, currency)}</span></div><div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" style={{ width: `${Math.max(6, Math.round((amount / maxCat) * 100))}%` }} /></div></div>
              ))}</div>
            </>
          )}
        </section>
      </div>

      <p className="mt-6 text-center text-[11px] text-slate-600"><ArrowUpRight className="mr-1 inline h-3 w-3" />Toutes les données affichées proviennent uniquement de ton compte.</p>
    </div>
  );
}
