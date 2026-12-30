"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BellRing, CheckCircle2, KeyRound, LogOut, Save, ShieldAlert, Smartphone, Trash2, UserRound } from "lucide-react";
import { Badge, Button, Card, Field, Input, PageHeader, Select } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { Profile, UserPreferences } from "@/lib/types";

const PREF_ROWS: { key: keyof Pick<UserPreferences, "notify_payments" | "notify_returns" | "notify_warranties" | "notify_documents" | "notify_promotions" | "notify_savings">; label: string; desc: string }[] = [
  { key: "notify_payments", label: "Paiements à venir", desc: "Rappel avant chaque prélèvement d'abonnement." },
  { key: "notify_returns", label: "Dates limites de retour", desc: "Alerte avant la fin d'un délai de retour." },
  { key: "notify_warranties", label: "Fins de garantie", desc: "Alerte quand une garantie enregistrée arrive à échéance." },
  { key: "notify_documents", label: "Documents à compléter", desc: "Rappel quand un achat récent n'a ni ticket ni facture." },
  { key: "notify_savings", label: "Opportunités d'économies", desc: "Suggestions liées à tes abonnements." },
  { key: "notify_promotions", label: "Promotions", desc: "Informations sur le catalogue de promotions (désactivé par défaut)." }
];

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? "bg-emerald-500" : "bg-white/10"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-6" : "left-1"}`} /></button>;
}

