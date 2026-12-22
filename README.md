# TdT

Application web de gestion de tournois de tennis en simple, à élimination directe : inscriptions, tirage du tableau, planning, déclaration puis confirmation des résultats par les joueurs, arbitrage, journal d'audit et anonymisation des comptes.

## Choix techniques

| Domaine          | Choix                                                       | Raison                                                                                              |
| ---------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Application      | Next.js (App Router), React, TypeScript strict              | Un seul monolithe modulaire pour les pages et l'API, sans service supplémentaire à exploiter.       |
| API              | Route Handlers REST sous `src/app/api`                      | Contrat HTTP explicite, documenté dans `public/openapi.yaml` et servi par Swagger UI (`/api-docs`). |
| Base de données  | PostgreSQL 16 et Prisma (adaptateur `pg`)                   | Contraintes d'intégrité et transactions, utiles pour la validation conjointe vainqueur/score.       |
| Authentification | Auth.js (`next-auth`), fournisseur Credentials, session JWT | Comptes créés par un administrateur ; le rôle (`ADMIN` ou `MEMBER`) est porté par la session.       |
| Validation       | Zod                                                         | Les entrées de chaque route sont validées côté serveur ; les erreurs deviennent des `400`.          |
| Mots de passe    | bcryptjs                                                    | Seul le hash est stocké ; il n'est jamais exposé par l'API.                                         |
| Tests            | Vitest, Testing Library, Playwright                         | Tests unitaires et de composants rapides ; un parcours de bout en bout sur base isolée.             |
| Qualité          | ESLint, Prettier                                            | Conventions partagées par `npm run lint` et `npm run format:check`.                                 |

### Architecture du code

```text
src/
├── app/
│   ├── (site)/        Pages et composants React (accueil, tournois, matchs, administration)
│   ├── api/           Route Handlers : session, rôle, validation, délégation au service
│   └── api-docs/      Interface Swagger UI
├── server/            Logique back-end, un dossier par domaine
│   ├── auth/ tournaments/ matches/ users/ audit/
│   │   └── *.schemas.ts       schémas Zod
│   │   └── *.service.ts       règles métier
│   │   └── *.repository.ts    accès Prisma
│   ├── bracket/       Génération du tableau (fonctions pures)
│   ├── score/         Validation des scores (fonctions pures)
│   ├── errors/        Erreurs applicatives et traduction en réponses HTTP
│   └── db/            Client Prisma
├── lib/ et types/     Utilitaires et types partagés côté interface
└── generated/         Client Prisma généré (non versionné)
prisma/                Schéma, migrations et données de démonstration
e2e/                   Tests de bout en bout Playwright
```

Principes appliqués :

