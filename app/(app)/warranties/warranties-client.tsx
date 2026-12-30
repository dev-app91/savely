"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CalendarX2, Info, Pencil, Plus, RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import { Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { Purchase, ReturnDeadline, ReturnSourceType, Warranty, WarrantyType } from "@/lib/types";
import { addDays, addMonths, daysUntil, formatDate, relativeDeadline, todayISO } from "@/lib/utils";

type Tab = "warranties" | "returns";
const WT_LABEL: Record<WarrantyType, string> = { legal: "Garantie légale", commercial: "Garantie commerciale", extended: "Garantie étendue", unknown: "Type non précisé" };
const RS_LABEL: Record<ReturnSourceType, string> = { merchant_confirmed: "Confirmée par le magasin", merchant_policy: "Politique du magasin", legal: "Droit de rétractation légal", unknown: "Source non précisée" };

interface WForm { purchase_id: string; product_name: string; store_name: string; purchase_date: string; warranty_type: WarrantyType; duration_months: string; end_date: string; source_label: string; source_url: string; is_user_confirmed: boolean; notes: string; }
interface RForm { purchase_id: string; purchase_date: string; window_days: string; deadline_date: string; source_type: ReturnSourceType; source_label: string; source_url: string; is_user_confirmed: boolean; notes: string; }

function statusOf(end?: string | null): { label: string; tone: "emerald" | "amber" | "red" | "slate" } {
  const d = daysUntil(end); if (d === null) return { label: "À compléter", tone: "slate" };
  if (d < 0) return { label: "Expirée", tone: "red" }; if (d <= 30) return { label: `Expire bientôt · ${relativeDeadline(d)}`, tone: "amber" }; return { label: "Active", tone: "emerald" };
}
function returnStatus(date?: string | null): { label: string; tone: "emerald" | "amber" | "red" | "slate" } {
  const d = daysUntil(date); if (d === null) return { label: "—", tone: "slate" }; if (d < 0) return { label: "Délai dépassé", tone: "red" }; if (d <= 7) return { label: `Retour urgent · ${relativeDeadline(d)}`, tone: "amber" }; return { label: `Retour possible · ${relativeDeadline(d)}`, tone: "emerald" };
}

