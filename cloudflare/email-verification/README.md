# SAVELY — vérification e-mail côté serveur

Ce dossier contient le Worker Cloudflare qui vérifie les adresses e-mail lors de la création d’un compte SAVELY. SAVELY reste une application **locale** : le Worker ne reçoit que l’adresse e-mail, le prénom et le code saisi. Aucune donnée financière ni aucun fichier n’est envoyé.

## Ce que fait le Worker

- `POST /send-code` : valide l’adresse, applique les limites (30 s entre deux envois, 3 envois / 10 min par adresse, 20 / 10 min par IP), génère un code à 6 chiffres, stocke uniquement un **hash HMAC** avec sel dans KV (10 minutes), puis envoie le code par EmailJS avec la **clé privée** côté serveur.
- `POST /verify-code` : accepte 5 essais au maximum, supprime le code après succès, renvoie un jeton signé court (5 minutes) pour prouver la vérification.
- `POST /verify-token` : contrôle un jeton émis par `/verify-code`.
- `GET /health` : état public du service.

Le code en clair n’est ni stocké ni journalisé. Les limites sont dans KV, donc partagées entre toutes les instances du Worker.

## Configuration EmailJS

Dans EmailJS → **Account → Security**, activer l’accès API pour les applications non-navigateur (choisir **Hybrid** ou **Server-side**), puis récupérer la **Private Key** dans **Account → API Keys**. Le Worker envoie `user_id` (clé publique) et `accessToken` (clé privée).

Le template existant `template_yi2w58i` doit utiliser `to_email`, `name`, `code` et éventuellement `time`. La durée est maintenant de 10 minutes.

## Déploiement

```bash
cd cloudflare/email-verification
wrangler kv namespace create OTP_KV
# Renseigner l’id du namespace dans wrangler.toml
wrangler deploy
wrangler secret put OTP_PEPPER              # ≥ 24 caractères aléatoires
wrangler secret put EMAILJS_PRIVATE_KEY     # clé privée EmailJS
```

L’origine autorisée par défaut est `https://dev-app91.github.io` (variable `ALLOWED_ORIGINS`). Pour tester localement, ajouter par exemple `http://127.0.0.1:4173` séparé par une virgule.

Le Worker est déployé sur `https://savely-email-verify.mahe-savely.workers.dev`. `docs/assets/app.js` utilise cette URL dans `S.VERIFY_ENDPOINT` ; SAVELY n’envoie plus aucun e-mail directement depuis le navigateur.

## Tests

```bash
node worker.test.mjs
```

Les tests couvrent l’envoi, le contenu EmailJS, le cooldown, les 5 essais, l’expiration, l’échec d’envoi, le quota par adresse et la signature des jetons.