export function SettingsClient({ userId, email, initialProfile, initialPrefs, pushPublicKey }: { userId: string; email: string; initialProfile: Profile; initialPrefs: UserPreferences; pushPublicKey: string | null }) {
  const router = useRouter();
  const [fullName, setFullName] = useState(initialProfile.full_name ?? "");
  const [currency, setCurrency] = useState(initialProfile.currency || "EUR");
  const [prefs, setPrefs] = useState<UserPreferences>(initialPrefs);
  const [savingProfile, setSavingProfile] = useState(false); const [savingPrefs, setSavingPrefs] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null); const [profileErr, setProfileErr] = useState<string | null>(null);
  const [prefsMsg, setPrefsMsg] = useState<string | null>(null); const [prefsErr, setPrefsErr] = useState<string | null>(null);
  const [pushSupported, setPushSupported] = useState(false); const [permission, setPermission] = useState<string>("default"); const [pushBusy, setPushBusy] = useState(false); const [pushMsg, setPushMsg] = useState<string | null>(null); const [pushErr, setPushErr] = useState<string | null>(null);
  const [sendingReset, setSendingReset] = useState(false); const [resetMsg, setResetMsg] = useState<string | null>(null);
  const [confirmText, setConfirmText] = useState(""); const [deleting, setDeleting] = useState(false); const [deleteErr, setDeleteErr] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => { const ok = typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; setPushSupported(ok); if (ok) setPermission(Notification.permission); }, []);

  async function saveProfile() {
    if (fullName.trim().length > 100) { setProfileErr("Le nom est trop long."); return; }
    setSavingProfile(true); setProfileErr(null); setProfileMsg(null);
    try { const supabase = createClient(); const { error } = await supabase.from("profiles").update({ full_name: fullName.trim() || null, currency }).eq("id", userId); if (error) { setProfileErr("Enregistrement impossible. Réessaie."); return; } setProfileMsg("Profil enregistré."); } catch { setProfileErr("Enregistrement impossible. Réessaie."); } finally { setSavingProfile(false); }
  }
  async function savePrefs() {
    setSavingPrefs(true); setPrefsErr(null); setPrefsMsg(null);
    try { const supabase = createClient(); const { error } = await supabase.from("user_preferences").update({ notify_payments: prefs.notify_payments, notify_returns: prefs.notify_returns, notify_warranties: prefs.notify_warranties, notify_documents: prefs.notify_documents, notify_promotions: prefs.notify_promotions, notify_savings: prefs.notify_savings, reminder_days: Number(prefs.reminder_days) || 7 }).eq("user_id", userId); if (error) { setPrefsErr("Enregistrement impossible. Réessaie."); return; } setPrefsMsg("Préférences enregistrées."); } catch { setPrefsErr("Enregistrement impossible. Réessaie."); } finally { setSavingPrefs(false); }
  }

  function urlBase64ToUint8Array(base64String: string): Uint8Array {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4); const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const raw = atob(base64); const arr = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i); return arr;
  }

  async function enablePush() {
    setPushErr(null); setPushMsg(null); if (!pushPublicKey) { setPushErr("Notifications push non configurées sur ce déploiement : la clé publique VAPID est absente."); return; }
    if (!pushSupported) { setPushErr("Ce navigateur ne prend pas en charge les notifications push web. Sur iPhone, installe d'abord SAVELY sur l'écran d'accueil (iOS 16.4 ou plus)."); return; }
    setPushBusy(true);
    try {
      const perm = await Notification.requestPermission(); setPermission(perm); if (perm !== "granted") { setPushErr("Autorisation refusée. Tu peux la réactiver dans les réglages du navigateur ou de l'appareil."); return; }
      const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(pushPublicKey) });
      const json = sub.toJSON(); const p256dh = json.keys?.p256dh; const auth = json.keys?.auth; if (!p256dh || !auth) { setPushErr("Abonnement push incomplet. Réessaie."); return; }
      const res = await fetch("/api/push/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint, p256dh, auth, userAgent: navigator.userAgent }) });
      if (!res.ok) { const d = (await res.json().catch(() => ({}))) as { message?: string }; setPushErr(d.message || "Impossible d'enregistrer l'abonnement push."); return; }
      const supabase = createClient(); await supabase.from("user_preferences").update({ push_enabled: true }).eq("user_id", userId); setPrefs((p) => ({ ...p, push_enabled: true })); setPushMsg("Notifications push activées sur cet appareil.");
    } catch { setPushErr("Activation push impossible. Vérifie que l'application est servie en HTTPS."); } finally { setPushBusy(false); }
  }
  async function disablePush() {
    setPushErr(null); setPushMsg(null); setPushBusy(true);
    try {
      const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription();
      if (sub) { await fetch("/api/push/subscribe", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => undefined); await sub.unsubscribe().catch(() => undefined); }
      const supabase = createClient(); await supabase.from("user_preferences").update({ push_enabled: false }).eq("user_id", userId); setPrefs((p) => ({ ...p, push_enabled: false })); setPushMsg("Notifications push désactivées sur cet appareil.");
    } catch { setPushErr("Désactivation impossible sur cet appareil."); } finally { setPushBusy(false); }
  }

  async function sendReset() {
    setSendingReset(true); setResetMsg(null);
    try { const supabase = createClient(); const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` }); setResetMsg(error ? "Impossible d'envoyer l'e-mail pour le moment." : "Lien de réinitialisation envoyé à ton adresse e-mail."); } catch { setResetMsg("Impossible d'envoyer l'e-mail pour le moment."); } finally { setSendingReset(false); }
  }
  async function signOut() { setSigningOut(true); try { await createClient().auth.signOut(); } catch { /* ignore */ } router.replace("/"); router.refresh(); }
  async function deleteAccount() {
    if (confirmText.trim().toUpperCase() !== "SUPPRIMER") { setDeleteErr("Tape SUPPRIMER en majuscules pour confirmer."); return; }
    setDeleting(true); setDeleteErr(null);
    try {
      const res = await fetch("/api/account/delete", { method: "DELETE" }); const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) { setDeleteErr(data.message || "La suppression du compte a échoué. Réessaie ou contacte le support."); return; }
      try { await createClient().auth.signOut(); } catch { /* ignore */ }
      router.replace("/"); router.refresh();
    } catch { setDeleteErr("La suppression du compte a échoué. Vérifie ta connexion."); } finally { setDeleting(false); }
  }

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title="Paramètres" description="Ton profil, tes préférences de notification, ta sécurité et la gestion de ton compte." />

      <Card className="p-5 sm:p-6">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300"><UserRound className="h-5 w-5" /></span><div><h2 className="text-[15px] font-semibold text-white">Profil</h2><p className="text-xs text-slate-400">Connecté avec {email}</p></div></div>
        {profileErr && <p role="alert" className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{profileErr}</p>}{profileMsg && <p role="status" className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-100"><CheckCircle2 className="h-4 w-4" />{profileMsg}</p>}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Nom complet" htmlFor="set-name"><Input id="set-name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} autoComplete="name" /></Field>
          <Field label="Devise d'affichage" htmlFor="set-currency" hint="Utilisée pour tous les montants de l'application."><Select id="set-currency" value={currency} onChange={(e) => setCurrency(e.target.value)}><option value="EUR">Euro (€)</option><option value="USD">Dollar américain ($)</option><option value="GBP">Livre sterling (£)</option><option value="CHF">Franc suisse</option><option value="CAD">Dollar canadien</option></Select></Field>
        </div>
        <div className="mt-4 flex justify-end"><Button onClick={saveProfile} loading={savingProfile}><Save className="h-4 w-4" /> Enregistrer le profil</Button></div>
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300"><BellRing className="h-5 w-5" /></span><div><h2 className="text-[15px] font-semibold text-white">Notifications</h2><p className="text-xs text-slate-400">Choisis les catégories qui t&apos;envoient des alertes dans l&apos;application.</p></div></div>
        {prefsErr && <p role="alert" className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{prefsErr}</p>}{prefsMsg && <p role="status" className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-100">{prefsMsg}</p>}
        <div className="mt-5 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-white/[0.02]">
          {PREF_ROWS.map((row) => (<div key={row.key} className="flex items-center justify-between gap-4 px-4 py-3.5"><div><p className="text-sm font-medium text-white">{row.label}</p><p className="mt-0.5 text-xs text-slate-400">{row.desc}</p></div><Toggle checked={Boolean(prefs[row.key])} onChange={(v) => setPrefs({ ...prefs, [row.key]: v })} label={row.label} /></div>))}
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><Field label="M&apos;alerter combien de jours avant une échéance ?" htmlFor="set-days" className="sm:w-72"><Select id="set-days" value={String(prefs.reminder_days)} onChange={(e) => setPrefs({ ...prefs, reminder_days: Number(e.target.value) })}><option value="3">3 jours avant</option><option value="7">7 jours avant</option><option value="14">14 jours avant</option><option value="30">30 jours avant</option></Select></Field><Button onClick={savePrefs} loading={savingPrefs}><Save className="h-4 w-4" /> Enregistrer les préférences</Button></div>
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300"><Smartphone className="h-5 w-5" /></span><div><h2 className="text-[15px] font-semibold text-white">Notifications push web</h2><p className="text-xs text-slate-400">Sur iPhone : installe SAVELY sur l&apos;écran d&apos;accueil (iOS 16.4+) puis active les push ici.</p></div></div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs"><Badge tone={prefs.push_enabled ? "emerald" : "slate"}>Push {prefs.push_enabled ? "activées" : "désactivées"}</Badge><Badge tone={permission === "granted" ? "emerald" : permission === "denied" ? "red" : "slate"}>Permission : {permission === "granted" ? "accordée" : permission === "denied" ? "refusée" : "non demandée"}</Badge></div>
        {!pushPublicKey && <p className="mt-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.07] p-3 text-xs leading-relaxed text-amber-100">Notifications push non configurées sur ce serveur : la clé publique VAPID (NEXT_PUBLIC_VAPID_PUBLIC_KEY) est absente. Les alertes dans l&apos;application fonctionnent normalement ; aucun envoi push n&apos;est simulé.</p>}
        {pushErr && <p role="alert" className="mt-3 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{pushErr}</p>}{pushMsg && <p role="status" className="mt-3 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-100">{pushMsg}</p>}
        <div className="mt-4 flex flex-wrap gap-2">{prefs.push_enabled ? <Button variant="secondary" onClick={disablePush} loading={pushBusy}>Désactiver les push sur cet appareil</Button> : <Button onClick={enablePush} loading={pushBusy}>Activer les notifications push</Button>}</div>
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300"><KeyRound className="h-5 w-5" /></span><div><h2 className="text-[15px] font-semibold text-white">Sécurité</h2><p className="text-xs text-slate-400">Gère ton mot de passe et ta session.</p></div></div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-slate-400">Adresse de connexion : <span className="text-slate-200">{email}</span></p><div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={sendReset} loading={sendingReset}>Envoyer un lien de réinitialisation</Button><Button variant="ghost" onClick={signOut} loading={signingOut}><LogOut className="h-4 w-4" /> Se déconnecter</Button></div></div>
        {resetMsg && <p className="mt-3 text-sm text-emerald-200">{resetMsg}</p>}
      </Card>

      <Card className="border-red-500/20 bg-gradient-to-b from-red-500/[0.06] to-transparent p-5 sm:p-6">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-red-500/10 text-red-300"><ShieldAlert className="h-5 w-5" /></span><div><h2 className="text-[15px] font-semibold text-white">Suppression du compte</h2><p className="text-xs text-slate-400">Action définitive et irréversible.</p></div></div>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">La suppression efface ton compte, ton profil, tes abonnements, achats, documents, garanties, retours, notifications et préférences. Télécharge ce que tu veux conserver avant de continuer. Tape <span className="font-mono font-semibold text-red-300">SUPPRIMER</span> pour confirmer.</p>
        {deleteErr && <p role="alert" className="mt-3 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{deleteErr}</p>}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row"><Input value={confirmText} onChange={(e) => setConfirmText(e.target.value)} placeholder="SUPPRIMER" aria-label="Tape SUPPRIMER pour confirmer" className="sm:w-56" /><Button variant="danger" onClick={deleteAccount} loading={deleting} disabled={confirmText.trim().toUpperCase() !== "SUPPRIMER"}><Trash2 className="h-4 w-4" /> Supprimer définitivement mon compte</Button></div>
      </Card>
    </div>
  );
}
