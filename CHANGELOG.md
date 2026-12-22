## [1.4.2](https://github.com/emeric-web/tdt/compare/v1.4.1...v1.4.2) (2026-12-22)

### Bug Fixes

* **deps:** mettre à jour les dépendances et éliminer les vulnérabilités ([3f10971](https://github.com/emeric-web/tdt/commit/3f10971ecd744b28f1865788c054fa1e3684aed8))

## [1.4.1](https://github.com/emeric-web/tdt/compare/v1.4.0...v1.4.1) (2026-11-24)

### Bug Fixes

* **deps:** corriger la vulnérabilité d’Effect ([8c11ec3](https://github.com/emeric-web/tdt/commit/8c11ec3d223c376d4bde8ccbba4475f4ec494e76))

## [1.4.0](https://github.com/emeric-web/tdt/compare/v1.3.3...v1.4.0) (2026-11-09)

### Features

* **metrics:** calculer les métriques DORA sur les déploiements réels ([0268ee9](https://github.com/emeric-web/tdt/commit/0268ee9e53237771c4ab1a6a48d49dc5f888dc84))

## [1.3.3](https://github.com/emeric-web/tdt/compare/v1.3.2...v1.3.3) (2026-11-09)

### Bug Fixes

* **deps:** corriger les vulnérabilités npm audit ([cbaf060](https://github.com/emeric-web/tdt/commit/cbaf06021987859439e27c5718f78c2b9a6d1ca2))

## [1.3.2](https://github.com/emeric-web/tdt/compare/v1.3.1...v1.3.2) (2026-11-05)

### Bug Fixes

* **docker:** réduire l'image de migration à ses dépendances de production ([1227f64](https://github.com/emeric-web/tdt/commit/1227f641ba44898bec59da187009c9c311b605cd))

## [1.3.1](https://github.com/emeric-web/tdt/compare/v1.3.0...v1.3.1) (2026-11-03)

### Bug Fixes

* test déploiement auto ([1f451ac](https://github.com/emeric-web/tdt/commit/1f451ac768e80e50550b5e4bbbd63de4d2ff0609))

## [1.3.0](https://github.com/emeric-web/tdt/compare/v1.2.0...v1.3.0) (2026-11-03)

### Features

* **ci:** ajouter le workflow de déploiement sécurisé sur le serveur de producition ([7ba088a](https://github.com/emeric-web/tdt/commit/7ba088a82b6c9c3277850c9021a941ad69ca3785))

### Bug Fixes

* test déploiement auto ([94e9d90](https://github.com/emeric-web/tdt/commit/94e9d905dc9a0d9fecde83861c99783bbb8d4c4e))

## [1.2.0](https://github.com/emeric-web/tdt/compare/v1.1.0...v1.2.0) (2026-10-29)

### Features

* **ci:** ajouter la publication des images Docker de migration Prisma ([4ffa750](https://github.com/emeric-web/tdt/commit/4ffa7507264f43d093912a5396390c3a9734cf8c))

## [1.1.0](https://github.com/emeric-web/tdt/compare/v1.0.0...v1.1.0) (2026-10-29)

### Features

* **monitoring:** ajouter la route de santé et la surveillance des conteneurs ([853ea08](https://github.com/emeric-web/tdt/commit/853ea085a23d328c6e750850a3ee324ead5a8626))

## 1.0.0 (2026-10-28)

### Features

* **admin:** ajouter l’interface de création des membres ([2df6610](https://github.com/emeric-web/tdt/commit/2df6610d5b15004c2247366f1543273167dbb1ae))
* **admin:** ajouter la file d’arbitrage et le journal d’audit ([495c621](https://github.com/emeric-web/tdt/commit/495c621d2c131362b4f63c61505d525d1e155be6))
* **admin:** gérer les inscriptions et les têtes de série ([9e67647](https://github.com/emeric-web/tdt/commit/9e676471617380ccc07d871e2fab003c78b6bfd6))
* **admin:** refondre l'espace admin et ajouter litiges et matchs à planifier ([9e4dd06](https://github.com/emeric-web/tdt/commit/9e4dd06e06eb58ea8c85e008c095bcf0691d1bc5))
* **api:** ajouter la validation des entrées et la gestion centralisée des erreurs ([473aba0](https://github.com/emeric-web/tdt/commit/473aba0134c01172cd5fd12ae31e952a4442c2d0))
* **api:** exposer l’anonymisation du membre connecté ([20cef7e](https://github.com/emeric-web/tdt/commit/20cef7e6c5e716e57f43bf67a499d33ae5bb6d1d))
* **api:** exposer l’arbitrage et la consultation d’audit ([6fd3c7f](https://github.com/emeric-web/tdt/commit/6fd3c7f0823993a8b148fa2c28c65835bb9fda87))
* **app:** refaire l’accueil et la navigation ([7ab1436](https://github.com/emeric-web/tdt/commit/7ab14367fb42bfdfc96f90884d186afc7e94e978))
* **auth:** ajouter l’interface de connexion et de déconnexion ([6b570fe](https://github.com/emeric-web/tdt/commit/6b570fe36d3de32919dbb9e1c0b4b6d8f4828129))
* **auth:** configurer l’authentification Credentials et les sessions ([138714c](https://github.com/emeric-web/tdt/commit/138714caa3befd0e0324b324ee55ddb850288988))
* **auth:** protéger les pages et les routes selon les rôles ([9cfb7c1](https://github.com/emeric-web/tdt/commit/9cfb7c1a155b74cac2329a035f2dfe979b96c9f6))
* **bracket:** afficher le tableau et les fiches de match ([623490b](https://github.com/emeric-web/tdt/commit/623490b2d444ebfabc84583986ab19d974aec0c2))
* **bracket:** générer le tableau avec têtes de série et exempts ([61fbfa3](https://github.com/emeric-web/tdt/commit/61fbfa36c3ad0dff1672604e17f1e1e24155255d))
* **bracket:** gérer le tirage et le cycle de vie du tournoi ([e18c664](https://github.com/emeric-web/tdt/commit/e18c6646550e78233d75251e53c379e76d8a4e2b))
* **db:** créer le schéma Prisma les migrations et les données de démonstration ([40af225](https://github.com/emeric-web/tdt/commit/40af2251027b51baccf3202acebeb47152f0db33))
* **docker:** conteneuriser l’application Next.js ([3fdf504](https://github.com/emeric-web/tdt/commit/3fdf50435dc59d3c00121562b92ebf80699e76ac))
* **header:** fixer l'en-tête et limiter le style admin à l'espace admin ([666e37f](https://github.com/emeric-web/tdt/commit/666e37f5983462de4630f2888d0e2a78b8b7d34f))
* **home:** n'afficher que les tournois en cours sur l'accueil ([f0daa2f](https://github.com/emeric-web/tdt/commit/f0daa2fc466b6b289e630b7256669b7499de60f8))
* **matches:** afficher les horaires terrains et matchs à planifier pour utilisateur normal ([c055125](https://github.com/emeric-web/tdt/commit/c05512555e12580b8e5cd7ab81593ff13a127454))
* **matches:** ajouter les actions de revue (corriger) sur la page de match ([5ad2486](https://github.com/emeric-web/tdt/commit/5ad248676e137f450e62ea5f254242aba9bbce96))
* **matches:** arbitrer les résultats et avancer le vainqueur ([c31fd66](https://github.com/emeric-web/tdt/commit/c31fd660ffedc0ae34428c602bce5f2250d9fbec))
* **matches:** déclarer les résultats depuis une page dédiée ([d0f01db](https://github.com/emeric-web/tdt/commit/d0f01db2393066e140e250f1e1bdd1fe7e9a4ecb))
* **matches:** encadrer les corrections après validation ([cf31845](https://github.com/emeric-web/tdt/commit/cf31845501568da52872e6a193a76e45ccbc8885))
* **matches:** étendre les prochains matchs aux résultats non validés ([6e9d20b](https://github.com/emeric-web/tdt/commit/6e9d20b4b25f3ee626813103d4f6021a190ab852))
* **matches:** gérer les propositions de correction du vainqueur ([bdfb4c1](https://github.com/emeric-web/tdt/commit/bdfb4c175ab6d3feb500ce687945ebee630a9fd9))
* **matches:** permettre au déclarant de confirmer une correction proposée ([77c60bf](https://github.com/emeric-web/tdt/commit/77c60bf5b4bc15d68a4b218c66d59b66fb5b2c71))
* **matches:** permettre la planification des matchs ([d0eadbe](https://github.com/emeric-web/tdt/commit/d0eadbe2a6369742805a276b33880d1597d9e5a2))
* **participants:** ajouter les API d’inscription et de gestion des têtes de série ([7c02698](https://github.com/emeric-web/tdt/commit/7c026980edf7f78213b7334f86c3e23427f5adad))
* **privacy:** ajouter les mentions légales et la politique de confidentialité ([8c638b1](https://github.com/emeric-web/tdt/commit/8c638b1aff85e675dea8479fcd496d32bf584bcb))
* **scores:** gérer les contestations du score sans valider ni avancer le vainqueur ([4775f28](https://github.com/emeric-web/tdt/commit/4775f28c8eb90346d70d5840e35ffe3674020e98))
* **scores:** valider les scores et le format du troisième set ([a565745](https://github.com/emeric-web/tdt/commit/a56574532684cc1c8a86d0f98996268058c80223))
* **tournaments:** ajouter l’API de création et de consultation ([f21e432](https://github.com/emeric-web/tdt/commit/f21e432f63306fdd41e91bb606d2cce8f7f145b7))
* **tournaments:** clôturer le tournoi après validation de la finale ([46ff4e4](https://github.com/emeric-web/tdt/commit/46ff4e49ee2872b7759b504c1eae6d176ebb0b31))
* **tournaments:** créer et lister les tournois depuis l’interface ([1adbec3](https://github.com/emeric-web/tdt/commit/1adbec3057cea8110c4ce503f0971f5dcb4a0380))
* **tournaments:** structurer la liste avec service et repository ([6129dbf](https://github.com/emeric-web/tdt/commit/6129dbfae1021f09ffce2939c97df9062f739abc))
* **users:** ajouter l’API de création des comptes membres ([fade0f6](https://github.com/emeric-web/tdt/commit/fade0f6bb80a3ea384ef48280ee1bf68b7fd7e11))
* **users:** ajouter la liste paginée des membres ([bea0114](https://github.com/emeric-web/tdt/commit/bea0114c6f6b56c485ac745712794e5a9b215f29))
* **users:** permettre l’anonymisation de son compte ([bcb82c0](https://github.com/emeric-web/tdt/commit/bcb82c0b10b93ac42421a5ad352ab356a6e70e97))
* **users:** préparer l’anonymisation des comptes ([7751617](https://github.com/emeric-web/tdt/commit/77516176939094161bc8ea1bb0c8a0bd80297e10))
* **users:** update temporary password minimum length to 9 characters ([9d26dfc](https://github.com/emeric-web/tdt/commit/9d26dfc85974e2db93727fd091f3edef820217a3))

### Bug Fixes

* **app:** corriger les chemins et le parcours e2e après la refonte ([6d9847c](https://github.com/emeric-web/tdt/commit/6d9847c18f60bc9638fd5fe921f6f2f2ad9e792b))
* **ci:** corriger les vérifications et rapports GitHub Actions ([66070f5](https://github.com/emeric-web/tdt/commit/66070f5192f977604f99c123ae9bcd565a98f229))
* **ci:** définir DATABASE_URL dans le workflow de release ([a3ecfff](https://github.com/emeric-web/tdt/commit/a3ecfff27451e393ed00009b654bea7de595079e))
* **ci:** épingler le preset conventionalcommits compatible avec semantic-release ([84f4734](https://github.com/emeric-web/tdt/commit/84f473456d35c14ff03689432d09fa68e44ab8e5))
* **lint:** corriger les erreurs et avertissements ESLint ([6def04d](https://github.com/emeric-web/tdt/commit/6def04d239b24feaf1cc293833db1c1447cbd43e))
