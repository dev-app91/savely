import Link from "next/link";
import { ArrowRight, Bell, Check, FileText, Lock, PiggyBank, ReceiptText, RotateCcw, ScanLine, ShieldCheck, Smartphone, Sparkles, TrendingUp, Wallet } from "lucide-react";
import { Logo } from "@/components/logo";
import { SavingsSimulator } from "@/components/savings-simulator";

const FEATURES = [
  { icon: Wallet, title: "Abonnements sous contrôle", text: "Ajoute chaque service, son prix et sa fréquence. SAVELY calcule ton coût mensuel et annuel réel, et t'alerte avant chaque prélèvement." },
  { icon: ReceiptText, title: "Achats et tickets réunis", text: "Enregistre un achat en quelques secondes avec sa photo, son ticket, sa facture ou son code-barres. Tout reste classé au même endroit." },
  { icon: ShieldCheck, title: "Garanties sans fausse promesse", text: "Garantie légale, commerciale ou étendue : tu choisis le type et la durée. SAVELY ne devine jamais une durée légale et affiche toujours ta source." },
  { icon: RotateCcw, title: "Dates de retour suivies", text: "Note la date limite de retour d'un magasin, avec la politique appliquée. Reçois un rappel avant qu'il ne soit trop tard." },
  { icon: Sparkles, title: "Documents analysés par IA", text: "Quand un fournisseur IA est configuré, SAVELY lit tes tickets, détecte le magasin, la date, le total et les articles. Tu vérifies chaque champ avant d'enregistrer." },
  { icon: Bell, title: "Alertes utiles", text: "Paiements à venir, garanties qui expirent, retours à effectuer avant la date : les échéances arrivent dans l'application et en notification push quand c'est activé." },
  { icon: PiggyBank, title: "Économies réelles", text: "Doublons, abonnements délaissés, échéances annuelles : des suggestions calculées uniquement à partir de tes vraies données, sans offre inventée." },
  { icon: FileText, title: "Factures à retrouver", text: "Cherche un document par magasin, montant ou date, ouvre-le en un tap et garde-les pour faire valoir une garantie." }
];

const STEPS = [
  { n: "01", icon: ScanLine, title: "Ajoute tes achats", text: "Photo de ticket, PDF de facture ou saisie manuelle : tu choisis. Un pack IA peut pré-remplir les champs, que tu corriges librement." },
  { n: "02", icon: Wallet, title: "SAVELY organise tout", text: "Abonnements, dépenses, garanties et retours sont liés automatiquement à ton compte. Ton tableau de bord se met à jour en temps réel." },
  { n: "03", icon: TrendingUp, title: "Agis avant les échéances", text: "Résilie ce qui ne te sert plus, retourne un article à temps, fais jouer une garantie : tu économises sans y penser chaque semaine." }
];