- **Séparation des couches** : une route valide l'entrée et vérifie les droits, le service applique les règles métier, le repository est la seule frontière avec Prisma.
- **Injection de dépendances** : les services reçoivent leur repository (et, pour l'authentification, la fonction de comparaison de mot de passe) en paramètre, ce qui permet de les tester avec de faux repositories.
- **Règles métier pures** : le générateur de tableau et le validateur de score n'ont aucune dépendance à React, à Prisma ou à HTTP.
- **Cohérence des données** : chaque match porte un numéro de `version` ; une mise à jour concurrente qui ne touche aucune ligne produit un `409`. La validation du résultat, l'avancement du vainqueur et la clôture éventuelle du tournoi s'exécutent dans une seule transaction.
- **Règle de contestation** : tant qu'une contestation est ouverte, le match n'a pas de vainqueur validé et aucun joueur n'avance.

### Sécurité et données personnelles

- Chaque page et chaque route métier exige une session ; les actions d'administration vérifient le rôle `ADMIN` côté serveur. Seule la documentation `/api-docs` est publique.
- Les erreurs sont normalisées (`{ "error": { "code", "message" } }`) avec les codes `400`, `401`, `403`, `404`, `409` et `500` ; aucune trace d'exécution n'est renvoyée au client.
- Le tableau n'expose ni les adresses e-mail ni les hashs de mot de passe. Le journal d'audit n'est lisible que par un administrateur.
- Les secrets viennent uniquement des variables d'environnement ; `.env` est ignoré par Git.
- L'anonymisation d'un compte remplace le nom par « Joueur supprimé », l'e-mail par une adresse technique unique et supprime le hash du mot de passe. L'identifiant est conservé pour garder des matchs et un audit cohérents. Les mentions légales et la politique de confidentialité sont accessibles depuis le pied de page.

## Configuration

Les variables sont lues depuis `.env` (modèle : `.env.example`).

| Variable                                                             | Rôle                                                                                            |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT` | Paramètres du conteneur PostgreSQL de `docker-compose.yml` (lié à `127.0.0.1` uniquement).      |
| `DATABASE_URL`                                                       | URL de connexion utilisée par Prisma et l'application. Doit correspondre aux valeurs ci-dessus. |
| `NEXTAUTH_SECRET`                                                    | Secret de signature des sessions. Obligatoire ; une valeur aléatoire par environnement.         |
| `NEXTAUTH_URL`                                                       | URL publique de l'application, à définir hors développement local.                              |
| `SEED_PASSWORD`                                                      | Mot de passe partagé des comptes de démonstration (72 octets UTF-8 au maximum).                 |
| `E2E_DATABASE_URL`                                                   | Base dédiée aux tests de bout en bout ; son nom doit se terminer par `_e2e`.                    |

Les valeurs de `.env.example` sont réservées au développement local : en production, utiliser un mot de passe de base de données et un `NEXTAUTH_SECRET` propres, fournis par l'environnement d'hébergement.

## Installation locale

Prérequis : Node.js 24.22.1 (version indiquée dans `.nvmrc`) et Docker avec Docker Compose.

1. Créer la configuration locale avant d'installer les dépendances :

   ```bash
   cp .env.example .env
   ```

   Adapter `POSTGRES_PORT` et `DATABASE_URL` si le port PostgreSQL local 5432 est déjà utilisé. Définir `NEXTAUTH_SECRET` avec une valeur aléatoire (par exemple `openssl rand -base64 32`). Ne jamais committer `.env`.

2. Installer les dépendances :

   ```bash
   npm ci
   ```

   Le script `postinstall` lance `prisma generate` pour créer le client Prisma local à partir de `prisma/schema.prisma`. Il n'est pas nécessaire de committer le client généré.

3. Démarrer PostgreSQL :

   ```bash
   docker compose up -d db
   ```

4. Appliquer les migrations et charger les données de démonstration :

   ```bash
   npm run db:migrate -- --name init
   npm run db:seed
   ```

   `SEED_PASSWORD` dans `.env` définit le mot de passe local partagé des comptes de démonstration ; avec bcrypt, il doit tenir en 72 octets UTF-8 au maximum.

   Connectez-vous avec `admin@tdt.local` pour le compte administrateur ou `joueur01@tdt.local` pour un compte membre ; le mot de passe est la valeur locale de `SEED_PASSWORD`.

5. Démarrer Next.js :

   ```bash
   npm run dev
   ```

   Ouvrir [http://localhost:3000](http://localhost:3000).

   La connexion se fait sur `/connexion`. Auth.js conserve la session dans un cookie JWT ; la déconnexion est disponible depuis la page de profil.
   La protection des pages et des routes métier exige un compte connecté. `/api-docs` reste public.
   Un administrateur peut créer des comptes membres depuis `/admin/membres/nouveau`.
   Les utilisateurs connectés consultent les tournois sur l'accueil ; les administrateurs peuvent en créer depuis `/admin/tournoi/nouveau`.
   Depuis la liste, un administrateur peut gérer les inscriptions et les têtes de série des tournois en préparation.

   Pour démarrer l'application dans Docker à la place du serveur de développement :

   ```bash
   docker compose up --build -d
   ```

   Le service `app` attend que PostgreSQL soit sain et est disponible sur [http://localhost:3000](http://localhost:3000). Les migrations et les données de démonstration restent à appliquer avec les commandes ci-dessus avant le premier démarrage applicatif.

## Tests et qualité

| Commande                | Contenu                                                      |
| ----------------------- | ------------------------------------------------------------ |
| `npm test`              | Tests unitaires, de services, de routes API et de composants |
| `npm run test:coverage` | Mêmes tests avec rapport de couverture (dossier `coverage/`) |
| `npm run test:e2e`      | Parcours de bout en bout (voir ci-dessous)                   |
| `npm run lint`          | Analyse ESLint                                               |
| `npm run typecheck`     | Vérification TypeScript sans émission de fichiers            |
| `npm run format:check`  | Vérification du formatage Prettier                           |
| `npm run build`         | Compilation de production                                    |

Les tests suivent le schéma Arrange–Act–Assert et isolent la base de données par de faux repositories ; seul le test E2E utilise PostgreSQL.

### Audit des dépendances

`npm audit --omit=dev` vérifie les dépendances de production ; `npm audit` inclut aussi l'outillage. Le workflow `.github/workflows/audit.yml` lance chaque semaine `npx tsx scripts/npm-audit-report.ts` et archive les deux rapports. Une alerte haute ou critique en production, ou un audit impossible, fait échouer ce contrôle.

Pour vérifier que l'ensemble du projet respecte le seuil de sécurité, lancer `npm audit --audit-level=high`. Les alertes modérées restent visibles sans faire échouer la commande.

Conserver `prisma`, `@prisma/client` et `@prisma/adapter-pg` sur la même version. Les règles `overrides` imposent des versions corrigées d'[Effect](https://github.com/advisories/GHSA-7589-6fvf-x4pw) et de [mysql2](https://github.com/advisories/GHSA-f763-mv98-7rv9) en attendant que Prisma les intègre. Vérifier les versions proposées par `npm audit fix --force` avant toute application, car une rétrogradation vers Prisma 6 empêche de charger `prisma.config.ts`.

## Tests de bout en bout

Le test navigateur exécute le parcours réel de connexion, de déclaration du résultat, de confirmation par l'adversaire et d'avancement du vainqueur, sur une base PostgreSQL isolée.

1. Créer une base séparée (ne jamais faire pointer `E2E_DATABASE_URL` vers la base de développement ou de production) :

   ```bash
   docker compose exec db createdb -U tdt tdt_e2e
   ```

2. Renseigner `E2E_DATABASE_URL` dans `.env` avec cette base. Par exemple, adapter le port de l'hôte à `POSTGRES_PORT` :

   ```text
   E2E_DATABASE_URL=postgresql://tdt:tdt_dev_password@localhost:5432/tdt_e2e?schema=public
   ```

3. Installer le navigateur Playwright une seule fois, puis lancer le test :

   ```bash
   npx playwright install chromium
   npm run test:e2e
   ```

La commande E2E applique les migrations uniquement à la base configurée par `E2E_DATABASE_URL`, dont le nom doit se terminer par `_e2e`.
Les données de test utilisent des identifiants uniques et sont supprimées à la fin de l'exécution.

## Intégration continue

Le workflow GitHub Actions `.github/workflows/ci.yml` s'exécute sur chaque push et chaque pull request. Il contrôle ESLint et TypeScript, lance les tests Vitest avec couverture et génère `test-results/junit.xml`. Ce rapport est archivé comme artefact et affiché dans le résumé du workflow. Le parcours Playwright utilise un service PostgreSQL éphémère ; les rapports de couverture sont archivés.

Après le succès des contrôles, le workflow construit sans la publier l'image Docker (cibles `runner` pour l'application et `migrate` pour les migrations Prisma) afin de vérifier que le `Dockerfile` reste valide. La publication sur GHCR est réservée au workflow de release.

## Analyse de la qualité

[![Quality Gate](https://sonarcloud.io/api/project_badges/quality_gate?project=emeric-web_tdt)](https://sonarcloud.io/summary/new_code?id=emeric-web_tdt)

Le job `sonar` de la CI analyse `src/` avec [SonarCloud](https://sonarcloud.io/project/overview?id=emeric-web_tdt) (configuration dans `sonar-project.properties`) et lui transmet la couverture Vitest (`coverage/lcov.info`). Les fichiers générés (`src/generated`), les données factices (`src/mocks`) et les tests sont exclus de l'analyse. Le Quality Gate est consultable sur SonarCloud mais ne bloque pas la CI.

L'analyse nécessite le secret `SONAR_TOKEN` (Settings > Secrets and variables > Actions). Sans lui, par exemple pour une pull request venant d'un fork, elle est ignorée avec un message d'information et la CI reste valide. L'analyse automatique de SonarCloud doit rester désactivée pour ne pas entrer en conflit avec celle de la CI.

## Release et versions

Les versions sont calculées par [semantic-release](https://semantic-release.gitbook.io) (configuration dans `.releaserc.json`) à partir des messages de commit au format Conventional Commits :

- `fix:` incrémente la version corrective (`1.0.0` → `1.0.1`) ;
- `feat:` incrémente la version mineure (`1.0.0` → `1.1.0`) ;
- `feat!:` ou un pied de message `BREAKING CHANGE:` incrémente la version majeure ;
- `docs:`, `chore:`, `ci:`, `test:` et `refactor:` ne déclenchent pas de release.

Le workflow `.github/workflows/release.yml` se lance automatiquement après le succès de la CI sur un push de `main` (et reste lançable à la main depuis `main`). Il n'agit que si `main` n'a pas avancé depuis la CI testée. Il :

1. calcule la prochaine version et crée le tag `vX.Y.Z` ;
2. met à jour `CHANGELOG.md`, `package.json` et `package-lock.json`, puis crée le commit `chore(release): X.Y.Z [skip ci]` ;
3. publie la release GitHub avec ses notes ;
4. construit les images Docker et les publie sur GHCR : l'application avec les tags `X.Y.Z`, `X.Y`, `X` et `latest` (par exemple `ghcr.io/emeric-web/tdt:1.2.0`), et les migrations avec `X.Y.Z-migrate`.

Si aucun commit depuis le dernier tag ne justifie une version, rien n'est publié. Le workflow utilise le `GITHUB_TOKEN` ; si la protection de `main` interdit le commit de release, autoriser `github-actions` à contourner la règle.

Le projet ne publie aucun paquet sur npm. Le plugin local [scripts/release-version](scripts/release-version/index.mjs) utilise la commande `npm version` fournie avec Node.js pour synchroniser les deux manifestes. Le remplacement de `@semantic-release/npm` dans `package.json` évite d'installer une seconde copie de npm et ses dépendances vulnérables. Le réexaminer lors de la mise à jour de `semantic-release`.

`npm run release:dry-run` simule une release en local (nécessite `GITHUB_TOKEN`).

## Monitoring

- **Pipeline** : le workflow `.github/workflows/metrics.yml` (lundi, ou lancement manuel) lit l'historique GitHub via `gh api` avec `scripts/pipeline-metrics.ts`. Son résumé donne taux de réussite, durées médiane et maximale par job, tendance hebdomadaire, alertes (2 échecs consécutifs sur `main`, durée supérieure à 2 fois la médiane) et métriques DORA. Le CSV des jobs est archivé en artefact.
- **Incidents** : les incidents se déclarent avec le modèle d'issue « Incident » (label `incident` à créer, version concernée obligatoire). Ils alimentent le taux d'échec des changements et le délai de rétablissement.
- **Application** : `GET /api/health` (publique) répond 200 si la base est joignable et 503 sinon. Le `Dockerfile` déclare un `HEALTHCHECK` sur cette route et `docker-compose.yml` limite les logs à 5 fichiers de 10 Mo par service.
- **Logs** : les erreurs 500 sont dans les logs du conteneur (`docker compose logs --since 24h app`).
- **Disponibilité** : `.github/workflows/health.yml` interroge `/api/health` toutes les 15 minutes ; il ne s'active que si la variable de dépôt `HEALTH_URL` est définie.

## Commandes utiles

- `npm run db:generate` régénère le client Prisma après une modification du schéma.
- `npm run db:migrate` crée et applique une migration en développement.
- `npm run db:seed` charge les données de démonstration.
- `npm run db:studio` ouvre Prisma Studio.
- `npm run format` applique Prettier.

## Déploiement

L'application tourne dans Docker sur un VPS Ubuntu (OVHcloud), derrière Apache qui assure le HTTPS et le reverse proxy vers `127.0.0.1:3000`. PostgreSQL 16 n'est pas exposé publiquement.

1. **Release** : le workflow `release.yml` (automatique après la CI sur `main`) publie sur GHCR deux images de la même version : `ghcr.io/emeric-web/tdt:X.Y.Z` (application) et `X.Y.Z-migrate` (migrations Prisma).
2. **Déploiement** : le workflow `deploy.yml` (_Actions_ → _Déploiement TDT_ → _Run workflow_, champ `version`) s'exécute dans l'environnement GitHub `production`. Il se connecte au VPS par SSH avec une clé dédiée à commande restreinte ; le script du serveur vérifie les prérequis, télécharge les deux images, déclenche une sauvegarde PostgreSQL, applique les migrations, met à jour le seul service `app` puis contrôle sa santé, sa version et la réponse HTTPS.
3. **Secrets** : `TDT_SSH_PRIVATE_KEY` et `TDT_SSH_KNOWN_HOSTS` (secrets) et `TDT_VPS_HOST` (variable) sont définis dans l'environnement `production`. La configuration du serveur (`.env`, `compose.prod.yml`) n'est pas versionnée.
4. Ne jamais exécuter `npm run db:seed` ni `prisma migrate dev` en production.

Les migrations ne sont pas réversibles automatiquement : revenir à l'ancienne image ne restaure pas l'ancien schéma. Une sauvegarde PostgreSQL quotidienne est réalisée sur le VPS, et une sauvegarde est déclenchée avant chaque migration.
