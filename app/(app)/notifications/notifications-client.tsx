"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Bell, BellOff, Check, CheckCheck, FileText, PiggyBank, RotateCcw, ShieldCheck, Tag, Trash2, Wallet } from "lucide-react";
import { Badge, Button, Card, EmptyState, PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { AppNotification, NotificationCategory } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const META: Record<NotificationCategory, { label: string; tone: "emerald" | "amber" | "blue" | "violet" | "slate" | "red" }> = {
  payment: { label: "Paiement", tone: "amber" }, return: { label: "Retour", tone: "blue" }, warranty: { label: "Garantie", tone: "emerald" }, document: { label: "Document", tone: "violet" }, promo: { label: "Promotion", tone: "slate" }, saving: { label: "Économie", tone: "emerald" }, system: { label: "Système", tone: "slate" }
};
function iconFor(c: NotificationCategory) { switch (c) { case "payment": return Wallet; case "return": return RotateCcw; case "warranty": return ShieldCheck; case "document": return FileText; case "promo": return Tag; case "saving": return PiggyBank; default: return Bell; } }

export function NotificationsClient({ userId, initialNotifications }: { userId: string; initialNotifications: AppNotification[] }) {
  const [items, setItems] = useState<AppNotification[]>(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const unread = items.filter((n) => !n.is_read).length;
  const visible = useMemo(() => filter === "all" ? items : items.filter((n) => !n.is_read), [items, filter]);

  async function markRead(n: AppNotification) {
    if (n.is_read) return; setBusy(n.id); setError(null);
    try { const supabase = createClient(); const { error } = await supabase.from("notifications").update({ is_read: true }).eq("id", n.id).eq("user_id", userId); if (error) { setError("Impossible de marquer cette notification comme lue."); return; } setItems((prev) => prev.map((x) => x.id === n.id ? { ...x, is_read: true } : x)); } catch { setError("Impossible de marquer cette notification comme lue."); } finally { setBusy(null); }
  }
  async function markAll() {
    if (unread === 0) return; setBusy("all"); setError(null);
    try { const supabase = createClient(); const { error } = await supabase.from("notifications").update({ is_read: true }).eq("user_id", userId).eq("is_read", false); if (error) { setError("Impossible de tout marquer comme lu."); return; } setItems((prev) => prev.map((x) => ({ ...x, is_read: true }))); } catch { setError("Impossible de tout marquer comme lu."); } finally { setBusy(null); }
  }
  async function remove(n: AppNotification) {
    setBusy(n.id); setError(null);
    try { const supabase = createClient(); const { error } = await supabase.from("notifications").delete().eq("id", n.id).eq("user_id", userId); if (error) { setError("Suppression impossible."); return; } setItems((prev) => prev.filter((x) => x.id !== n.id)); } catch { setError("Suppression impossible."); } finally { setBusy(null); }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="Notifications" description="Alertes générées automatiquement avant tes paiements, fins de garantie et dates de retour." action={<Button variant="secondary" onClick={markAll} loading={busy === "all"} disabled={unread === 0}><CheckCheck className="h-4 w-4" /> Tout marquer comme lu</Button>} />
      {error && <div role="alert" className="mb-4 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-100">{error}</div>}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border border-white/[0.07] bg-white/[0.03] p-1">
          <button type="button" onClick={() => setFilter("all")} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${filter === "all" ? "bg-emerald-500 text-[#03130d]" : "text-slate-300 hover:text-white"}`}>Toutes ({items.length})</button>
          <button type="button" onClick={() => setFilter("unread")} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${filter === "unread" ? "bg-emerald-500 text-[#03130d]" : "text-slate-300 hover:text-white"}`}>Non lues ({unread})</button>
        </div>
        <Link href="/settings" className="text-xs font-medium text-emerald-300 hover:text-emerald-200">Gérer mes préférences de notification →</Link>
      </div>
      {visible.length === 0 ? <EmptyState icon={unread === 0 && items.length > 0 ? BellOff : Bell} title={items.length === 0 ? "Aucune notification" : "Tout est lu"} description={items.length === 0 ? "Les rappels apparaissent ici dès qu'un paiement, une fin de garantie ou une date de retour approche. Tu peux aussi les recevoir en push depuis les paramètres." : "Tu n'as aucune notification non lue pour le moment."} /> : (
        <div className="space-y-2.5">{visible.map((n) => { const Icon = iconFor(n.category); const meta = META[n.category]; return (
          <Card key={n.id} className={`p-4 transition ${n.is_read ? "opacity-70" : "border-emerald-400/15"}`}>
            <div className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/15"><Icon className="h-[18px] w-[18px]" /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">{!n.is_read && <span className="h-2 w-2 rounded-full bg-emerald-400" aria-label="Non lue" />}<p className="text-sm font-semibold text-white">{n.title}</p><Badge tone={meta.tone}>{meta.label}</Badge></div>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{n.body}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500"><span>{formatDate(n.created_at, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</span>{n.due_date && <span>Échéance : {formatDate(n.due_date)}</span>}{n.link && <Link href={n.link} className="font-medium text-emerald-300 hover:text-emerald-200">Ouvrir →</Link>}</div>
              </div>
              <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
                {!n.is_read && <Button variant="ghost" size="icon" aria-label="Marquer comme lue" title="Marquer comme lue" loading={busy === n.id} onClick={() => markRead(n)}><Check className="h-4 w-4" /></Button>}
                <Button variant="ghost" size="icon" aria-label="Supprimer la notification" title="Supprimer" onClick={() => remove(n)} className="text-slate-500 hover:bg-red-500/10 hover:text-red-300"><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          </Card>
        ); })}</div>
      )}
      <p className="mt-5 text-center text-[11px] leading-relaxed text-slate-600">Les alertes sont générées à l&apos;ouverture de l&apos;application et par une tâche quotidienne si le cron est configuré. Les notifications push nécessitent une clé VAPID et ton autorisation.</p>
    </div>
  );
}
