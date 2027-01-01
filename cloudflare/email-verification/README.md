# SAVELY — vérification e-mail côté serveur

Ce dossier contient le Worker Cloudflare qui vérifie les adresses e-mail lors de la création d’un compte SAVELY. SAVELY reste une application **locale** : le Worker ne reçoit que l’adresse e-mail, le prénom, le jeton anti-robot et le code saisi. Aucune donnée financière ni aucun fichier n’est envoyé.

## Ce que fait le Worker

- `POST /send-code` : valide l’adresse et le prénom (les liens et adresses web sont refusés dans le prénom), vérifie le jeton **Cloudflare Turnstile** auprès de Siteverify, applique les limites (30 s entre deux envois, 3 envois / 10 min par adresse, 20 / 10 min par IP, et un plafond global quotidien `MAX_GLOBAL_PER_DAY`, 300 par défaut), génère un code à 6 chiffres, stocke uniquement un **hash HMAC** avec sel dans un **Durable Object** par e-mail (10 minutes), puis envoie le code par EmailJS avec la **clé privée** côté serveur.
- `POST /verify-code` : les essais sont contrôlés **à l’intérieur du Durable Object**, un par e-mail et sérialisés : cinq essais au maximum, un code valide ne peut réussir qu’une fois même en cas de requêtes simultanées. Le code est supprimé après succès, puis un jeton signé court (5 minutes) est renvoyé.
- `POST /verify-token` : contrôle un jeton émis par `/verify-code`.
- `GET /health` : état public du service.

Le code en clair n’est ni stocké ni journalisé. KV conserve les limites glissantes par adresse et par IP ; les Durable Objects SQLite `OtpGate` conservent les codes, les essais atomiques et le compteur quotidien global. Aucun service payant n’est requis : les Durable Objects SQLite et Turnstile sont disponibles sur l’offre gratuite Cloudflare.

## Configuration EmailJS

Dans EmailJS → **Account → Security**, activer l’accès API pour les applications non-navigateur (**Hybrid** ou **Server-side**), puis récupérer la **Private Key** dans **Account → API Keys**. Le Worker envoie `user_id` (clé publique) et `accessToken` (clé privée).

Le template existant `template_yi2w58i` doit utiliser `to_email`, `name`, `code` et éventuellement `time`. La durée est de 10 minutes.

## Configuration Turnstile

Créer un widget Turnstile dans le compte Cloudflare pour le site `dev-app91.github.io` (mode géré ou non interactif), puis :

1. renseigner la **site key** publique dans `docs/assets/app.js` (`S.TURNSTILE_SITE_KEY`) ;
2. définir la **secret key** côté Worker avec `wrangler secret put TURNSTILE_SECRET_KEY`.

Sans ces deux valeurs, l’envoi de code refuse de démarrer proprement (message d’indisponibilité côté application, `server_config` côté Worker). Les tests locaux utilisent uniquement des clés de test officielles Cloudflare et ne sont jamais déployés.

## Déploiement

```bash
cd cloudflare/email-verification
wrangler kv namespace create OTP_KV
# Renseigner l’id du namespace dans wrangler.toml
wrangler deploy
wrangler secret put OTP_PEPPER              # ≥ 24 caractères aléatoires
wrangler secret put EMAILJS_PRIVATE_KEY     # clé privée EmailJS
wrangler secret put TURNSTILE_SECRET_KEY    # clé secrète Turnstile
```

La migration `[[migrations]] new_sqlite_classes = ["OtpGate"]` crée le Durable Object SQLite. L’origine autorisée par défaut est `https://dev-app91.github.io` (`ALLOWED_ORIGINS`). Pour tester localement, ajouter par exemple `http://127.0.0.1:4173` séparé par une virgule.

Le Worker est déployé sur `https://savely-email-verify.mahe-savely.workers.dev` en version 1.1.0 (Turnstile + Durable Object + plafond quotidien). `docs/assets/app.js` pointe vers cette URL et contient la clé publique du widget Turnstile SAVELY.

## Tests

```bash
node worker.test.mjs
```

Les tests couvrent l’envoi, le contenu EmailJS, Turnstile (jeton manquant, invalide, valide), le refus des liens dans le prénom, le cooldown, les 5 essais, l’expiration, l’échec d’envoi, les essais simultanés sérialisés par le Durable Object, le quota par adresse, le plafond global quotidien et la signature des jetons.
