"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Lock, Mail, User } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button, Field, Input } from "@/components/ui";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { safeRedirectPath } from "@/lib/utils";

type Mode = "login" | "signup" | "forgot" | "reset";

const COPY: Record<Mode, { title: string; subtitle: string; cta: string }> = {
  login: { title: "Bon retour", subtitle: "Connecte-toi pour retrouver tes abonnements, achats et échéances.", cta: "Se connecter" },
  signup: { title: "Crée ton compte SAVELY", subtitle: "Gratuit. Tes données restent privées et accessibles seulement par toi.", cta: "Créer mon compte" },
  forgot: { title: "Mot de passe oublié", subtitle: "Indique ton adresse e-mail : nous t'envoyons un lien sécurisé pour choisir un nouveau mot de passe.", cta: "Envoyer le lien" },
  reset: { title: "Nouveau mot de passe", subtitle: "Choisis un mot de passe d'au moins 8 caractères que tu n'utilises nulle part ailleurs.", cta: "Enregistrer le mot de passe" }
};

export function AuthCard({ mode, next, initialError }: { mode: Mode; next?: string; initialError?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const copy = COPY[mode];

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null); setMessage(null);
    if (!isSupabaseConfigured()) { setError("Supabase n'est pas configuré sur ce déploiement. Ajoute NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY (voir README)."); return; }
    if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(email)) { setError("Saisis une adresse e-mail valide."); return; }
    if ((mode === "signup" || mode === "reset") && password.length < 8) { setError("Le mot de passe doit contenir au moins 8 caractères."); return; }
    if ((mode === "signup" || mode === "reset") && password !== confirm) { setError("Les deux mots de passe ne correspondent pas."); return; }

    setLoading(true);
    try {
      const supabase = createClient();
      if (mode === "login") {
        const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (err) { setError("E-mail ou mot de passe incorrect. Vérifie tes informations ou réinitialise ton mot de passe."); return; }
        router.replace(safeRedirectPath(next));
        router.refresh();
      } else if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { full_name: fullName.trim() }, emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard` } });
        if (err) { setError(err.message.toLowerCase().includes("already") ? "Cette adresse est déjà inscrite. Connecte-toi plutôt." : "La création du compte a échoué. Réessaie dans un instant."); return; }
        if (data.session) { router.replace("/dashboard"); router.refresh(); return; }
        setMessage("Compte créé. Ouvre le lien de confirmation envoyé par e-mail, puis connecte-toi.");
      } else if (mode === "forgot") {
        const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` });
        if (err) { setError("Impossible d'envoyer l'e-mail pour le moment. Réessaie plus tard."); return; }
        setMessage("Si un compte existe avec cette adresse, un lien de réinitialisation vient d'être envoyé. Pense à vérifier les courriers indésirables.");
      } else {
        const { error: err } = await supabase.auth.updateUser({ password });
        if (err) { setError("Le lien a expiré ou le mot de passe est trop faible. Demande un nouveau lien depuis « Mot de passe oublié »."); return; }
        setMessage("Mot de passe mis à jour. Redirection vers ton tableau de bord…");
        setTimeout(() => { router.replace("/dashboard"); router.refresh(); }, 1200);
      }
    } catch {
      setError("Une erreur est survenue. Vérifie ta connexion et réessaie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-5 py-10">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[110px]" aria-hidden="true" />
      <div className="relative w-full max-w-md animate-fade-up">
        <div className="mb-7 flex justify-center"><Logo /></div>
        <div className="card p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-white">{copy.title}</h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{copy.subtitle}</p>

          {error && <div role="alert" className="mt-5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
          {message && <div role="status" className="mt-5 flex gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{message}</div>}

          {(!message || mode === "login" || mode === "signup") && (
            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              {mode === "signup" && (
                <Field label="Nom complet" htmlFor="fullName">
                  <div className="relative"><User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" /><Input id="fullName" name="fullName" autoComplete="name" placeholder="Ton prénom et nom" className="pl-10" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} /></div>
                </Field>
              )}
              {mode !== "reset" && (
                <Field label="Adresse e-mail" htmlFor="email">
                  <div className="relative"><Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" /><Input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="toi@exemple.com" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
                </Field>
              )}
              {mode !== "forgot" && (
                <Field label={mode === "reset" ? "Nouveau mot de passe" : "Mot de passe"} htmlFor="password" hint={mode === "signup" || mode === "reset" ? "8 caractères minimum." : undefined}>
                  <div className="relative"><Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" /><Input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="••••••••" className="pl-10" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={mode === "login" ? undefined : 8} /></div>
                </Field>
              )}
              {(mode === "signup" || mode === "reset") && (
                <Field label="Confirme le mot de passe" htmlFor="confirm">
                  <div className="relative"><Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" /><Input id="confirm" name="confirm" type="password" autoComplete="new-password" placeholder="••••••••" className="pl-10" value={confirm} onChange={(e) => setConfirm(e.target.value)} required minLength={8} /></div>
                </Field>
              )}
              <Button type="submit" loading={loading} className="mt-2 h-12 w-full text-[15px]">{copy.cta}<ArrowRight className="h-4 w-4" /></Button>
            </form>
          )}

          <div className="mt-6 space-y-2 text-center text-sm text-slate-400">
            {mode === "login" && (<><p>Pas encore de compte ? <Link href="/signup" className="font-semibold text-emerald-300 hover:text-emerald-200">Créer un compte</Link></p><p><Link href="/forgot-password" className="text-slate-400 underline-offset-4 hover:text-white hover:underline">Mot de passe oublié ?</Link></p></>)}
            {mode === "signup" && <p>Déjà inscrit ? <Link href="/login" className="font-semibold text-emerald-300 hover:text-emerald-200">Se connecter</Link></p>}
            {mode === "forgot" && <p><Link href="/login" className="font-semibold text-emerald-300 hover:text-emerald-200">Retour à la connexion</Link></p>}
            {mode === "reset" && message && <p><Link href="/login" className="font-semibold text-emerald-300 hover:text-emerald-200">Aller à la connexion</Link></p>}
          </div>
        </div>
        <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">En continuant, tu acceptes que tes données soient stockées de façon privée dans ton espace SAVELY.</p>
      </div>
    </main>
  );
}