const FAQ = [
  { q: "SAVELY est-elle gratuite ?", a: "Oui. Créer un compte et utiliser l'application est gratuit. Les notifications push et l'analyse IA sont proposées dès que l'hébergement les active ; leur configuration est gratuite ou soumise aux conditions de ton propre fournisseur." },
  { q: "Puis-je l'installer sur mon iPhone ?", a: "Oui. SAVELY est une PWA : sur Safari, appuie sur « Partager » puis « Sur l'écran d'accueil ». Sur Android, utilise « Installer l'application » dans Chrome. Elle fonctionne alors en mode plein écran." },
  { q: "Est-ce que SAVELY connaît la durée légale de garantie de mon pays ?", a: "Non, et elle ne l'invente pas. Tu renseignes le type de garantie, la durée et la source (ticket, contrat, site du vendeur). SAVELY calcule ensuite la date de fin à partir de ces informations et les affiche clairement." },
  { q: "Quand l'IA analyse-t-elle mes documents ?", a: "Uniquement si un fournisseur IA est configuré côté serveur. Sans clé API, le bouton d'analyse indique « IA non configurée » et la saisie reste manuelle : aucune fausse analyse n'est affichée." },
  { q: "Mes données sont-elles privées ?", a: "Oui. Chaque ligne de la base est protégée par Row Level Security : tu ne peux lire et modifier que tes propres données. Tes fichiers sont dans un espace privé et les clés secrètes restent côté serveur." },
  { q: "Puis-je supprimer mon compte et mes données ?", a: "Oui, depuis Paramètres › Gestion du compte. La suppression efface ton compte, tes achats, documents, abonnements et préférences." }
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-transparent glass-nav">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex" aria-label="Navigation principale">
            <a href="#fonctionnalites" className="transition hover:text-white">Fonctionnalités</a>
            <a href="#fonctionnement" className="transition hover:text-white">Comment ça marche</a>
            <a href="#simulateur" className="transition hover:text-white">Simulateur</a>
            <a href="#securite" className="transition hover:text-white">Sécurité</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="inline-flex h-10 items-center rounded-xl px-3 text-sm font-medium text-slate-200 transition hover:text-white">Se connecter</Link>
            <Link href="/signup" className="inline-flex h-10 items-center rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-[#03130d] shadow-[0_8px_30px_-10px_rgba(16,185,129,0.8)] transition hover:bg-emerald-400">Créer un compte</Link>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" /> Abonnements · Achats · Garanties · Économies
              </span>
              <h1 className="mt-6 text-[40px] font-semibold leading-[1.06] tracking-tight text-white sm:text-[58px]">
                Tout ce que tu dépenses.<br /><span className="text-gradient">Rien de ce que tu oublies.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-slate-400 sm:text-[17px]">
                SAVELY rassemble tes abonnements, tes achats, tes tickets et tes factures au même endroit. Il surveille tes garanties et tes dates de retour, puis t&apos;alerte et te montre où économiser. Simple, privé, pensé pour ton téléphone.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/signup" className="inline-flex h-13 min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 text-[15px] font-semibold text-[#03130d] shadow-[0_14px_40px_-12px_rgba(16,185,129,0.9)] transition hover:-translate-y-0.5 hover:bg-emerald-400">Commencer gratuitement <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/login" className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-6 text-[15px] font-semibold text-white transition hover:bg-white/[0.08]">J&apos;ai déjà un compte</Link>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-slate-400">
                <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> Gratuit</li>
                <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> Installable sur iPhone et Android</li>
                <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> Données privées</li>
              </ul>
            </div>

            {/* Aperçu illustratif */}
            <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms] lg:max-w-none">
              <div className="absolute -inset-6 -z-10 rounded-[42px] bg-emerald-500/20 blur-3xl" aria-hidden="true" />
              <div className="card relative overflow-hidden p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div><p className="text-xs font-medium uppercase tracking-wider text-emerald-300/80">Tableau de bord</p><p className="mt-1 text-sm text-slate-400">Aperçu illustratif</p></div>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-slate-400">Données fictives</span>
                </div>
                <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.14] to-transparent p-5">
                  <p className="text-[13px] text-emerald-100/80">Abonnements actifs · par mois</p>
                  <p className="mt-1 text-4xl font-semibold tracking-tight text-white">42,90 €</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-emerald-200/80"><TrendingUp className="h-3.5 w-3.5" /> Soit 514,80 € par an — calcul automatique</div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {[["3", "Achats"], ["2", "Factures"], ["1", "Retour proche"]].map(([v, l]) => (
                    <div key={l} className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5"><p className="text-xl font-semibold text-white">{v}</p><p className="mt-0.5 text-[11px] text-slate-400">{l}</p></div>
                  ))}
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-400/10 text-amber-300"><Bell className="h-4 w-4" /></span>
                    <div className="min-w-0 flex-1"><p className="truncate text-[13px] font-medium text-white">Paiement à venir : Service de streaming</p><p className="text-xs text-slate-400">13,99 € · dans 2 jours</p></div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><ShieldCheck className="h-4 w-4" /></span>
                    <div className="min-w-0 flex-1"><p className="truncate text-[13px] font-medium text-white">Garantie : Casque audio</p><p className="text-xs text-slate-400">Expire dans 24 jours · source : facture</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="fonctionnalites" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Fonctionnalités</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px]">Une seule app pour ne plus rien laisser filer.</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400">Chaque brique de SAVELY répond à un oubli du quotidien : un prélèvement oublié, un retour raté, une garantie jamais utilisée, une facture introuvable.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <article key={f.title} className="card card-hover p-6">
                <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20"><f.icon className="h-5 w-5" /></div>
                <h3 className="text-[15px] font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="fonctionnement" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Comment ça marche</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px]">Trois étapes, puis SAVELY veille pour toi.</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <article key={s.n} className="card relative overflow-hidden p-7">
                <span className="absolute right-5 top-4 text-5xl font-semibold tracking-tighter text-white/[0.05]">{s.n}</span>
                <div className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20"><s.icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13px] leading-relaxed text-slate-400">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <p><span className="font-medium text-slate-200">Transparence sur l&apos;IA :</span> l&apos;analyse automatique de documents fonctionne seulement lorsqu&apos;une clé fournisseur est configurée côté serveur. Sinon, SAVELY ne simule rien et te laisse tout saisir à la main.</p>
          </div>
        </section>

        {/* SAVINGS */}
        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300"><PiggyBank className="h-3.5 w-3.5" /> Économies</span>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[38px]">Des économies calculées sur tes vraies dépenses, pas sur des promesses.</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-400">SAVELY rapproche tes abonnements, repère les doublons et ceux que tu n&apos;utilises plus, et met en avant les échéances qui méritent une décision. Les montants affichés sont toujours issus de tes propres chiffres.</p>
              </div>
              <ul className="space-y-3">
                {["Doublons d'abonnements détectés automatiquement", "Abonnements délaissés depuis plus de 45 jours signalés", "Résiliations à faire avant une échéance annuelle", "Pistes IA détaillées uniquement si le module est configuré", "Catalogue de promotions où les exemples sont clairement signalés « démo »"].map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3.5 text-sm text-slate-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SIMULATEUR */}
        <section id="simulateur" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Simulateur</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px]">Un premier aperçu de ce que tu pourrais économiser.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">Deux curseurs suffisent pour visualiser ton budget annuel d&apos;abonnements et la part que tu pourrais récupérer en résiliant ce qui ne te sert plus.</p>
              <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4 text-[13px] leading-relaxed text-emerald-100">Essaie avec tes propres chiffres, puis crée ton compte pour que SAVELY calcule tes vraies économies à partir de tes abonnements enregistrés.</div>
            </div>
            <SavingsSimulator />
          </div>
        </section>

        {/* SECURITY */}
        <section id="securite" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Sécurité et vie privée</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px]">Tes données personnelles restent les tiennes.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">SAVELY est construit sur Supabase avec des règles strictes au niveau de la base et du stockage. Aucune clé secrète n&apos;est exposée dans le navigateur.</p>
              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4 text-sm text-emerald-100"><Smartphone className="h-5 w-5 shrink-0 text-emerald-300" /><span>Une expérience pensée d&apos;abord pour iPhone, puis adaptée à tous les écrans.</span></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Lock, title: "Isolation par compte", text: "Row Level Security sur chaque table : impossible de lire ou modifier les données d'un autre utilisateur." },
                { icon: FileText, title: "Fichiers privés", text: "Tickets, factures et photos vivent dans un espace de stockage privé, accessible uniquement par son propriétaire." },
                { icon: ShieldCheck, title: "Clés côté serveur", text: "Les appels à l'IA, les notifications push et le cron passent par des routes serveur protégées." },
                { icon: Check, title: "Suppression réelle", text: "La suppression du compte efface tes données. Tu peux aussi retirer un document ou un achat à tout moment." }
              ].map((c) => (
                <div key={c.title} className="card p-5"><c.icon className="h-5 w-5 text-emerald-300" /><h3 className="mt-3 text-[15px] font-semibold text-white">{c.title}</h3><p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{c.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px]">Questions fréquentes</h2>
          </div>
          <div className="mt-10 space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="group card px-5 py-4 open:border-emerald-400/20 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-white [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/[0.06] text-slate-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="card relative overflow-hidden px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 w-[520px] rounded-full bg-emerald-500/25 blur-[100px]" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-[42px]">Reprends le contrôle de tes dépenses dès aujourd&apos;hui.</h2>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400">Crée ton compte en moins d&apos;une minute, ajoute ton premier abonnement ou ton premier ticket, et laisse SAVELY suivre le reste.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/signup" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-7 text-[15px] font-semibold text-[#03130d] shadow-[0_14px_40px_-12px_rgba(16,185,129,0.9)] transition hover:-translate-y-0.5 hover:bg-emerald-400">Créer mon compte gratuit <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/login" className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-7 text-[15px] font-semibold text-white transition hover:bg-white/[0.08]">Se connecter</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <Logo />
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} SAVELY. Application de gestion de dépenses personnelles.</p>
          <div className="flex gap-5 text-xs text-slate-400"><Link href="/login" className="hover:text-white">Connexion</Link><Link href="/signup" className="hover:text-white">Inscription</Link><a href="#faq" className="hover:text-white">FAQ</a></div>
        </div>
      </footer>
    </div>
  );
}
