"use client";

import { useMemo, useRef, useState } from "react";
import { Camera, Eye, FileText, ImageIcon, ReceiptText, Search, Sparkles, Trash2, Upload } from "lucide-react";
import { Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { DocumentKind, Purchase, ReceiptExtraction, SavedDocument } from "@/lib/types";
import { PURCHASE_CATEGORIES, formatCurrency, formatDate, sanitizeFileName, todayISO } from "@/lib/utils";

const MAX_SIZE = 10 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"];
const KIND_LABEL: Record<DocumentKind, string> = { receipt: "Ticket", invoice: "Facture", other: "Autre" };
const KIND_TONE: Record<DocumentKind, "emerald" | "blue" | "slate"> = { receipt: "emerald", invoice: "blue", other: "slate" };
type Filter = "all" | DocumentKind;

interface ReviewState { documentId: string; purchaseId: string | null; product_name: string; store_name: string; date: string; total: string; category: string; kind: DocumentKind; notes: string; createPurchase: boolean; extraction: ReceiptExtraction; }

export function DocumentsClient({ userId, initialDocuments, purchases, currency }: { userId: string; initialDocuments: SavedDocument[]; purchases: Purchase[]; currency: string }) {
  const [docs, setDocs] = useState<SavedDocument[]>(initialDocuments);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [detail, setDetail] = useState<SavedDocument | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [review, setReview] = useState<ReviewState | null>(null);
  const [savingReview, setSavingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const galleryRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((d) => (filter === "all" || d.kind === filter) && (!q || `${d.title} ${d.store_name ?? ""} ${KIND_LABEL[d.kind]} ${d.document_date ?? ""}`.toLowerCase().includes(q)));
  }, [docs, filter, query]);
  const counts = useMemo(() => ({ all: docs.length, receipt: docs.filter((d) => d.kind === "receipt").length, invoice: docs.filter((d) => d.kind === "invoice").length, other: docs.filter((d) => d.kind === "other").length }), [docs]);

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setError(null); setNotice(null);
    const files = Array.from(list);
    for (const f of files) {
      if (!ALLOWED.includes(f.type)) { setError(`« ${f.name} » : format non accepté (JPG, PNG, WebP, HEIC ou PDF uniquement).`); return; }
      if (f.size > MAX_SIZE) { setError(`« ${f.name} » dépasse 10 Mo.`); return; }
    }
    setUploading(true);
    const added: SavedDocument[] = []; const failures: string[] = [];
    try {
      const supabase = createClient();
      for (const f of files) {
        // Classement provisoire selon le format (modifiable ensuite, ou affiné par l'IA sur les images).
        const kind: DocumentKind = f.type === "application/pdf" ? "invoice" : "receipt";
        const path = `${userId}/imports/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(f.name)}`;
        const { error: upErr } = await supabase.storage.from("documents").upload(path, f, { upsert: false, contentType: f.type });
        if (upErr) { failures.push(f.name); continue; }
        const { data, error: dbErr } = await supabase.from("documents").insert({ user_id: userId, kind, title: f.name.replace(/\.[^.]+$/, "").slice(0, 160) || "Document", file_path: path, mime_type: f.type, file_size: f.size, status: "uploaded" }).select().single();
        if (dbErr || !data) { await supabase.storage.from("documents").remove([path]).catch(() => undefined); failures.push(f.name); continue; }
        added.push(data as SavedDocument);
      }
      if (added.length) { setDocs((prev) => [...added, ...prev]); setNotice(`${added.length} document${added.length > 1 ? "s" : ""} importé${added.length > 1 ? "s" : ""}. Classe-les et complète leurs informations.`); }
      if (failures.length) setError(`Échec de l'envoi pour : ${failures.join(", ")}.`);
    } catch { setError("L'import a échoué. Vérifie ta connexion et réessaie."); } finally { setUploading(false); if (galleryRef.current) galleryRef.current.value = ""; if (cameraRef.current) cameraRef.current.value = ""; if (pdfRef.current) pdfRef.current.value = ""; }
  }

  async function openDetail(doc: SavedDocument) {
    setDetail(doc); setEditTitle(doc.title); setPreviewUrl(null); setError(null); setLoadingPreview(true);
    try {
      const supabase = createClient();
      const { data, error: err } = await supabase.storage.from("documents").createSignedUrl(doc.file_path, 900);
      if (!err && data?.signedUrl) setPreviewUrl(data.signedUrl); else setError("Impossible de charger l'aperçu de ce document.");
    } catch { setError("Impossible de charger l'aperçu de ce document."); } finally { setLoadingPreview(false); }
  }

  async function updateDoc(id: string, patch: Partial<SavedDocument>): Promise<SavedDocument | null> {
    try {
      const supabase = createClient();
      const { data, error: err } = await supabase.from("documents").update(patch).eq("id", id).eq("user_id", userId).select().single();
      if (err || !data) { setError("La mise à jour du document a échoué."); return null; }
      const updated = data as SavedDocument; setDocs((prev) => prev.map((x) => x.id === id ? updated : x)); setDetail((d) => d && d.id === id ? updated : d); return updated;
    } catch { setError("La mise à jour du document a échoué."); return null; }
  }

  async function remove(doc: SavedDocument) {
    if (!window.confirm(`Supprimer définitivement « ${doc.title} » ? Cette action est irréversible.`)) return;
    setDeletingId(doc.id); setError(null);
    try {
      const supabase = createClient();
      await supabase.storage.from("documents").remove([doc.file_path]).catch(() => undefined);
      const { error: err } = await supabase.from("documents").delete().eq("id", doc.id).eq("user_id", userId);
      if (err) { setError("La suppression a échoué. Réessaie."); return; }
      setDocs((prev) => prev.filter((d) => d.id !== doc.id)); if (detail?.id === doc.id) setDetail(null);
    } catch { setError("La suppression a échoué. Réessaie."); } finally { setDeletingId(null); }
  }

  async function analyze(doc: SavedDocument) {
    setAnalyzing(true); setError(null);
    try {
      const res = await fetch("/api/ai/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ documentId: doc.id }) });
      const data = (await res.json()) as { extraction?: ReceiptExtraction; message?: string; error?: string };
      if (!res.ok || !data.extraction) { setError(data.message || "L'analyse IA n'a pas pu aboutir. Tu peux saisir les informations manuellement."); return; }
      const ex = data.extraction;
      const firstItem = ex.items?.[0]?.name ?? "";
      setReview({ documentId: doc.id, purchaseId: doc.purchase_id, product_name: firstItem || ex.store_name || "Achat", store_name: ex.store_name ?? "", date: ex.document_date ?? doc.document_date ?? todayISO(), total: ex.total !== null && ex.total !== undefined ? String(ex.total) : (doc.amount !== null ? String(doc.amount) : ""), category: ex.category && PURCHASE_CATEGORIES.includes(ex.category) ? ex.category : "Autre", kind: ex.document_kind, notes: [ex.warranty_info ? `Garantie mentionnée : ${ex.warranty_info}` : "", ex.return_policy_info ? `Retour mentionné : ${ex.return_policy_info}` : ""].filter(Boolean).join("\n"), createPurchase: !doc.purchase_id, extraction: ex });
      const updated = await updateDoc(doc.id, { ai_extract: ex, status: "processed" });
      if (updated) setDetail(updated);
    } catch { setError("L'analyse IA a échoué. Tu peux saisir les informations manuellement."); } finally { setAnalyzing(false); }
  }

  async function confirmReview() {
    if (!review) return; setReviewError(null);
    const total = review.total.trim() === "" ? null : Number(review.total.replace(",", "."));
    if (total !== null && (!Number.isFinite(total) || total < 0)) { setReviewError("Montant total invalide."); return; }
    if (review.createPurchase && !review.purchaseId && review.product_name.trim().length === 0) { setReviewError("Indique le nom du produit pour créer l'achat."); return; }
    if (review.createPurchase && !review.purchaseId && !review.date) { setReviewError("Indique la date d'achat."); return; }
    setSavingReview(true);
    try {
      const supabase = createClient();
      let purchaseId = review.purchaseId;
      if (review.createPurchase && !purchaseId) {
        const { data, error: pErr } = await supabase.from("purchases").insert({ user_id: userId, product_name: review.product_name.trim(), store_name: review.store_name.trim() || null, price: total ?? 0, purchase_date: review.date, category: review.category, notes: review.notes.trim() || null }).select("id").single();
        if (pErr || !data) { setReviewError("Impossible de créer l'achat associé. Réessaie."); return; }
        purchaseId = (data as { id: string }).id;
      }
      const { data, error: dErr } = await supabase.from("documents").update({ kind: review.kind, title: review.store_name.trim() ? `${review.store_name.trim()} — ${review.date}` : review.extraction.store_name ? `${review.extraction.store_name} — ${review.date}` : detail?.title || "Document", store_name: review.store_name.trim() || null, document_date: review.date || null, amount: total, status: "confirmed", ai_extract: review.extraction, purchase_id: purchaseId }).eq("id", review.documentId).eq("user_id", userId).select().single();
      if (dErr || !data) { setReviewError("Impossible d'enregistrer les informations du document. Réessaie."); return; }
      setDocs((prev) => prev.map((x) => x.id === review.documentId ? (data as SavedDocument) : x));
      setDetail(data as SavedDocument); setReview(null); setNotice("Informations vérifiées et enregistrées. Tu peux retrouver l'achat dans la page Achats.");
    } catch { setReviewError("Une erreur est survenue. Réessaie."); } finally { setSavingReview(false); }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="Documents" description="Tickets, factures et justificatifs importés depuis ton téléphone ou en PDF. Stockés dans ton espace privé." action={
        <div className="flex gap-2">
          <input ref={galleryRef} type="file" accept="image/*,application/pdf" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
          <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleFiles(e.target.files)} />
          <input ref={pdfRef} type="file" accept="application/pdf" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
          <Button variant="secondary" onClick={() => cameraRef.current?.click()} disabled={uploading} aria-label="Prendre une photo"><Camera className="h-4 w-4" /><span className="hidden sm:inline">Photo</span></Button>
          <Button variant="secondary" onClick={() => pdfRef.current?.click()} disabled={uploading} aria-label="Importer un PDF"><FileText className="h-4 w-4" /><span className="hidden sm:inline">PDF</span></Button>
          <Button onClick={() => galleryRef.current?.click()} loading={uploading}><Upload className="h-4 w-4" /> Importer</Button>
        </div>
      } />

      {error && <div role="alert" className="mb-4 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-100">{error}</div>}
      {notice && <div role="status" className="mb-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{notice}</div>}

      <div className="mb-5 space-y-3">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">{(["all", "receipt", "invoice", "other"] as Filter[]).map((f) => <button key={f} type="button" onClick={() => setFilter(f)} className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition ${filter === f ? "bg-emerald-500 text-[#03130d]" : "border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"}`}>{f === "all" ? "Tous" : KIND_LABEL[f] + "s"} <span className="opacity-60">({counts[f]})</span></button>)}</div>
        {docs.length > 0 && <div className="relative"><Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" /><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher par magasin, titre, date…" className="pl-10" aria-label="Rechercher un document" /></div>}
      </div>

      {docs.length === 0 ? (
        <EmptyState icon={ReceiptText} title="Aucun document importé" description="Importe une photo de ticket, prends une photo avec ton téléphone ou ajoute un PDF de facture. SAVELY peut ensuite pré-remplir les champs avec l'IA si elle est configurée." action={<Button onClick={() => galleryRef.current?.click()} loading={uploading}><Upload className="h-4 w-4" /> Importer un document</Button>} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Search} title="Aucun document trouvé" description="Modifie ta recherche ou choisis un autre filtre." action={<Button variant="secondary" onClick={() => { setQuery(""); setFilter("all"); }}>Réinitialiser</Button>} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <Card key={d.id} className="card-hover flex flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ring-1 ring-inset ${d.kind === "invoice" ? "bg-sky-400/10 text-sky-300 ring-sky-400/20" : d.kind === "receipt" ? "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20" : "bg-white/[0.06] text-slate-300 ring-white/10"}`}>{d.mime_type === "application/pdf" ? <FileText className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}</span>
                <Badge tone={KIND_TONE[d.kind]}>{KIND_LABEL[d.kind]}</Badge>
              </div>
              <h3 className="mt-3 line-clamp-2 text-sm font-semibold text-white">{d.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{d.store_name || "Magasin non renseigné"}</p>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500"><span>{d.document_date ? formatDate(d.document_date) : `Importé le ${formatDate(d.created_at)}`}</span>{d.amount !== null && <span className="font-semibold text-slate-200">{formatCurrency(Number(d.amount), currency)}</span>}</div>
              <div className="mt-3 flex items-center gap-1 border-t border-white/[0.05] pt-3">
                <Button variant="secondary" size="sm" className="flex-1" onClick={() => openDetail(d)}><Eye className="h-3.5 w-3.5" /> Ouvrir</Button>
                <Button variant="ghost" size="icon" aria-label={`Supprimer ${d.title}`} loading={deletingId === d.id} onClick={() => remove(d)} className="text-red-400 hover:bg-red-500/10 hover:text-red-300"><Trash2 className="h-4 w-4" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={Boolean(detail)} onClose={() => { setDetail(null); setPreviewUrl(null); setError(null); }} title={detail?.title ?? "Document"} description={detail ? `${KIND_LABEL[detail.kind]} · importé le ${formatDate(detail.created_at)}` : undefined} size="xl">
        {detail && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40">
              {loadingPreview ? <div className="flex h-56 items-center justify-center text-sm text-slate-400">Chargement de l&apos;aperçu…</div> : previewUrl ? (detail.mime_type === "application/pdf" ? <iframe src={previewUrl} title="Aperçu du PDF" className="h-[52vh] w-full bg-white" /> : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previewUrl} alt={`Aperçu de ${detail.title}`} className="mx-auto max-h-[52vh] w-auto object-contain" />
              )) : <div className="flex h-40 items-center justify-center px-4 text-center text-sm text-slate-500">Aperçu indisponible. Le fichier reste stocké dans ton espace privé.</div>}
            </div>
            {detail.mime_type === "application/pdf" && previewUrl && <a href={previewUrl} target="_blank" rel="noreferrer" className="inline-flex text-xs font-medium text-emerald-300 hover:text-emerald-200">Ouvrir le PDF dans un nouvel onglet</a>}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Titre du document" htmlFor="doc-title"><Input id="doc-title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} maxLength={160} /></Field>
              <Field label="Type de document" htmlFor="doc-kind" hint="Le type détermine s'il apparaît dans Tickets ou Factures."><Select id="doc-kind" value={detail.kind} onChange={async (e) => { const v = e.target.value as DocumentKind; await updateDoc(detail.id, { kind: v }); }}><option value="receipt">Ticket de caisse</option><option value="invoice">Facture</option><option value="other">Autre document</option></Select></Field>
              <Field label="Magasin" htmlFor="doc-store"><Input id="doc-store" defaultValue={detail.store_name ?? ""} onBlur={async (e) => { const v = e.target.value.trim(); if (v !== (detail.store_name ?? "")) await updateDoc(detail.id, { store_name: v || null }); }} placeholder="Ex. Enseigne, marché…" maxLength={120} /></Field>
              <Field label="Date du document" htmlFor="doc-date"><Input id="doc-date" type="date" value={detail.document_date ?? ""} onChange={async (e) => { await updateDoc(detail.id, { document_date: e.target.value || null }); }} /></Field>
              <Field label="Montant" htmlFor="doc-amount"><Input id="doc-amount" type="number" inputMode="decimal" min="0" step="0.01" defaultValue={detail.amount !== null ? String(detail.amount) : ""} onBlur={async (e) => { const raw = e.target.value.trim(); const n = raw === "" ? null : Number(raw.replace(",", ".")); if (n !== null && (!Number.isFinite(n) || n < 0)) return; if (n !== (detail.amount === null ? null : Number(detail.amount))) await updateDoc(detail.id, { amount: n }); }} placeholder="0,00" /></Field>
              <div className="flex items-end"><Button variant="secondary" className="w-full" onClick={async () => { const v = editTitle.trim(); if (v && v !== detail.title) await updateDoc(detail.id, { title: v }); }}>Enregistrer le titre</Button></div>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5"><Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /><div><p className="text-sm font-medium text-white">Analyse IA du document</p><p className="mt-0.5 text-xs leading-relaxed text-slate-400">Détecte magasin, date, total, articles et mentions de garantie. Tu vérifies et corriges chaque champ avant l&apos;enregistrement.</p></div></div>
                <Button variant="outline" size="sm" loading={analyzing} disabled={!detail.mime_type?.startsWith("image/")} onClick={() => analyze(detail)} className="shrink-0"><Sparkles className="h-3.5 w-3.5" /> Analyser avec l&apos;IA</Button>
              </div>
              {!detail.mime_type?.startsWith("image/") && <p className="mt-2 text-xs text-slate-500">L&apos;analyse IA est disponible uniquement pour les images. Pour un PDF, saisis les champs ci-dessus.</p>}
              {detail.ai_extract && <p className="mt-3 text-xs text-emerald-200/80">Une analyse existe pour ce document{detail.status === "confirmed" ? " et a été confirmée." : " — elle reste à vérifier et confirmer."}</p>}
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <Button variant="danger" size="sm" loading={deletingId === detail.id} onClick={() => remove(detail)}><Trash2 className="h-4 w-4" /> Supprimer le document</Button>
              <Button variant="secondary" size="sm" onClick={() => { setDetail(null); setPreviewUrl(null); }}>Fermer</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={Boolean(review)} onClose={() => { if (!savingReview) setReview(null); }} title="Vérifier l'analyse IA" description="L'IA peut se tromper. Contrôle et corrige chaque champ avant de l'enregistrer." size="lg" footer={<><Button variant="secondary" onClick={() => setReview(null)} disabled={savingReview}>Annuler</Button><Button onClick={confirmReview} loading={savingReview}>Confirmer et enregistrer</Button></>}>
        {review && (
          <div className="space-y-4">
            {review.extraction.warnings.length > 0 && <div className="rounded-xl border border-amber-400/25 bg-amber-400/10 p-3 text-xs leading-relaxed text-amber-100"><p className="font-semibold">Points signalés par l&apos;IA :</p><ul className="mt-1 list-disc pl-4">{review.extraction.warnings.map((w, i) => <li key={i}>{w}</li>)}</ul></div>}
            {reviewError && <div role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">{reviewError}</div>}
            <div className="grid grid-cols-2 gap-4">
              <Field label="Magasin détecté" htmlFor="rv-store"><Input id="rv-store" value={review.store_name} onChange={(e) => setReview({ ...review, store_name: e.target.value })} /></Field>
              <Field label="Date" htmlFor="rv-date"><Input id="rv-date" type="date" value={review.date} onChange={(e) => setReview({ ...review, date: e.target.value })} /></Field>
              <Field label="Montant total" htmlFor="rv-total"><Input id="rv-total" type="number" min="0" step="0.01" value={review.total} onChange={(e) => setReview({ ...review, total: e.target.value })} /></Field>
              <Field label="Type de document" htmlFor="rv-kind"><Select id="rv-kind" value={review.kind} onChange={(e) => setReview({ ...review, kind: e.target.value as DocumentKind })}><option value="receipt">Ticket de caisse</option><option value="invoice">Facture</option><option value="other">Autre</option></Select></Field>
              <Field label="Catégorie" htmlFor="rv-cat"><Select id="rv-cat" value={review.category} onChange={(e) => setReview({ ...review, category: e.target.value })}>{PURCHASE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</Select></Field>
              <Field label="Nom du produit" htmlFor="rv-product"><Input id="rv-product" value={review.product_name} onChange={(e) => setReview({ ...review, product_name: e.target.value })} maxLength={160} /></Field>
            </div>
            {review.extraction.items.length > 0 && <div><p className="mb-1.5 text-[13px] font-medium text-slate-300">Articles détectés ({review.extraction.items.length})</p><div className="max-h-36 overflow-y-auto rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2"><ul className="divide-y divide-white/[0.05] text-xs">{review.extraction.items.map((it, i) => <li key={i} className="flex justify-between gap-3 py-1.5 text-slate-300"><span>{it.name}</span>{it.price !== null && it.price !== undefined && <span className="text-slate-500">{formatCurrency(Number(it.price), review.extraction.currency || currency)}</span>}</li>)}</ul></div></div>}
            {(review.extraction.warranty_info || review.extraction.return_policy_info) && <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-xs leading-relaxed text-slate-300"><p className="font-medium text-slate-200">Mentions lues sur le document</p>{review.extraction.warranty_info && <p className="mt-1">Garantie : {review.extraction.warranty_info}</p>}{review.extraction.return_policy_info && <p className="mt-1">Retour : {review.extraction.return_policy_info}</p>}<p className="mt-2 text-slate-500">Recopiées telles quelles. Aucune durée légale n&apos;est déduite : ajoute la garantie ou le retour dans « Garanties & retours » avec ta source.</p></div>}
            <label className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-sm text-slate-200"><input type="checkbox" checked={review.createPurchase} disabled={Boolean(review.purchaseId)} onChange={(e) => setReview({ ...review, createPurchase: e.target.checked })} className="mt-0.5 h-4 w-4 accent-emerald-500" /><span>Créer un achat avec ces informations{review.purchaseId ? " (déjà lié à un achat)" : ""}</span></label>
            <Field label="Notes à enregistrer" htmlFor="rv-notes"><Textarea id="rv-notes" value={review.notes} onChange={(e) => setReview({ ...review, notes: e.target.value })} maxLength={1000} /></Field>
            {review.extraction.confidence !== null && <p className="text-xs text-slate-500">Confiance déclarée par le modèle : {Math.round((review.extraction.confidence ?? 0) * 100)} %. Ce n&apos;est pas une garantie d&apos;exactitude.</p>}
          </div>
        )}
      </Modal>
    </div>
  );
}