export function WarrantiesClient({ userId, initialWarranties, initialReturns, purchases, initialTab }: { userId: string; initialWarranties: Warranty[]; initialReturns: ReturnDeadline[]; purchases: Purchase[]; initialTab: Tab }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [warranties, setWarranties] = useState<Warranty[]>(initialWarranties);
  const [returns, setReturns] = useState<ReturnDeadline[]>(initialReturns);
  const [wOpen, setWOpen] = useState(false); const [rOpen, setROpen] = useState(false);
  const [wEdit, setWEdit] = useState<Warranty | null>(null); const [rEdit, setREdit] = useState<ReturnDeadline | null>(null);
  const [wForm, setWForm] = useState<WForm>({ purchase_id: "", product_name: "", store_name: "", purchase_date: todayISO(), warranty_type: "unknown", duration_months: "", end_date: "", source_label: "", source_url: "", is_user_confirmed: false, notes: "" });
  const [rForm, setRForm] = useState<RForm>({ purchase_id: "", purchase_date: todayISO(), window_days: "", deadline_date: "", source_type: "unknown", source_label: "", source_url: "", is_user_confirmed: false, notes: "" });
  const [wError, setWError] = useState<string | null>(null); const [rError, setRError] = useState<string | null>(null);
  const [wSaving, setWSaving] = useState(false); const [rSaving, setRSaving] = useState(false); const [busy, setBusy] = useState<string | null>(null);

  const purchaseName = useMemo(() => { const m = new Map<string, string>(); purchases.forEach((p) => m.set(p.id, p.product_name)); return m; }, [purchases]);
  const wPreview = wForm.purchase_date && wForm.duration_months && Number(wForm.duration_months) > 0 ? addMonths(wForm.purchase_date, Number(wForm.duration_months)) : null;
  const rPreview = rForm.purchase_date && rForm.window_days && Number(rForm.window_days) > 0 ? addDays(rForm.purchase_date, Number(rForm.window_days)) : null;

  function fillWFromPurchase(id: string) { const p = purchases.find((x) => x.id === id); setWForm((f) => ({ ...f, purchase_id: id, product_name: p?.product_name ?? f.product_name, store_name: p?.store_name ?? f.store_name, purchase_date: p?.purchase_date ?? f.purchase_date })); }
  function fillRFromPurchase(id: string) { const p = purchases.find((x) => x.id === id); setRForm((f) => ({ ...f, purchase_id: id, purchase_date: p?.purchase_date ?? f.purchase_date, deadline_date: f.window_days && p ? addDays(p.purchase_date, Number(f.window_days)) : f.deadline_date })); }

  function openWCreate() { setWEdit(null); setWForm({ purchase_id: "", product_name: "", store_name: "", purchase_date: todayISO(), warranty_type: "unknown", duration_months: "", end_date: "", source_label: "", source_url: "", is_user_confirmed: false, notes: "" }); setWError(null); setWOpen(true); }
  function openWEdit(w: Warranty) { setWEdit(w); setWForm({ purchase_id: w.purchase_id ?? "", product_name: w.product_name, store_name: w.store_name ?? "", purchase_date: w.purchase_date, warranty_type: w.warranty_type, duration_months: w.duration_months ? String(w.duration_months) : "", end_date: w.end_date ?? "", source_label: w.source_label ?? "", source_url: w.source_url ?? "", is_user_confirmed: w.is_user_confirmed, notes: w.notes ?? "" }); setWError(null); setWOpen(true); }
  function openRCreate(purchaseId?: string) { setREdit(null); const f: RForm = { purchase_id: purchaseId ?? "", purchase_date: todayISO(), window_days: "", deadline_date: "", source_type: "unknown", source_label: "", source_url: "", is_user_confirmed: false, notes: "" }; if (purchaseId) { const p = purchases.find((x) => x.id === purchaseId); if (p) f.purchase_date = p.purchase_date; } setRForm(f); setRError(null); setROpen(true); }
  function openREdit(r: ReturnDeadline) { setREdit(r); setRForm({ purchase_id: r.purchase_id, purchase_date: r.purchase_date, window_days: r.window_days ? String(r.window_days) : "", deadline_date: r.deadline_date, source_type: r.source_type, source_label: r.source_label ?? "", source_url: r.source_url ?? "", is_user_confirmed: r.is_user_confirmed, notes: r.notes ?? "" }); setRError(null); setROpen(true); }

  async function saveW(e: FormEvent) {
    e.preventDefault(); setWError(null);
    const name = wForm.product_name.trim(); if (!name) { setWError("Indique le nom du produit."); return; }
    if (!wForm.purchase_date) { setWError("Indique la date d'achat."); return; }
    const months = wForm.duration_months.trim() === "" ? null : Number(wForm.duration_months);
    if (months !== null && (!Number.isFinite(months) || months <= 0)) { setWError("La durée doit être un nombre de mois supérieur à 0."); return; }
    let end_date = wForm.end_date || null; if (!end_date && months) end_date = addMonths(wForm.purchase_date, months);
    if (end_date && end_date < wForm.purchase_date) { setWError("La date de fin ne peut pas précéder la date d'achat."); return; }
    if (!wForm.is_user_confirmed) { setWError("Coche la case de confirmation : tu dois pouvoir vérifier ces informations avant qu'elles soient enregistrées comme fiables."); return; }
    const payload = { purchase_id: wForm.purchase_id || null, product_name: name, store_name: wForm.store_name.trim() || null, purchase_date: wForm.purchase_date, warranty_type: wForm.warranty_type, duration_months: months, end_date, source_label: wForm.source_label.trim() || null, source_url: wForm.source_url.trim() || null, is_user_confirmed: true, notes: wForm.notes.trim() || null };
    setWSaving(true);
    try {
      const supabase = createClient();
      if (wEdit) { const { data, error } = await supabase.from("warranties").update(payload).eq("id", wEdit.id).eq("user_id", userId).select().single(); if (error || !data) { setWError("Enregistrement impossible. Réessaie."); return; } setWarranties((prev) => prev.map((x) => x.id === wEdit.id ? (data as Warranty) : x)); }
      else { const { data, error } = await supabase.from("warranties").insert({ ...payload, user_id: userId }).select().single(); if (error || !data) { setWError("Enregistrement impossible. Réessaie."); return; } setWarranties((prev) => [data as Warranty, ...prev]); }
      setWOpen(false); setWEdit(null);
    } catch { setWError("Une erreur est survenue. Réessaie."); } finally { setWSaving(false); }
  }
  async function saveR(e: FormEvent) {
    e.preventDefault(); setRError(null);
    if (!rForm.purchase_id) { setRError("Choisis l'achat concerné."); return; }
    if (!rForm.purchase_date) { setRError("Indique la date d'achat."); return; }
    const win = rForm.window_days.trim() === "" ? null : Number(rForm.window_days); if (win !== null && (!Number.isFinite(win) || win <= 0)) { setRError("Le délai doit être un nombre de jours supérieur à 0."); return; }
    let deadline = rForm.deadline_date; if (!deadline && win) deadline = addDays(rForm.purchase_date, win); if (!deadline) { setRError("Indique la date limite de retour ou un nombre de jours."); return; }
    if (deadline < rForm.purchase_date) { setRError("La date limite ne peut pas précéder la date d'achat."); return; }
    if (!rForm.is_user_confirmed) { setRError("Coche la confirmation : la date doit être renseignée ou confirmée par toi."); return; }
    const payload = { purchase_id: rForm.purchase_id, purchase_date: rForm.purchase_date, deadline_date: deadline, window_days: win, source_type: rForm.source_type, source_label: rForm.source_label.trim() || null, source_url: rForm.source_url.trim() || null, is_user_confirmed: true, notes: rForm.notes.trim() || null };
    setRSaving(true);
    try {
      const supabase = createClient();
      if (rEdit) { const { data, error } = await supabase.from("return_deadlines").update(payload).eq("id", rEdit.id).eq("user_id", userId).select().single(); if (error || !data) { setRError("Enregistrement impossible. Réessaie."); return; } setReturns((prev) => prev.map((x) => x.id === rEdit.id ? (data as ReturnDeadline) : x)); }
      else { const { data, error } = await supabase.from("return_deadlines").insert({ ...payload, user_id: userId }).select().single(); if (error || !data) { setRError("Enregistrement impossible. Réessaie."); return; } setReturns((prev) => [data as ReturnDeadline, ...prev]); }
      setROpen(false); setREdit(null);
    } catch { setRError("Une erreur est survenue. Réessaie."); } finally { setRSaving(false); }
  }
  async function removeW(w: Warranty) { if (!window.confirm(`Supprimer le suivi de garantie « ${w.product_name} » ?`)) return; setBusy(w.id); try { const supabase = createClient(); const { error } = await supabase.from("warranties").delete().eq("id", w.id).eq("user_id", userId); if (error) { window.alert("Suppression impossible."); return; } setWarranties((prev) => prev.filter((x) => x.id !== w.id)); } catch { window.alert("Suppression impossible."); } finally { setBusy(null); } }
  async function removeR(r: ReturnDeadline) { if (!window.confirm("Supprimer cette date limite de retour ?")) return; setBusy(r.id); try { const supabase = createClient(); const { error } = await supabase.from("return_deadlines").delete().eq("id", r.id).eq("user_id", userId); if (error) { window.alert("Suppression impossible."); return; } setReturns((prev) => prev.filter((x) => x.id !== r.id)); } catch { window.alert("Suppression impossible."); } finally { setBusy(null); } }

  const activeTab = "rounded-xl px-4 py-2.5 text-sm font-semibold transition";
  const noPurchases = purchases.length === 0;

  return (
    <div className="animate-fade-in">
      <PageHeader title="Garanties & retours" description="Chaque échéance est basée sur tes informations et une source identifiée. SAVELY ne devine jamais une durée légale." action={tab === "warranties" ? <Button onClick={openWCreate}><Plus className="h-4 w-4" /> Ajouter une garantie</Button> : <Button onClick={() => openRCreate()} disabled={noPurchases} title={noPurchases ? "Enregistre d'abord un achat" : undefined}><Plus className="h-4 w-4" /> Ajouter un retour</Button>} />
      <div className="mb-5 inline-flex rounded-2xl border border-white/[0.07] bg-white/[0.03] p-1">
        <button type="button" onClick={() => setTab("warranties")} className={`${activeTab} ${tab === "warranties" ? "bg-emerald-500 text-[#03130d]" : "text-slate-300 hover:text-white"}`}><ShieldCheck className="mr-1.5 inline h-4 w-4" />Garanties ({warranties.length})</button>
        <button type="button" onClick={() => setTab("returns")} className={`${activeTab} ${tab === "returns" ? "bg-emerald-500 text-[#03130d]" : "text-slate-300 hover:text-white"}`}><RotateCcw className="mr-1.5 inline h-4 w-4" />Retours ({returns.length})</button>
      </div>

      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-sky-400/20 bg-sky-400/[0.06] p-4 text-[13px] leading-relaxed text-sky-100/90"><Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" /><p><span className="font-semibold text-white">Trois notions différentes.</span> La <span className="font-medium">garantie légale</span> dépend de la loi et du pays : SAVELY n&apos;en invente jamais la durée. La <span className="font-medium">garantie commerciale</span> ou étendue vient du vendeur ou du fabricant. La <span className="font-medium">politique de retour</span> est fixée par chaque magasin. Indique toujours d&apos;où vient l&apos;information (ticket, contrat, site) et corrige-la si besoin.</p></div>

      {tab === "warranties" ? (
        warranties.length === 0 ? <EmptyState icon={ShieldCheck} title="Aucune garantie suivie" description="Ajoute une garantie pour un achat : choisis son type, sa durée si tu la connais, et la source de l'information. SAVELY calcule la date de fin et t'alerte avant l'expiration." action={<Button onClick={openWCreate}><Plus className="h-4 w-4" /> Ajouter une garantie</Button>} /> : (
          <div className="grid gap-3 lg:grid-cols-2">{warranties.map((w) => { const st = statusOf(w.end_date); return (
            <Card key={w.id} className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-[15px] font-semibold text-white">{w.product_name}</h3><p className="mt-0.5 text-xs text-slate-400">{w.store_name || "Magasin non renseigné"} · acheté le {formatDate(w.purchase_date)}</p></div><Badge tone={st.tone}>{st.label}</Badge></div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-white/[0.03] p-2.5"><p className="text-slate-500">Type</p><p className="mt-0.5 font-medium text-slate-200">{WT_LABEL[w.warranty_type]}</p></div>
                <div className="rounded-xl bg-white/[0.03] p-2.5"><p className="text-slate-500">Fin de garantie</p><p className="mt-0.5 font-medium text-slate-200">{w.end_date ? formatDate(w.end_date) : "Non calculable"}</p></div>
              </div>
              <p className="mt-3 text-xs text-slate-400">{w.duration_months ? `Durée renseignée : ${w.duration_months} mois. ` : "Durée non renseignée. "}Source : {w.source_label || "non précisée"}{w.source_url ? <> · <a href={w.source_url} target="_blank" rel="noreferrer" className="text-emerald-300 underline-offset-2 hover:underline">voir</a></> : null}</p>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-3"><span className="text-[11px] text-slate-500">{w.is_user_confirmed ? "Confirmé par tes soins" : "À confirmer"}</span><div className="flex gap-1"><Button variant="ghost" size="icon" aria-label="Modifier la garantie" onClick={() => openWEdit(w)}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" aria-label="Supprimer la garantie" loading={busy === w.id} onClick={() => removeW(w)} className="text-red-400 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></Button></div></div>
            </Card>
          ); })}</div>
        )
      ) : (
        purchases.length === 0 ? <EmptyState icon={RotateCcw} title="Enregistre d'abord un achat" description="Une date limite de retour se rattache toujours à un achat. Ajoute ton premier achat, puis reviens ici pour suivre le délai de retour du magasin." action={<a href="/purchases?new=1" className="inline-flex h-11 items-center rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-[#03130d]">Ajouter un achat</a>} /> :
        returns.length === 0 ? <EmptyState icon={RotateCcw} title="Aucune date limite de retour" description="Pour un achat récent, ajoute la date limite de retour indiquée par le magasin (ou le nombre de jours et sa politique). Tu seras prévenu avant qu'elle expire." action={<Button onClick={() => openRCreate()}><Plus className="h-4 w-4" /> Ajouter un retour</Button>} /> : (
          <div className="grid gap-3 lg:grid-cols-2">{returns.map((r) => { const st = returnStatus(r.deadline_date); const name = r.product_name ?? purchaseName.get(r.purchase_id) ?? "Achat"; return (
            <Card key={r.id} className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-[15px] font-semibold text-white">{name}</h3><p className="mt-0.5 text-xs text-slate-400">Acheté le {formatDate(r.purchase_date)}</p></div><Badge tone={st.tone}>{st.label}</Badge></div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs"><div className="rounded-xl bg-white/[0.03] p-2.5"><p className="text-slate-500">Date limite</p><p className="mt-0.5 font-medium text-slate-200">{formatDate(r.deadline_date)}</p></div><div className="rounded-xl bg-white/[0.03] p-2.5"><p className="text-slate-500">Politique</p><p className="mt-0.5 font-medium text-slate-200">{RS_LABEL[r.source_type]}</p></div></div>
              <p className="mt-3 text-xs text-slate-400">{r.window_days ? `Délai indiqué : ${r.window_days} jours. ` : ""}Source : {r.source_label || "non précisée"}{r.source_url ? <> · <a href={r.source_url} target="_blank" rel="noreferrer" className="text-emerald-300 underline-offset-2 hover:underline">voir</a></> : null}</p>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-3"><span className="text-[11px] text-slate-500">{r.is_user_confirmed ? "Confirmé par tes soins" : "À confirmer"}</span><div className="flex gap-1"><Button variant="ghost" size="icon" aria-label="Modifier le retour" onClick={() => openREdit(r)}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" aria-label="Supprimer le retour" loading={busy === r.id} onClick={() => removeR(r)} className="text-red-400 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></Button></div></div>
            </Card>
          ); })}</div>
        )
      )}

      <Modal open={wOpen} onClose={() => { if (!wSaving) { setWOpen(false); setWEdit(null); } }} title={wEdit ? "Modifier la garantie" : "Nouvelle garantie"} description="Renseigne uniquement ce que tu peux vérifier sur ton ticket, ta facture ou ton contrat." footer={<><Button variant="secondary" onClick={() => { setWOpen(false); setWEdit(null); }} disabled={wSaving}>Annuler</Button><Button type="submit" form="warranty-form" loading={wSaving}>Enregistrer</Button></>}>
        <form id="warranty-form" onSubmit={saveW} className="space-y-4" noValidate>
          {wError && <div role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">{wError}</div>}
          {purchases.length > 0 && <Field label="Relier à un achat (facultatif)" htmlFor="w-purchase"><Select id="w-purchase" value={wForm.purchase_id} onChange={(e) => fillWFromPurchase(e.target.value)}><option value="">Aucun achat lié</option>{purchases.map((p) => <option key={p.id} value={p.id}>{p.product_name} · {formatDate(p.purchase_date)}</option>)}</Select></Field>}
          <div className="grid grid-cols-2 gap-4"><Field label="Nom du produit" htmlFor="w-name" required><Input id="w-name" value={wForm.product_name} onChange={(e) => setWForm({ ...wForm, product_name: e.target.value })} maxLength={160} required /></Field><Field label="Magasin" htmlFor="w-store"><Input id="w-store" value={wForm.store_name} onChange={(e) => setWForm({ ...wForm, store_name: e.target.value })} maxLength={120} /></Field></div>
          <div className="grid grid-cols-2 gap-4"><Field label="Date d'achat" htmlFor="w-date" required><Input id="w-date" type="date" value={wForm.purchase_date} onChange={(e) => setWForm({ ...wForm, purchase_date: e.target.value })} required /></Field><Field label="Type de garantie" htmlFor="w-type"><Select id="w-type" value={wForm.warranty_type} onChange={(e) => setWForm({ ...wForm, warranty_type: e.target.value as WarrantyType })}><option value="unknown">Je ne sais pas / non précisé</option><option value="legal">Garantie légale</option><option value="commercial">Garantie commerciale</option><option value="extended">Garantie étendue</option></Select></Field></div>
          {wForm.warranty_type === "legal" && <p className="rounded-xl border border-amber-400/20 bg-amber-400/[0.07] p-3 text-xs leading-relaxed text-amber-100">La garantie légale n&apos;a pas de durée universelle : elle dépend de la loi applicable et du produit. SAVELY ne préremplit aucune durée. Indique celle qui figure sur ton document officiel ou laisse vide si tu ne sais pas.</p>}
          <div className="grid grid-cols-2 gap-4"><Field label="Durée (mois)" htmlFor="w-months" hint="Seulement si elle est indiquée sur un document."><Input id="w-months" type="number" min="1" step="1" inputMode="numeric" value={wForm.duration_months} onChange={(e) => setWForm({ ...wForm, duration_months: e.target.value })} placeholder="Ex. 24" /></Field><Field label="Date de fin (si connue)" htmlFor="w-end" hint={wPreview ? `Calculée depuis la durée : ${formatDate(wPreview)}. Laisse vide pour l'utiliser.` : "Ou laisse SAVELY calculer depuis le nombre de mois."}><Input id="w-end" type="date" value={wForm.end_date} onChange={(e) => setWForm({ ...wForm, end_date: e.target.value })} /></Field></div>
          <div className="grid grid-cols-2 gap-4"><Field label="Source de l'information" htmlFor="w-src" hint="Ex. ticket de caisse, contrat, fiche produit."><Input id="w-src" value={wForm.source_label} onChange={(e) => setWForm({ ...wForm, source_label: e.target.value })} maxLength={160} /></Field><Field label="Lien vers la source (facultatif)" htmlFor="w-url"><Input id="w-url" type="url" value={wForm.source_url} onChange={(e) => setWForm({ ...wForm, source_url: e.target.value })} placeholder="https://…" /></Field></div>
          <Field label="Notes" htmlFor="w-notes"><Textarea id="w-notes" value={wForm.notes} onChange={(e) => setWForm({ ...wForm, notes: e.target.value })} maxLength={1000} /></Field>
          <label className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-sm text-slate-200"><input type="checkbox" checked={wForm.is_user_confirmed} onChange={(e) => setWForm({ ...wForm, is_user_confirmed: e.target.checked })} className="mt-0.5 h-4 w-4 accent-emerald-500" /><span>Je confirme avoir vérifié ces informations et leur source.</span></label>
        </form>
      </Modal>

      <Modal open={rOpen} onClose={() => { if (!rSaving) { setROpen(false); setREdit(null); } }} title={rEdit ? "Modifier le retour" : "Nouvelle date limite de retour"} description="La date doit être renseignée d'après le magasin ou confirmée par toi." footer={<><Button variant="secondary" onClick={() => { setROpen(false); setREdit(null); }} disabled={rSaving}>Annuler</Button><Button type="submit" form="return-form" loading={rSaving}>Enregistrer</Button></>}>
        <form id="return-form" onSubmit={saveR} className="space-y-4" noValidate>
          {rError && <div role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">{rError}</div>}
          <Field label="Achat concerné" htmlFor="r-purchase" required><Select id="r-purchase" value={rForm.purchase_id} onChange={(e) => fillRFromPurchase(e.target.value)} required><option value="">Choisir un achat…</option>{purchases.map((p) => <option key={p.id} value={p.id}>{p.product_name} · {formatDate(p.purchase_date)}{p.store_name ? ` · ${p.store_name}` : ""}</option>)}</Select></Field>
          <div className="grid grid-cols-2 gap-4"><Field label="Date d'achat" htmlFor="r-date" required><Input id="r-date" type="date" value={rForm.purchase_date} onChange={(e) => setRForm({ ...rForm, purchase_date: e.target.value })} required /></Field><Field label="Délai de retour (jours)" htmlFor="r-days" hint="Remplit la date limite automatiquement."><Input id="r-days" type="number" min="1" step="1" inputMode="numeric" value={rForm.window_days} onChange={(e) => { const v = e.target.value; setRForm({ ...rForm, window_days: v, deadline_date: v && rForm.purchase_date ? addDays(rForm.purchase_date, Number(v)) : rForm.deadline_date }); }} placeholder="Ex. 14, 30" /></Field></div>
          <Field label="Date limite de retour" htmlFor="r-deadline" required hint={rPreview ? `Calculée depuis le délai : ${formatDate(rPreview)}.` : "Telle qu'indiquée par le magasin, ou calculée depuis le délai."}><Input id="r-deadline" type="date" value={rForm.deadline_date} onChange={(e) => setRForm({ ...rForm, deadline_date: e.target.value })} required /></Field>
          <Field label="Origine de la politique" htmlFor="r-src-type"><Select id="r-src-type" value={rForm.source_type} onChange={(e) => setRForm({ ...rForm, source_type: e.target.value as ReturnSourceType })}>{Object.keys(RS_LABEL).map((k) => <option key={k} value={k}>{RS_LABEL[k as ReturnSourceType]}</option>)}</Select></Field>
          <div className="grid grid-cols-2 gap-4"><Field label="Source / justificatif" htmlFor="r-src"><Input id="r-src" value={rForm.source_label} onChange={(e) => setRForm({ ...rForm, source_label: e.target.value })} placeholder="Ex. ticket, conditions du magasin" maxLength={160} /></Field><Field label="Lien (facultatif)" htmlFor="r-url"><Input id="r-url" type="url" value={rForm.source_url} onChange={(e) => setRForm({ ...rForm, source_url: e.target.value })} placeholder="https://…" /></Field></div>
          <Field label="Notes" htmlFor="r-notes"><Textarea id="r-notes" value={rForm.notes} onChange={(e) => setRForm({ ...rForm, notes: e.target.value })} maxLength={1000} /></Field>
          <label className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-sm text-slate-200"><input type="checkbox" checked={rForm.is_user_confirmed} onChange={(e) => setRForm({ ...rForm, is_user_confirmed: e.target.checked })} className="mt-0.5 h-4 w-4 accent-emerald-500" /><span>Je confirme cette date limite ou la politique de retour appliquée.</span></label>
        </form>
      </Modal>
    </div>
  );
}
