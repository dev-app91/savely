# SAVELY

**SAVELY** est une application web (PWA) premium qui aide à gérer ses abonnements, suivre ses dépenses, archiver tickets et factures, surveiller garanties et dates limites de retour, recevoir des alertes utiles et repérer des économies réelles.

> Interface sombre, vert émeraude, cartes arrondies, icônes Lucide, responsive et pensée d'abord pour iPhone.

## Sommaire

1. [Fonctionnalités](#fonctionnalités)
2. [Stack technique](#stack-technique)
3. [Démarrage local](#démarrage-local)
4. [Configuration Supabase](#configuration-supabase)
5. [Variables d'environnement](#variables-denvironnement)
6. [Migrations SQL](#migrations-sql)
7. [Stockage privé](#stockage-privé)
8. [Authentification](#authentification)
9. [Intelligence artificielle](#intelligence-artificielle)
10. [Notifications](#notifications)
11. [PWA / installation iPhone et Android](#pwa--installation-iphone-et-android)
12. [Déploiement Vercel](#déploiement-vercel)
13. [Domaine personnalisé](#domaine-personnalisé)
14. [Sécurité et vie privée](#sécurité-et-vie-privée)
15. [Structure du projet](#structure-du-projet)
16. [Limites connues et honnêteté](#limites-connues-et-honnêteté)

## Fonctionnalités

- **Accueil public** : présentation, fonctionnalités, avantages, FAQ, boutons de création de compte et de connexion.
- **Authentification Supabase** : inscription, connexion, déconnexion, mot de passe oublié, nouveau mot de passe, protection des pages privées par middleware, callback PKCE.
- **Tableau de bord** : total mensuel et annuel des abonnements actifs, nombre d'achats, nombre de factures sauvegardées, garanties bientôt expirées, retours proches, notifications récentes, suggestions d'économies, résumé des dépenses par catégorie. Toutes les données viennent du compte connecté (RLS).
- **Abonnements** : ajout, modification, suppression, prix, fréquence (semaine, mois, trimestre, semestre, an), catégorie, statut, prochaine échéance, dernière utilisation, notes, historique des paiements (ajout/suppression), calcul automatique mensuel et annuel, rappels avant paiement.
- **Achats** : nom du produit, magasin, prix, date, catégorie, photo produit, ticket, facture, code-barres, notes, recherche. Les fichiers sont envoyés dans un bucket privé.
- **Documents** : import multiple depuis la galerie, prise de photo avec `capture="environment"`, import PDF, aperçu image/PDF (URL signée temporaire), recherche, filtres Tickets/Factures/Autres, suppression (fichier + ligne), classement provisoire selon le format puis affiné par l'IA ou manuellement.
- **Garanties & retours** : garantie légale / commerciale / étendue / non précisée, durée en mois, date de fin calculée à partir des informations fournies, source et lien, confirmation obligatoire de l'utilisateur. Dates limites de retour avec délai en jours ou date directe, politique d'origine (magasin, légal, non précisée), source. Statuts Expirée / Expire bientôt / Active / À compléter. SAVELY **n'invente jamais** de durée légale.
- **IA (optionnelle)** : analyse d'image de ticket/facture → magasin, date, total, devise, articles, catégorie, mentions de garantie et de retour recopiées telles quelles, type de document, confiance, avertissements. L'utilisateur **vérifie et corrige** chaque champ avant enregistrement (création d'achat liée possible). Pistes d'économies personnalisées sur les abonnements.
- **Notifications** : génération idempotente côté PostgreSQL des rappels de paiement, retour, garantie, document manquant selon les préférences. Centre de notifications in-app (filtres, marquer lu, tout lire, supprimer), préférences par catégorie et délai. Push web réel via service worker + VAPID + `web-push`, avec gestion des permissions et désactivation.
- **Promotions & économies** : catalogue filtrable par catégorie, distinction visuelle stricte **Vérifiée** (source + lien obligatoires en base) vs **Exemple de démonstration** vs non vérifiée. Suggestions locales déterministes (doublons, abonnements délaissés > 45 jours, échéances annuelles) calculées sur les vrais montants. CTA IA pour pistes supplémentaires.
- **Paramètres** : profil (nom, devise), préférences de notifications, intervalle de rappel, push, réinitialisation du mot de passe, déconnexion, suppression définitive du compte (avec confirmation texte `SUPPRIMER`, suppression des fichiers et de l'utilisateur auth).

## Stack technique

- **Next.js 14** (App Router, Server Components, Route Handlers) + **React 18** + **TypeScript strict**
- **Tailwind CSS 3** avec un design system sombre / émeraude
- **lucide-react** pour les icônes
- **Supabase** : PostgreSQL, Auth (PKCE via `@supabase/ssr`), Storage privé
- **PWA** : manifest, icônes 192/512/maskable/apple-touch, service worker (cache + push), mode standalone
- **web-push** pour l'envoi VAPID côté serveur
- Dépendances gratuites et open source uniquement

## Démarrage local

Prérequis : Node.js 20+ (recommandé 22), npm, un projet Supabase.

```bash
npm install
cp .env.example .env.local
# renseigne au minimum NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
# http://localhost:3000
```

Qualité :

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint next
npm run build       # build de production
```

## Configuration Supabase

1. Crée un projet sur [database.new](https://database.new) (région proche de tes utilisateurs, sauvegardes activées).
2. Dans **Project Settings › API**, récupère :
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (secret serveur exclusivement)
3. Dans **Authentication › URL Configuration** :
   - **Site URL** : `http://localhost:3000` en local, puis `https://ton-domaine.tld` en production.
   - **Redirect URLs** : ajoute `http://localhost:3000/auth/callback` et `https://ton-domaine.tld/auth/callback` (le paramètre `next` est ajouté par l'application).
4. Dans **Authentication › Providers**, garde Email activé. Décide si tu veux désactiver « Confirm email » pour des tests rapides (en production, laisse-le activé).
5. Applique les migrations (ci-dessous).

## Variables d'environnement

Voir `.env.example`. Récapitulatif :

| Variable | Requise | Rôle |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | oui | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | oui | Clé publique anon (protégée par RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | recommandée | Cron notifications + suppression de compte. Jamais exposée au navigateur |
| `NEXT_PUBLIC_SITE_URL` | non | URL publique |
| `OPENAI_API_KEY` | non | Active réellement l'IA (sans clé : aucune simulation) |
| `OPENAI_MODEL` | non | Défaut `gpt-4o-mini` |
| `OPENAI_BASE_URL` | non | Fournisseur compatible OpenAI |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | non | Clé publique push web |
| `VAPID_PRIVATE_KEY` | non | Clé privée push (serveur) |
| `VAPID_SUBJECT` | non | `mailto:…` ou URL de contact |
| `CRON_SECRET` | non | Protège `/api/cron/notifications` |

> Règle d'or : tout ce qui est préfixé `NEXT_PUBLIC_` est visible du navigateur. Ne mets jamais `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY` ni `VAPID_PRIVATE_KEY` dans une variable publique.

## Migrations SQL

Le dossier `supabase/migrations` contient quatre fichiers à exécuter **dans l'ordre** (SQL Editor du dashboard Supabase, ou CLI `supabase db push`) :

1. `0001_schema.sql` — tables `profiles`, `user_preferences`, `subscriptions`, `subscription_payments`, `purchases`, `documents`, vues `receipts` et `invoices`, `warranties`, `return_deadlines`, `notifications`, `promotions`, `push_subscriptions`, index, contraintes, triggers `updated_at`, trigger de création automatique du profil et des préférences à l'inscription.
2. `0002_rls_storage.sql` — active Row Level Security sur **toutes** les tables, crée les politiques « chacun ne voit que ses lignes », la lecture seule du catalogue promotions pour les utilisateurs connectés, le bucket privé `documents` (10 Mo max, images + PDF) et les politiques de stockage limitées au dossier `{user_id}/…`.
3. `0003_notifications.sql` — fonctions `generate_notifications()` (appelée à l'ouverture de l'app), `generate_all_notifications()` (cron service_role) et `_generate_notifications(uid)` interne. Déduplication par `dedupe_key`.
4. `0004_demo_promotions.sql` — six **exemples de démonstration** explicitement marqués `is_demo = true`, `is_verified = false`, sans marchand réel ni lien. Tu peux les supprimer sans impact.

Vérifie ensuite dans **Table Editor** que les tables existent et dans **Authentication › Policies** que RLS est actif.

## Stockage privé

- Bucket : `documents`, **privé** (`public = false`), créé par `0002_rls_storage.sql`.
- Chemin imposé : `{auth.uid()}/imports|receipts|invoices|photos/{fichier}`.
- Les politiques `storage.objects` vérifient `(storage.foldername(name))[1] = auth.uid()::text` pour SELECT, INSERT, UPDATE, DELETE.
- L'application n'utilise que des **URL signées temporaires** (900 s) pour l'aperçu. Aucun fichier n'est accessible publiquement.

## Authentification

- Inscription : `supabase.auth.signUp` avec `full_name` dans les métadonnées ; le trigger `on_auth_user_created` crée le profil et les préférences.
- Connexion : `signInWithPassword` (côté navigateur, clé anon uniquement).
- Mot de passe oublié : `resetPasswordForEmail` → e-mail → `/auth/callback?code=…&next=/reset-password` → échange PKCE → `updateUser({ password })`.
- Déconnexion : `signOut` puis retour à l'accueil.
- Protection : `middleware.ts` rafraîchit la session et redirige les routes privées vers `/login?next=…` ; les layouts serveur et le RLS constituent une seconde barrière.
- Pages privées : `/dashboard`, `/subscriptions`, `/purchases`, `/documents`, `/warranties`, `/promotions`, `/notifications`, `/settings`.

## Intelligence artificielle

- Route serveur : `POST /api/ai/analyze` (corps `{ documentId }`). Le serveur authentifie l'utilisateur, lit la ligne `documents` via RLS, télécharge le fichier privé, l'envoie au fournisseur et renvoie une extraction structurée. **La clé API ne quitte jamais le serveur.**
- Fournisseur : `lib/ai/provider.ts` définit l'interface `AIProvider` (`analyzeDocument`, `suggestSavings`) et une implémentation compatible OpenAI Chat Completions (vision + `response_format: json_object`). Ajouter Anthropic, Mistral ou un modèle local = une nouvelle implémentation de l'interface.
- Sans `OPENAI_API_KEY`, `getAIProvider()` retourne `null` et les routes répondent `503 ai_not_configured` avec un message clair. **Aucune analyse n'est simulée.**
- Formats : JPG, PNG, WebP. PDF et HEIC renvoient un message explicite (saisie manuelle possible).
- Résultat : jamais enregistré comme vérité. L'utilisateur ouvre « Vérifier l'analyse IA », corrige magasin, date, total, type, catégorie, produit, notes ; coche éventuellement « Créer un achat » ; confirme. Les mentions de garantie/retour sont recopiées telles quelles, sans déduction de durée légale.
- `POST /api/ai/insights` envoie uniquement les abonnements de l'utilisateur (nom, prix, fréquence, catégorie, statut, dates) et demande des pistes prudentes ; chaque piste est affichée « IA · à vérifier ».

## Notifications

### In-app (fonctionnent sans configuration externe)

- À chaque rendu du layout privé, l'application appelle `rpc('generate_notifications')` : le SQL crée des notifications dédupliquées pour les paiements dans `reminder_days`, les retours et garanties qui arrivent à échéance, et les achats récents sans document.
- Centre `/notifications` : liste, filtre Toutes / Non lues, compteur dans la barre latérale et la barre mobile, marquer comme lu, tout marquer comme lu, supprimer.
- Paramètres : activer/désactiver chaque catégorie, choisir 3 / 7 / 14 / 30 jours.

### Push web (nécessite une configuration)

1. Génère des clés : `npx web-push generate-vapid-keys`.
2. Ajoute `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` dans les variables d'environnement (Vercel en production).
3. L'utilisateur ouvre **Paramètres › Notifications push web** et clique « Activer ». Le navigateur demande la permission ; l'abonnement (`endpoint`, `p256dh`, `auth`) est enregistré dans `push_subscriptions` via `/api/push/subscribe`.
4. Le cron quotidien (`vercel.json` → `GET /api/cron/notifications` à 08:00 UTC) appelle `generate_all_notifications()`, sélectionne les notifications non envoyées des dernières 24 h, et les envoie avec `web-push` aux utilisateurs ayant `push_enabled = true`. Les abonnements expirés (404/410) sont nettoyés.
5. Sans clés VAPID, l'interface affiche « Notifications push non configurées sur ce serveur » et aucun envoi n'est prétendu. Sur iPhone, le push web exige iOS 16.4+ **et** l'installation de la PWA sur l'écran d'accueil.
6. `CRON_SECRET` doit être défini : Vercel Cron envoie automatiquement `Authorization: Bearer $CRON_SECRET`. Un appel manuel : `curl -H "Authorization: Bearer $CRON_SECRET" https://ton-domaine.tld/api/cron/notifications`.

## PWA / installation iPhone et Android

- `public/manifest.webmanifest` : nom `SAVELY`, `short_name` `SAVELY`, `display: standalone`, `theme_color` et `background_color` `#05070A`, icônes 192/512/maskable, raccourcis.
- `public/sw.js` : cache des ressources statiques et page `/offline`, stratégie réseau d'abord pour la navigation, événements `push` et `notificationclick`.
- `components/pwa-registrar.tsx` enregistre le service worker dans tout le site.
- **iPhone (Safari)** : ouvrir le site → bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**. L'app s'ouvre en plein écran sur `/dashboard`.
- **Android (Chrome)** : menu ⋮ → **Installer l'application**.
- Le service worker et le push nécessitent HTTPS (ou localhost).

## Déploiement Vercel

1. Pousse ce dépôt sur GitHub puis importe-le dans Vercel (**Add New… › Project**). Framework détecté : Next.js. Aucune commande de build personnalisée nécessaire (`npm run build`).
2. Dans **Settings › Environment Variables**, ajoute toutes les variables de `.env.example` (Production et Preview). Ne coche pas « expose » pour les secrets.
3. Applique les migrations Supabase sur le projet de production (SQL Editor, dans l'ordre).
4. Met à jour **Authentication › URL Configuration** avec le domaine Vercel et `/auth/callback`.
5. Déploie. Vercel exécute le cron défini dans `vercel.json` (plan Hobby : un cron par jour suffit).
6. Vérifie : page d'accueil, inscription → e-mail de confirmation → `/auth/callback` → `/dashboard`, ajout d'un abonnement, import d'un ticket, notification, installation PWA.

## Domaine personnalisé

1. Vercel › projet › **Settings › Domains** › ajoute `savely.tondomaine.tld` (ou domaine apex).
2. Chez le registrar : `A @ → 76.76.21.21` ou `CNAME www → cname.vercel-dns.com` selon le domaine. Attends la validation TLS (souvent quelques minutes).
3. Ajoute le domaine dans Supabase Auth (Site URL + `https://savely.tondomaine.tld/auth/callback`).
4. Vérifie que `NEXT_PUBLIC_SITE_URL` correspond au domaine final si tu l'utilises, puis redéploie.

## Sécurité et vie privée

- RLS activé sur les 11 tables ; chaque politique compare `auth.uid()` à la colonne propriétaire. Les vues `receipts` et `invoices` utilisent `security_invoker = true` pour hériter des politiques de `documents`.
- Catalogue `promotions` en lecture seule pour les utilisateurs ; écriture réservée au `service_role` / administrateur. Contrainte SQL : une promo vérifiée doit avoir `url` et `source_url`, et ne peut pas être à la fois démo et vérifiée.
- Aucune clé secrète dans le dépôt : seules les variables `NEXT_PUBLIC_*` arrivent au navigateur. `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, `VAPID_PRIVATE_KEY`, `CRON_SECRET` sont lus uniquement dans des routes serveur.
- Suppression de compte : `/api/account/delete` vérifie la session, supprime les fichiers du bucket puis l'utilisateur via l'API admin ; les `ON DELETE CASCADE` effacent toutes les lignes liées.
- En-têtes de sécurité de base dans `next.config.mjs` (`nosniff`, `Referrer-Policy`, `Permissions-Policy`).

## Structure du projet

```
app/
  page.tsx                    # accueil public
  login|signup|forgot-password|reset-password/
  auth/callback/route.ts      # échange PKCE
  (app)/                      # espace privé (layout + AppShell)
    dashboard/ subscriptions/ purchases/ documents/
    warranties/ promotions/ notifications/ settings/
  api/ai/analyze|insights/    # IA serveur
  api/push/subscribe/         # abonnement push
  api/cron/notifications/     # tâche quotidienne
  api/account/delete/         # suppression de compte
  offline/ not-found.tsx global-error.tsx
components/                   # ui.tsx, app-shell, auth-card, logo, pwa-registrar
lib/                          # types, utils, savings, push, ai/provider, supabase/*
public/                       # manifest, sw.js, icônes
supabase/migrations/          # 0001 → 0004
middleware.ts                 # session + protection des routes
```

## Limites connues et honnêteté

- **Aucune clé IA n'est fournie** : l'IA reste inactive tant que `OPENAI_API_KEY` n'est pas configurée. Aucune analyse factice n'est affichée.
- **Push web** : nécessite des clés VAPID et l'accord de l'utilisateur. Le cron Vercel n'est actif qu'après déploiement avec `CRON_SECRET` et `SUPABASE_SERVICE_ROLE_KEY`.
- **Garanties** : SAVELY ne connaît pas les durées légales par pays et ne les devine pas. Les dates ne sont calculées qu'à partir de la durée ou de la date que tu fournis et que tu confirmes.
- **Promotions** : le dépôt ne contient que des exemples de démonstration clairement étiquetés. Aucun marchand partenaire ni code réel n'est inventé. Pour publier de vraies offres vérifiées, insère des lignes avec `is_verified = true`, `url`, `source_url` via le service role.
- **Suppression de compte** requiert `SUPABASE_SERVICE_ROLE_KEY`.
- **PDF/HEIC** ne sont pas analysés par l'IA (images JPG/PNG/WebP uniquement) ; la saisie manuelle reste disponible.
- Le build n'est pas exécuté dans l'environnement de rédaction ; lance `npm install && npm run typecheck && npm run build` localement ou laisse Vercel builder pour confirmer.

---

© SAVELY — application de gestion de dépenses personnelles.
