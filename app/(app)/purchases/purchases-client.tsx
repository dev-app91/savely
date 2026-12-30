"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Camera, FileText, ImageIcon, Pencil, Plus, ReceiptText, ShoppingBag, Trash2 } from "lucide-react";
import { Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { DocumentKind, Purchase, SavedDocument } from "@/lib/types";
import { PURCHASE_CATEGORIES, formatCurrency, formatDate, sanitizeFileName, todayISO } from "@/lib/utils";

const MAX_SIZE = 10 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
const DOC_TYPES = [...IMAGE_TYPES, "application/pdf"];

interface FormState { product_name: string; store_name: string; price: string; purchase_date: string; category: string; barcode: string; notes: string; }
const EMPTY: FormState = { product_name: "", store_name: "", price: "", purchase_date: todayISO(), category: "Alimentation", barcode: "", notes: "" };

export function PurchasesClient({ userId, initialPurchases, initialDocuments, currency, openNew }: { userId: string; initialPurchases: Purchase[]; initialDocuments: SavedDocument[]; currency: string; openNew: boolean }) {
  const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
  const [docs, setDocs] = useState<SavedDocument[]>(initialDocuments);
  const [open, setOpen] = useState(openNew);
  const [editing, setEditing] = useState<Purchase | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [photo, setPhoto] = useState<File | null>(null);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [invoice, setInvoice] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const docsByPurchase = useMemo(() => { const m = new Map<string, SavedDocument[]>(); for (const d of docs) { if (d.purchase_id) m.set(d.purchase_id, [...(m.get(d.purchase_id) ?? []), d]); } return m; }, [docs]);
  const filtered = useMemo(() => { const q = query.trim().toLowerCase(); if (!q) return purchases; return purchases.filter((p) => `${p.product_name} ${p.store_name ?? ""} ${p.category} ${p.barcode ?? ""}`.toLowerCase().includes(q)); }, [purchases, query]);
  const total = purchases.reduce((acc, p) => acc + Number(p.price || 0), 0);

  function resetFiles() { setPhoto(null); setReceipt(null); setInvoice(null); }
  function openCreate() { setEditing(null); setForm({ ...EMPTY, purchase_date: todayISO() }); resetFiles(); setError(null); setNotice(null); setOpen(true); }
  function openEdit(p: Purchase) {
    setEditing(p); setForm({ product_name: p.product_name, store_name: p.store_name ?? "", price: String(p.price), purchase_date: p.purchase_date, category: p.category || "Autre", barcode: p.barcode ?? "", notes: p.notes ?? "" }); resetFiles(); setError(null); setNotice(null); setOpen(true);
  }

  function validFile(file: File, allowed: string[]): string | null {
    if (!allowed.includes(file.type)) return `Format non accepté pour « ${file.name} ». Formats autorisés : ${allowed.includes("application/pdf") ? "JPG, PNG, WebP, HEIC ou PDF" : "JPG, PNG, WebP ou HEIC"}.`;
    if (file.size > MAX_SIZE) return `« ${file.name} » dépasse 10 Mo.`;
    return null;
  }

  async function uploadOne(file: File, kind: DocumentKind | "product_photo", purchase: Purchase): Promise<{ doc?: SavedDocument; photoPath?: string; error?: string }> {
    const supabase = createClient();
    const folder = kind === "product_photo" ? "photos" : kind === "receipt" ? "receipts" : "invoices";
    const path = `${userId}/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(file.name)}`;
    const { error: upErr } = await supabase.storage.from("documents").upload(path, file, { upsert: false, contentType: file.type });
    if (upErr) return { error: `Échec de l'envoi de « ${file.name} » : ${upErr.message}` };
    if (kind === "product_photo") {
      const { error: updErr } = await supabase.from("purchases").update({ photo_path: path }).eq("id", purchase.id).eq("user_id", userId);
      if (updErr) return { error: `Photo envoyée mais non rattachée à l'achat.` };
      return { photoPath: path };
    }
    const { data, error: dbErr } = await supabase.from("documents").insert({ user_id: userId, purchase_id: purchase.id, kind, title: file.name.slice(0, 160), store_name: purchase.store_name, document_date: purchase.purchase_date, amount: purchase.price, file_path: path, mime_type: file.type, file_size: file.size, status: "uploaded" }).select().single();
    if (dbErr || !data) { await supabase.storage.from("documents").remove([path]).catch(() => undefined); return { error: `Le document « ${file.name} » n'a pas pu être enregistré.` }; }
    return { doc: data as SavedDocument };
  }

  async function save(e: FormEvent) {
    e.preventDefault(); setError(null);
    const product_name = form.product_name.trim();
    const price = Number(form.price.replace(",", "."));
    if (product_name.length < 1) { setError("Indique le nom du produit."); return; }
    if (!Number.isFinite(price) || price < 0) { setError("Saisis un prix valide."); return; }
    if (!form.purchase_date) { setError("Indique la date d'achat."); return; }
    for (const f of [photo, receipt, invoice]) { if (!f) continue; const err = validFile(f, f === receipt || f === invoice ? DOC_TYPES : IMAGE_TYPES); if (err) { setError(err); return; } }
    const payload = { product_name, store_name: form.store_name.trim() || null, price, purchase_date: form.purchase_date, category: form.category || "Autre", barcode: form.barcode.trim() || null, notes: form.notes.trim() || null };
    setSaving(true);
    try {
      const supabase = createClient();
      let saved: Purchase;
      if (editing) {
        const { data, error: err } = await supabase.from("purchases").update(payload).eq("id", editing.id).eq("user_id", userId).select().single();
        if (err || !data) { setError("La modification a échoué. Réessaie."); return; }
        saved = data as Purchase;
      } else {
        const { data, error: err } = await supabase.from("purchases").insert({ ...payload, user_id: userId }).select().single();
        if (err || !data) { setError("L'enregistrement de l'achat a échoué. Réessaie."); return; }
        saved = data as Purchase;
      }
      const problems: string[] = []; const newDocs: SavedDocument[] = []; let nextPhoto: string | null = saved.photo_path ?? null;
      if (photo) { const r = await uploadOne(photo, "product_photo", saved); if (r.photoPath) nextPhoto = r.photoPath; if (r.error) problems.push(r.error); }
      if (receipt) { const r = await uploadOne(receipt, "receipt", saved); if (r.doc) newDocs.push(r.doc); if (r.error) problems.push(r.error); }
      if (invoice) { const r = await uploadOne(invoice, "invoice", saved); if (r.doc) newDocs.push(r.doc); if (r.error) problems.push(r.error); }
      saved = { ...saved, photo_path: nextPhoto };
      setPurchases((prev) => editing ? prev.map((p) => p.id === saved.id ? saved : p) : [saved, ...prev]);
      if (newDocs.length) setDocs((prev) => [...newDocs, ...prev]);
      setOpen(false); setEditing(null); resetFiles();
      if (problems.length) { setNotice(`Achat enregistré, mais certains fichiers posent problème : ${problems.join(" ")}`); }
    } catch { setError("Une erreur est survenue pendant l'enregistrement. Vérifie ta connexion."); } finally { setSaving(false); }
  }

  async function remove(p: Purchase) {
    if (!window.confirm(`Supprimer l'achat « ${p.product_name} » ? Ses documents joints seront aussi supprimés. Les garanties liées seront conservées sans achat associé.`)) return;
    setBusyId(p.id);
    try {
      const supabase = createClient();
      const linked = docs.filter((d) => d.purchase_id === p.id);
      const paths = [...linked.map((d) => d.file_path), ...(p.photo_path ? [p.photo_path] : [])];
      if (paths.length) await supabase.storage.from("documents").remove(paths).catch(() => undefined);
      if (linked.length) await supabase.from("documents").delete().eq("purchase_id", p.id).eq("user_id", userId);
      const { error: err } = await supabase.from("purchases").delete().eq("id", p.id).eq("user_id", userId);
      if (err) { window.alert("La suppression a échoué. Réessaie."); return; }
      setPurchases((prev) => prev.filter((x) => x.id !== p.id));
      setDocs((prev) => prev.filter((d) => d.purchase_id !== p.id));
    } catch { window.alert("La suppression a échoué. Réessaie."); } finally { setBusyId(null); }
  }

  const fileClass = "file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-emerald-400/15 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-200";

  return (
    <div className="animate-fade-in">
      <PageHeader title="Achats" description="Chaque achat avec sa photo, son ticket, sa facture et son code-barres. Tout est relié à ton compte." action={<Button onClick={openCreate}><Plus className="h-4 w-4" /> Ajouter un achat</Button>} />
      {notice && <div role="status" className="mb-4 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">{notice}</div>}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400"><Badge tone="emerald">{purchases.length} achat{purchases.length > 1 ? "s" : ""}</Badge><span>Total enregistré : <span className="font-semibold text-white">{formatCurrency(total, currency)}</span></span></div>
        {purchases.length > 0 && <div className="sm:w-72"><Input placeholder="Rechercher un produit, un magasin…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Rechercher un achat" /></div>}
      </div>

      {purchases.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="Aucun achat enregistré" description="Ajoute un premier achat : nom du produit, magasin, prix et date. Tu peux joindre la photo, le ticket et la facture en même temps." action={<Button onClick={openCreate}><Plus className="h-4 w-4" /> Ajouter un achat</Button>} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="Aucun résultat" description="Aucun achat ne correspond à ta recherche." action={<Button variant="secondary" onClick={() => setQuery("")}>Effacer la recherche</Button>} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => {
            const linked = docsByPurchase.get(p.id) ?? [];
            const receipts = linked.filter((d) => d.kind === "receipt").length; const invoices = linked.filter((d) => d.kind === "invoice").length;
            return (
              <Card key={p.id} className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-600/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20"><ShoppingBag className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <h3 className="truncate text-[15px] font-semibold text-white">{p.product_name}</h3>
                      <p className="mt-0.5 text-xs text-slate-400">{p.store_name || "Magasin non renseigné"} · {formatDate(p.purchase_date)}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5"><Badge tone="slate">{p.category}</Badge>{receipts > 0 && <Badge tone="emerald"><ReceiptText className="h-3 w-3" /> {receipts} ticket{receipts > 1 ? "s" : ""}</Badge>}{invoices > 0 && <Badge tone="blue"><FileText className="h-3 w-3" /> {invoices} facture{invoices > 1 ? "s" : ""}</Badge>}{p.photo_path && <Badge tone="violet"><ImageIcon className="h-3 w-3" /> Photo</Badge>}{p.barcode && <Badge tone="slate">Code-barres</Badge>}</div>
                    </div>
                  </div>
                  <p className="shrink-0 text-right text-lg font-semibold tracking-tight text-white">{formatCurrency(Number(p.price), currency)}</p>
                </div>
                {p.notes && <p className="mt-3 line-clamp-2 rounded-xl bg-white/[0.03] px-3 py-2 text-xs italic text-slate-400">{p.notes}</p>}
                <div className="mt-3 flex items-center justify-end gap-1.5 border-t border-white/[0.05] pt-3">
                  <Button variant="secondary" size="sm" onClick={() => openEdit(p)}><Pencil className="h-3.5 w-3.5" /> Modifier</Button>
                  <Button variant="ghost" size="sm" loading={busyId === p.id} onClick={() => remove(p)} className="text-red-400 hover:bg-red-500/10 hover:text-red-300"><Trash2 className="h-3.5 w-3.5" /> Supprimer</Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={open} onClose={() => { if (!saving) { setOpen(false); setEditing(null); } }} title={editing ? "Modifier l'achat" : "Nouvel achat"} description="Les fichiers joins sont stockés dans ton espace privé." footer={<><Button variant="secondary" onClick={() => { setOpen(false); setEditing(null); }} disabled={saving}>Annuler</Button><Button type="submit" form="purchase-form" loading={saving}>{editing ? "Enregistrer" : "Ajouter l'achat"}</Button></>}>
        <form id="purchase-form" onSubmit={save} className="space-y-4" noValidate>
          {error && <div role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
          <Field label="Nom du produit" htmlFor="pur-name" required><Input id="pur-name" value={form.product_name} onChange={(e) => setForm({ ...form, product_name: e.target.value })} placeholder="Ex. Casque audio sans fil" maxLength={160} required /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Magasin" htmlFor="pur-store"><Input id="pur-store" value={form.store_name} onChange={(e) => setForm({ ...form, store_name: e.target.value })} placeholder="Ex. Enseigne, marché…" maxLength={120} /></Field>
            <Field label="Prix" htmlFor="pur-price" required><Input id="pur-price" type="number" inputMode="decimal" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="49,90" required /></Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Date d'achat" htmlFor="pur-date" required><Input id="pur-date" type="date" value={form.purchase_date} onChange={(e) => setForm({ ...form, purchase_date: e.target.value })} required /></Field>
            <Field label="Catégorie" htmlFor="pur-cat"><Select id="pur-cat" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{PURCHASE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</Select></Field>
          </div>
          <Field label="Code-barres (facultatif)" htmlFor="pur-barcode"><Input id="pur-barcode" value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} placeholder="EAN-13, UPC…" maxLength={80} inputMode="numeric" /></Field>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 space-y-4">
            <p className="flex items-center gap-2 text-sm font-medium text-white"><Camera className="h-4 w-4 text-emerald-300" /> Photos et documents <span className="font-normal text-slate-500">(facultatif)</span></p>
            <Field label="Photo du produit" htmlFor="pur-photo" hint="Image JPG, PNG, WebP ou HEIC, 10 Mo maximum."><Input id="pur-photo" type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} className={`${fileClass} h-auto py-2`} /></Field>
            <Field label="Ticket de caisse" htmlFor="pur-receipt" hint="Photo ou PDF du ticket."><Input id="pur-receipt" type="file" accept="image/*,application/pdf" onChange={(e) => setReceipt(e.target.files?.[0] ?? null)} className={`${fileClass} h-auto py-2`} /></Field>
            <Field label="Facture" htmlFor="pur-invoice" hint="Photo ou PDF de la facture."><Input id="pur-invoice" type="file" accept="image/*,application/pdf" onChange={(e) => setInvoice(e.target.files?.[0] ?? null)} className={`${fileClass} h-auto py-2`} /></Field>
            {editing && <p className="text-xs text-slate-500">Laisser vide pour conserver les fichiers déjà joints.</p>}
          </div>
          <Field label="Notes" htmlFor="pur-notes"><Textarea id="pur-notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Numéro de série, taille, couleur…" maxLength={1000} /></Field>
        </form>
      </Modal>
    </div>
  );
}
