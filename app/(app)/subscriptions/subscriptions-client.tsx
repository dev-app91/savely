"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CalendarClock, History, Pencil, Plus, Trash2, TrendingDown, Wallet } from "lucide-react";
import { Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { BillingCycle, Subscription, SubscriptionPayment } from "@/lib/types";
import { BILLING_CYCLES, SUBSCRIPTION_CATEGORIES, cycleLabel, formatCurrency, formatDate, relativeDeadline, daysUntil, toMonthly, todayISO } from "@/lib/utils";
import { totalsFromSubscriptions } from "@/lib/savings";

interface FormState { name: string; price: string; billing_cycle: BillingCycle; category: string; next_payment_date: string; started_at: string; status: "active" | "paused" | "cancelled"; last_used_at: string; notes: string; }
const EMPTY: FormState = { name: "", price: "", billing_cycle: "monthly", category: "Streaming", next_payment_date: "", started_at: todayISO(), status: "active", last_used_at: "", notes: "" };

export function SubscriptionsClient({ userId, initialSubscriptions, initialPayments, currency, openNew }: { userId: string; initialSubscriptions: Subscription[]; initialPayments: SubscriptionPayment[]; currency: string; openNew: boolean }) {
  const [subs, setSubs] = useState<Subscription[]>(initialSubscriptions);
  const [payments, setPayments] = useState<SubscriptionPayment[]>(initialPayments);
  const [open, setOpen] = useState(openNew);
  const [editing, setEditing] = useState<Subscription | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [historyFor, setHistoryFor] = useState<Subscription | null>(null);
  const [payForm, setPayForm] = useState({ amount: "", paid_at: todayISO(), note: "" });
  const [payError, setPayError] = useState<string | null>(null);

  const totals = useMemo(() => totalsFromSubscriptions(subs, currency), [subs, currency]);
  const sorted = useMemo(() => [...subs].sort((a, b) => a.status === "active" && b.status !== "active" ? -1 : b.status === "active" && a.status !== "active" ? 1 : 0), [subs]);

  function openCreate() { setEditing(null); setForm(EMPTY); setError(null); setOpen(true); }
  function openEdit(s: Subscription) {
    setEditing(s);
    setForm({ name: s.name, price: String(s.price), billing_cycle: s.billing_cycle, category: s.category || "Autre", next_payment_date: s.next_payment_date ?? "", started_at: s.started_at ?? "", status: s.status, last_used_at: s.last_used_at ?? "", notes: s.notes ?? "" });
    setError(null); setOpen(true);
  }

  async function save(e: FormEvent) {
    e.preventDefault(); setError(null);
    const name = form.name.trim();
    const price = Number(form.price.replace(",", "."));
    if (name.length < 1) { setError("Indique le nom du service."); return; }
    if (!Number.isFinite(price) || price < 0) { setError("Saisis un prix valide (0 ou plus)."); return; }
    if (!BILLING_CYCLES.some((c) => c.value === form.billing_cycle)) { setError("Choisis une fréquence de paiement valide."); return; }
    const payload = { name, price, billing_cycle: form.billing_cycle, category: form.category || "Autre", next_payment_date: form.next_payment_date || null, started_at: form.started_at || null, status: form.status, last_used_at: form.last_used_at || null, notes: form.notes.trim() || null };
    setSaving(true);
    try {
      const supabase = createClient();
      if (editing) {
        const { data, error: err } = await supabase.from("subscriptions").update(payload).eq("id", editing.id).eq("user_id", userId).select().single();
        if (err || !data) { setError("La modification a échoué. Vérifie ta connexion et réessaie."); return; }
        setSubs((prev) => prev.map((s) => s.id === editing.id ? (data as Subscription) : s));
      } else {
        const { data, error: err } = await supabase.from("subscriptions").insert({ ...payload, user_id: userId }).select().single();
        if (err || !data) { setError("L'ajout a échoué. Vérifie ta connexion et réessaie."); return; }
        setSubs((prev) => [data as Subscription, ...prev]);
      }
      setOpen(false); setEditing(null);
    } catch { setError("Une erreur est survenue. Réessaie."); } finally { setSaving(false); }
  }

  async function remove(s: Subscription) {
    if (!window.confirm(`Supprimer l'abonnement « ${s.name} » et son historique de paiements ? Cette action est définitive.`)) return;
    setBusyId(s.id);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.from("subscriptions").delete().eq("id", s.id).eq("user_id", userId);
      if (err) { window.alert("La suppression a échoué. Réessaie."); return; }
      setSubs((prev) => prev.filter((x) => x.id !== s.id));
      setPayments((prev) => prev.filter((p) => p.subscription_id !== s.id));
    } catch { window.alert("La suppression a échoué. Réessaie."); } finally { setBusyId(null); }
  }

  function openHistory(s: Subscription) { setHistoryFor(s); setPayForm({ amount: String(s.price), paid_at: todayISO(), note: "" }); setPayError(null); }
  const history = useMemo(() => historyFor ? payments.filter((p) => p.subscription_id === historyFor.id).sort((a, b) => b.paid_at.localeCompare(a.paid_at)) : [], [payments, historyFor]);

  async function addPayment(e: FormEvent) {
    e.preventDefault(); if (!historyFor) return; setPayError(null);
    const amount = Number(payForm.amount.replace(",", "."));
    if (!Number.isFinite(amount) || amount < 0) { setPayError("Montant invalide."); return; }
    if (!payForm.paid_at) { setPayError("Indique la date du paiement."); return; }
    try {
      const supabase = createClient();
      const { data, error: err } = await supabase.from("subscription_payments").insert({ subscription_id: historyFor.id, user_id: userId, amount, paid_at: payForm.paid_at, note: payForm.note.trim() || null }).select().single();
      if (err || !data) { setPayError("Impossible d'enregistrer ce paiement."); return; }
      setPayments((prev) => [data as SubscriptionPayment, ...prev]);
      setPayForm({ amount: String(historyFor.price), paid_at: todayISO(), note: "" });
    } catch { setPayError("Impossible d'enregistrer ce paiement."); }
  }

  async function removePayment(id: string) {
    if (!window.confirm("Supprimer ce paiement de l'historique ?")) return;
    try {
      const supabase = createClient();
      const { error: err } = await supabase.from("subscription_payments").delete().eq("id", id).eq("user_id", userId);
      if (err) { window.alert("Suppression impossible."); return; }
      setPayments((prev) => prev.filter((p) => p.id !== id));
    } catch { window.alert("Suppression impossible."); }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="Abonnements" description="Tous tes prélèvements récurrents, leur coût réel et leurs prochaines échéances." action={<Button onClick={openCreate}><Plus className="h-4 w-4" /> Ajouter un abonnement</Button>} />

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card className="p-5 border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.13] to-transparent"><p className="text-[13px] text-slate-300">Total mensuel</p><p className="mt-2 text-3xl font-semibold tracking-tight text-white">{formatCurrency(totals.monthly, currency)}</p><p className="mt-1 text-xs text-slate-500">{totals.activeCount} abonnement{totals.activeCount > 1 ? "s" : ""} actif{totals.activeCount > 1 ? "s" : ""}</p></Card>
        <Card className="p-5"><p className="text-[13px] text-slate-400">Estimation annuelle</p><p className="mt-2 text-3xl font-semibold tracking-tight text-white">{formatCurrency(totals.yearly, currency)}</p><p className="mt-1 text-xs text-slate-500">Calcul automatique sur 12 mois</p></Card>
        <Card className="p-5"><p className="text-[13px] text-slate-400">Paiements enregistrés</p><p className="mt-2 text-3xl font-semibold tracking-tight text-white">{payments.length}</p><p className="mt-1 text-xs text-slate-500">Dans l&apos;historique de tes abonnements</p></Card>
      </div>

      {sorted.length === 0 ? (
        <EmptyState icon={Wallet} title="Aucun abonnement pour l'instant" description="Ajoute ton premier abonnement pour suivre son prix réel, sa prochaine échéance et être prévenu avant chaque paiement." action={<Button onClick={openCreate}><Plus className="h-4 w-4" /> Ajouter un abonnement</Button>} />
      ) : (
        <div className="space-y-3">
          {sorted.map((s) => {
            const d = daysUntil(s.next_payment_date);
            const soon = s.status === "active" && d !== null && d >= 0 && d <= 7;
            return (
              <Card key={s.id} className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-start gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-600/10 text-base font-bold text-emerald-300 ring-1 ring-inset ring-emerald-400/20">{s.name.slice(0, 1).toUpperCase()}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2"><h3 className="truncate text-[15px] font-semibold text-white">{s.name}</h3><Badge tone="slate">{s.category}</Badge>{s.status === "paused" && <Badge tone="amber">En pause</Badge>}{s.status === "cancelled" && <Badge tone="red">Résilié</Badge>}</div>
                      <p className="mt-1 text-[13px] text-slate-400">{formatCurrency(Number(s.price), currency)} <span className="text-slate-500">· {cycleLabel(s.billing_cycle)}</span>{s.billing_cycle !== "monthly" && <span className="text-slate-500"> · soit {formatCurrency(toMonthly(Number(s.price), s.billing_cycle), currency)}/mois</span>}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        {s.next_payment_date && <span className={`inline-flex items-center gap-1 ${soon ? "text-amber-300" : ""}`}><CalendarClock className="h-3.5 w-3.5" /> Prochain paiement : {formatDate(s.next_payment_date)} ({relativeDeadline(d)})</span>}
                        {s.last_used_at && <span>Dernière utilisation : {formatDate(s.last_used_at)}</span>}
                        {s.started_at && <span>Depuis le {formatDate(s.started_at)}</span>}
                      </div>
                      {s.notes && <p className="mt-1.5 line-clamp-2 text-xs italic text-slate-500">{s.notes}</p>}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                    <Button variant="ghost" size="icon" aria-label={`Historique des paiements de ${s.name}`} title="Historique des paiements" onClick={() => openHistory(s)}><History className="h-[18px] w-[18px]" /></Button>
                    <Button variant="ghost" size="icon" aria-label={`Modifier ${s.name}`} title="Modifier" onClick={() => openEdit(s)}><Pencil className="h-[18px] w-[18px]" /></Button>
                    <Button variant="ghost" size="icon" aria-label={`Supprimer ${s.name}`} title="Supprimer" loading={busyId === s.id} onClick={() => remove(s)} className="text-red-400 hover:bg-red-500/10 hover:text-red-300"><Trash2 className="h-[18px] w-[18px]" /></Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={open} onClose={() => { if (!saving) { setOpen(false); setEditing(null); } }} title={editing ? "Modifier l'abonnement" : "Nouvel abonnement"} description="Les totaux mensuel et annuel sont recalculés automatiquement." footer={<><Button variant="secondary" onClick={() => { setOpen(false); setEditing(null); }} disabled={saving}>Annuler</Button><Button type="submit" form="subscription-form" loading={saving}>{editing ? "Enregistrer les modifications" : "Ajouter l'abonnement"}</Button></>}>
        <form id="subscription-form" onSubmit={save} className="space-y-4" noValidate>
          {error && <div role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
          <Field label="Nom du service" htmlFor="sub-name" required><Input id="sub-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex. Service de streaming, salle de sport…" maxLength={120} required /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Prix" htmlFor="sub-price" required><Input id="sub-price" type="number" inputMode="decimal" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="9,99" required /></Field>
            <Field label="Fréquence de paiement" htmlFor="sub-cycle" required><Select id="sub-cycle" value={form.billing_cycle} onChange={(e) => setForm({ ...form, billing_cycle: e.target.value as BillingCycle })}>{BILLING_CYCLES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</Select></Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Catégorie" htmlFor="sub-cat"><Select id="sub-cat" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{SUBSCRIPTION_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</Select></Field>
            <Field label="Statut" htmlFor="sub-status"><Select id="sub-status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as FormState["status"] })}><option value="active">Actif</option><option value="paused">En pause</option><option value="cancelled">Résilié</option></Select></Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Prochain paiement" htmlFor="sub-next" hint="Sert à calculer le rappel."><Input id="sub-next" type="date" value={form.next_payment_date} onChange={(e) => setForm({ ...form, next_payment_date: e.target.value })} /></Field>
            <Field label="Dernière utilisation" htmlFor="sub-used" hint="Utile pour détecter les abonnements délaissés."><Input id="sub-used" type="date" value={form.last_used_at} onChange={(e) => setForm({ ...form, last_used_at: e.target.value })} /></Field>
          </div>
          <Field label="Date de début" htmlFor="sub-start"><Input id="sub-start" type="date" value={form.started_at} onChange={(e) => setForm({ ...form, started_at: e.target.value })} /></Field>
          <Field label="Notes" htmlFor="sub-notes"><Textarea id="sub-notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Numéro de contrat, pallier, date de renouvellement…" maxLength={1000} /></Field>
        </form>
      </Modal>

      <Modal open={Boolean(historyFor)} onClose={() => setHistoryFor(null)} title={historyFor ? `Historique — ${historyFor.name}` : "Historique"} description="Ajoute les paiements déjà prélevés pour garder une trace réelle." size="lg">
        {historyFor && (
          <div className="space-y-5">
            <form onSubmit={addPayment} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-white"><TrendingDown className="h-4 w-4 text-emerald-300" /> Enregistrer un paiement</p>
              {payError && <p role="alert" className="mb-3 text-xs text-red-300">{payError}</p>}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Field label="Montant" htmlFor="pay-amount"><Input id="pay-amount" type="number" inputMode="decimal" min="0" step="0.01" value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} required /></Field>
                <Field label="Date" htmlFor="pay-date"><Input id="pay-date" type="date" value={payForm.paid_at} onChange={(e) => setPayForm({ ...payForm, paid_at: e.target.value })} required /></Field>
                <Field label="Note (facultatif)" htmlFor="pay-note"><Input id="pay-note" value={payForm.note} onChange={(e) => setPayForm({ ...payForm, note: e.target.value })} placeholder="Ex. facture n°12" maxLength={160} /></Field>
              </div>
              <Button type="submit" size="sm" className="mt-3"><Plus className="h-4 w-4" /> Ajouter ce paiement</Button>
            </form>
            {history.length === 0 ? <p className="rounded-2xl border border-dashed border-white/10 p-5 text-center text-sm text-slate-400">Aucun paiement enregistré pour cet abonnement.</p> : (
              <ul className="divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-white/[0.02]">
                {history.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div><p className="text-sm font-medium text-white">{formatCurrency(Number(p.amount), currency)}</p><p className="text-xs text-slate-500">{formatDate(p.paid_at, { day: "numeric", month: "long", year: "numeric" })}{p.note ? ` · ${p.note}` : ""}</p></div>
                    <Button variant="ghost" size="icon" aria-label="Supprimer ce paiement" onClick={() => removePayment(p.id)} className="text-red-400 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></Button>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs leading-relaxed text-slate-500">Total enregistré pour cet abonnement : <span className="font-semibold text-slate-300">{formatCurrency(history.reduce((acc, p) => acc + Number(p.amount || 0), 0), currency)}</span> sur {history.length} paiement{history.length > 1 ? "s" : ""}.</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
