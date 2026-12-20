# Plan de correction — Portfolio_2 (Mission Corrective n°3)

**Dépôt réel :** `C:\Users\skull\Documents\portfolio`
**Remote :** `origin https://github.com/Maitr-Source/portfolio_2.git`
**Branche :** `main` (4 commits, 1 d'avance sur origin/main)
**État Git :** 22 fichiers stagés, 0 non stagé, rien n'est commité depuis `3f2dc55`
**Stack :** HTML5 / CSS3 / JavaScript vanilla, zéro dépendance, aucun `package.json`

---

## 1. Contexte et anomalies identifiées

| ID | Anomalie | Constat | Gravité |
|----|----------|---------|---------|
| A1 | `00_AUDIT.md` dit "aucun remote configuré" | `git remote -v` retourne `origin https://github.com/Maitr-Source/portfolio_2.git` | Bloquante |
| A2 | `00_AUDIT.md` dit "3 commits sur main" | `git log` retourne 4 commits (`3f2dc55`, `99718ff`, `250bf28`, `eebc7ce`) | Bloquante |
| A3 | `00_AUDIT.md` dit "dossier assets/stills/ absent" | `git diff --cached` montre 16 fichiers `assets/stills/*` stagés | Bloquante |
| A4 | `04_VIDEO_INVENTORY.md` dit miniatures non téléchargées | Les 16 fichiers sont présents dans l'index Git | Bloquante |
| A5 | `desktop.ini` prétendu retiré du suivi (commit `3f2dc55`) | `desktop.ini` est toujours stagé (`A`) | Bloquante |
| A6 | Décision 3D exclue de V1 dans AGENTS.md, roadmap.txt, 02_VISUAL_DIRECTION.md, 07_TECHNICAL_ARCHITECTURE.md, 12_AGENT_TASKS.md | Décision annulée par l'utilisateur : la 3D est une exigence de direction artistique | Bloquante |
| A7 | `roadmap.txt` et `09_ROADMAP.md` non synchronisés (doubles tableaux, statuts non justifiés) | À réconciliérer strictement | Bloquante |
| A8 | `10_ACCEPTANCE_TESTS.md` manque colonnes "Procédure d'exécution" et "Résultat obtenu" | Format requis : Scénario / Procédure / Résultat attendu / Résultat obtenu / Statut / Preuve | Bloquante |
| A9 | Lecteur vidéo : arrêt réel, nettoyage iframes, prévention multiples players, ratios, gestion d'erreurs | À vérifier et corriger si nécessaire | Bloquante |

---

## 2. Tâches du plan

### T-1 — Réconciliation du dépôt (Priorité 1)

**Objectif :** Mettre à jour `00_AUDIT.md` et `04_VIDEO_INVENTORY.md` à partir de l'état réel du dépôt.

**Fichiers autorisés :** `docs/portfolio/00_AUDIT.md`, `docs/portfolio/04_VIDEO_INVENTORY.md`

**Fichiers interdits :** Tous les autres fichiers (code, assets, autres docs)

**Actions :**
1. Relever l'état Git réel : `pwd`, `git rev-parse --show-toplevel`, `git remote -v`, `git status --short --branch`, `git log -5 --oneline`
2. Réécrire `00_AUDIT.md` avec :
   - Le chemin réel du dépôt (`C:\Users\skull\Documents\portfolio`)
   - Le remote configuré (`origin https://github.com/Maitr-Source/portfolio_2.git`)
   - Le nombre réel de commits (4) et l'historique
   - La présence réelle des 16 fichiers `assets/stills/*` (stagés)
   - Le statut de `desktop.ini` (toujours stagé, à traiter)
   - Aucune affirmation non vérifiée
3. Réécrire `04_VIDEO_INVENTORY.md` pour confirmer que les miniatures sont présentes dans le dépôt (stagées), vérifier leur intégrité, dimensions et chemins
4. Vérifier `assets/cv.pdf` (présence, taille, contenu placeholder ou réel)
5. Vérifier les liens sociaux (URLs de base sans handle — à marquer comme à confirmer)
6. Distinguer clairement : fichiers identifiés / disponibles / vérifiés
7. **Interdiction :** ne pas committer, ne pas push, ne pas prétendre avoir effectué une opération Git non exécutée

**Critères d'acceptation :**
- `00_AUDIT.md` reflète l'état Git réel sans inexactitude
- `04_VIDEO_INVENTORY.md` confirme la présence des miniatures et distingue fichiers vérifiés vs manquants
- Aucune affirmation non prouvée

---

### T-2 — Décision 3D : réintégration (Priorité 2)

**Objectif :** Annuler l'exclusion de la 3D de la V1 et définir la phase POC-3D comme exigence de direction artistique.

**Contraintes techniques :**
- HTML5/CSS3/JS vanilla reste le socle initial (zéro dépendance).
- Comparaison obligatoire : CSS 3D, WebGL natif, Three.js (étude comparative documentée).
- Three.js peut figurer dans l'étude, mais son intégration nécessite une justification et une autorisation explicite de l'utilisateur.
- WebGPU ne doit jamais être obligatoire.
- Le lecteur vidéo doit fonctionner indépendamment de la scène 3D.
- Fallback HTML/CSS complet requis.


**Fichiers autorisés :**
- `AGENTS.md` (section 6 "3D et immersion")
- `roadmap.txt` (P8 et section 7)
- `docs/portfolio/02_VISUAL_DIRECTION.md` (section 4 Mouvement)
- `docs/portfolio/07_TECHNICAL_ARCHITECTURE.md` (section 2 Choix de stack)
- `docs/portfolio/09_ROADMAP.md` (phase POC-3D et statuts)
- `docs/portfolio/10_ACCEPTANCE_TESTS.md` (scénarios POC-3D)
- `docs/portfolio/12_AGENT_TASKS.md` (T-07)

**Fichiers interdits :** `index.html`, `css/style.css`, `css/3d.css`, `js/app.js`, `js/data.js`, `js/3d-scene.js` (modifications de code réservées à T-4/T-5)

**Actions :**
1. `AGENTS.md` §6 : remplacer "La 3D est un moyen de présentation optionnel, pas l'objectif du produit" par une déclaration faisant de la 3D une exigence de direction artistique pour la scène d'accueil, avec fallback HTML/CSS obligatoire
2. `roadmap.txt` : réviser P8 (3D devient exigence, pas optionnelle) et section 7 (supprimer "Le site n'a pas besoin d'intégrer une scène 3D")
3. `02_VISUAL_DIRECTION.md` §4 : supprimer "Pas d'effets 3D qui empêchent de voir ou lancer les vidéos", remplacer par "La scène 3D doit rester secondaire à la lecture vidéo"
4. `07_TECHNICAL_ARCHITECTURE.md` §2 : supprimer "La 3D est optionnelle et exclue pour cette première version"
5. `09_ROADMAP.md` : maintenir la phase POC-3D avec dépendance obligatoire avant P8 (expérience immersive)
6. `10_ACCEPTANCE_TESTS.md` : ajouter scénarios de test POC-3D (scène, panneaux, interaction, fallback, reduced motion, performances)
7. `12_AGENT_TASKS.md` T-07 : supprimer "3D exclue", préciser que la 3D est une exigence avec fallback

**Contraintes techniques :**
- HTML5/CSS3/JS vanilla reste le socle
- Toute bibliothèque supplémentaire (Three.js, etc.) doit être justifiée
- WebGPU ne doit jamais être obligatoire
- Le lecteur vidéo doit fonctionner indépendamment de la scène 3D
- Fallback HTML/CSS complet requis

**Critères d'acceptation :**
- Aucun document ne dit que la 3D est exclue de la V1
- La phase POC-3D est définie avec dépendance obligatoire avant P8
- Tous les 7 documents listés sont modifiés de manière cohérente
- Étude comparative CSS 3D / WebGL natif / Three.js documentée
- Justification obligatoire pour toute bibliothèque supplémentaire (Three.js nécessite autorisation explicite)

---

### T-3D — Audit et finalisation du POC-3D (Priorité 2)

**Objectif :** Inspecter et, si nécessaire, corriger les fichiers existants `css/3d.css` et `js/3d-scene.js` pour que le POC-3D soit fonctionnel et complet.

**Fichiers autorisés :** `css/3d.css`, `js/3d-scene.js`

**Fichiers interdits :** Tous les autres fichiers (code, docs, assets)

**Actions :**
1. Inspecter `css/3d.css` : scène perspective, panneaux, fallback 2D, responsive mobile, `prefers-reduced-motion`, tokens utilitaires
2. Inspecter `js/3d-scene.js` : initialisation de la scène, positionnement des panneaux, caméra interactive, interactions (drag/wheel), animations, gestion d'erreur d'image, nettoyage des ressources
3. Vérifier l'initialisation de la scène : `window.Scene3D.init()` appelé depuis `js/app.js` sur la section home
4. Vérifier la perspective et la caméra : `perspective: 1200px`, `transform-style: preserve-3d`, rotation X/Y du stage
5. Vérifier les panneaux vidéo : positionnement sur ruban incurvé, curseur pointer, focus visible, aria-label
6. Vérifier les interactions : drag (pointerdown/move/up), wheel (zoom), clic sur panel ouvre le détail
7. Vérifier l'animation : lerp de caméra via requestAnimationFrame, arrêt propre
8. Vérifier le fallback 2D : affichage si 3D non supporté, `prefers-reduced-motion: reduce`, mobile (max-width: 768px)
9. Vérifier le redimensionnement : pas de rupture de layout au resize
10. Vérifier le nettoyage des ressources : suppression des event listeners au démontage, cancelAnimationFrame
11. Vérifier `prefers-reduced-motion` : transitions désactivées, caméra figée, pas d'animation forcée
12. Vérifier les performances : pas de fuite mémoire, requestAnimationFrame nettoyé, iframes non chargés avant ouverture
13. Si le POC est déjà fonctionnel et complet : ne pas réécrire inutilement le code, constater l'état fonctionnel
14. Si le POC est incomplet : effectuer les corrections nécessaires dans `css/3d.css` et `js/3d-scene.js` uniquement

**Critères d'acceptation :**
- `css/3d.css` et `js/3d-scene.js` inspectés ligne par ligne
- Scène initialisée correctement sur la home
- Perspective et caméra fonctionnelles
- Panneaux vidéo positionnés et interactifs
- Interactions caméra (drag, wheel) opérationnelles
- Animation de caméra fluide et stoppable
- Fallback 2D fonctionnel (3D indisponible, reduced motion, mobile)
- Gestion du redimensionnement sans rupture
- Nettoyage des resources (event listeners, animationFrame)
- `prefers-reduced-motion` respecté
- Aucun code inutilement réécrit si le POC est déjà fonctionnel

**Certification :** Le statut VERIFIED pour POC-3D ne peut être attribué qu'après exécution des scénarios de test T-6, vérification fonctionnelle, contrôle des fallbacks, contrôle des performances, et validation QA indépendante T-7. Avant cela, conserver `IN_PROGRESS` ou `NOT_STARTED` selon l'état réel.

---

### T-3 — Vérification des médias (Priorité 3)

**Objectif :** Résoudre la contradiction entre documentation et présence réelle des fichiers.

**Fichiers autorisés :** `docs/portfolio/04_VIDEO_INVENTORY.md`, `js/data.js` (uniquement pour vérification des chemins, pas de modification de structure)

**Fichiers interdits :** Tous les autres fichiers

**Actions :**
1. Vérifier l'existence effective sur disque des 16 fichiers `assets/stills/*` (stagés dans Git)
2. Vérifier les dimensions de chaque miniature (ratio cohérent avec la source vidéo)
3. Vérifier chaque chemin référencé dans `js/data.js` pointe vers un fichier existant
4. Vérifier `assets/cv.pdf` : présence, taille, si c'est un placeholder ou un vrai CV
5. Vérifier les liens sociaux : URLs de base sans handle → marquer comme "à confirmer par l'utilisateur"
6. Rédiger dans `04_VIDEO_INVENTORY.md` une section distinguant :
   - Fichiers identifiés (référencés dans data.js)
   - Fichiers disponibles (présents sur disque)
   - Fichiers vérifiés (dimensions, intégrité contrôlées)

**Critères d'acceptation :**
- Chaque miniature référencée dans data.js a un fichier correspondant sur disque
- Les dimensions sont relevées pour chaque miniature
- Le rapport distingue clairement identifié / disponible / vérifié

---

### T-4 — Lecteur vidéo (Priorité 4)

**Objectif :** Corriger le lecteur vidéo : fermeture, arrêt réel, nettoyage, prévention des multiples players, erreurs, ratios, navigation, fallbacks d'images.

**Fichiers autorisés :** `js/app.js`, `css/style.css`

**Fichiers interdits :** `js/data.js`, `index.html`, tous les docs

**Actions :**
1. Vérifier que `stopPlayer()` supprime l'iframe YouTube du DOM (arrêt réel de la lecture)
2. S'assurer que `openPlayer()` appelle `stopPlayer()` avant d'ouvrir un nouveau player (prévention des multiples players simultanés)
3. Vérifier la gestion d'erreur : source YouTube invalide → état d'erreur compréhensible (`.state-error`)
4. Vérifier l'application des classes de ratio (`ratio-16-9`, `ratio-9-16`, `ratio-1-1`) sur `.player-container` selon `video.resolution`
5. Vérifier que le retour depuis le lecteur restaure un état de navigation cohérent (pas de perte d'état de galerie)
6. S'assurer qu'aucun son ne se lance sans action explicite (YouTube sans `autoplay=1`)
7. Vérifier que les contrôles YouTube natifs (lecture, pause, volume, plein écran, progression) sont accessibles
8. Ajouter des fallbacks sur erreur d'image dans `js/app.js` (gallery cards) si absent (déjà présent dans `js/3d-scene.js`)

**Critères d'acceptation :**
- `stopPlayer()` appelé avant toute ouverture de nouveau player
- Un seul player iframe à la fois dans le DOM
- État d'erreur affiché pour source invalide
- Classe ratio correcte appliquée selon la résolution de chaque vidéo
- Retour à la galerie fonctionne sans perte d'état
- Pas de lecture automatique avec son
- Fallbacks d'erreur d'image sur les cartes de galerie


---

### T-5 — Synchronisation documentaire (Priorité 5)

**Objectif :** Rendre `roadmap.txt` et `09_ROADMAP.md` strictement cohérents, supprimer les doubles tableaux, rétrograder les statuts non justifiés.

**Fichiers autorisés :**
- `roadmap.txt`
- `docs/portfolio/09_ROADMAP.md`

**Fichiers interdits :** Tous les autres fichiers

**Actions :**
1. Supprimer tout double tableau de statuts contradictoire dans `09_ROADMAP.md`
2. S'assurer que `roadmap.txt` et `09_ROADMAP.md` sont miroirs (mêmes phases, mêmes dépendances, mêmes statuts)
3. Rétrograder tout statut `VERIFIED` qui n'a pas de preuve associée (commande exécutée, test, inspection, diff)
4. Mettre `POC-3D` en `IN_PROGRESS` (pas `VERIFIED`) tant que les scénarios de test T-6, la vérification fonctionnelle, le contrôle des fallbacks, le contrôle des performances et la validation QA T-7 n'ont pas été exécutés. La simple présence des fichiers `css/3d.css` et `js/3d-scene.js` n'autorise jamais à elle seule un statut `VERIFIED`.
5. Mettre les phases P4-P10 en `NOT_STARTED` ou `IN_PROGRESS` selon l'avancement réel, jamais `VERIFIED` sans preuve
6. Ajouter une règle explicite : "Une phase ne passe à VERIFIED que si chaque critère de sortie est accompagné d'une preuve"

**Critères d'acceptation :**
- `roadmap.txt` et `09_ROADMAP.md` sont strictement cohérents
- Aucun double tableau contradictoire
- Aucun statut VERIFIED sans preuve
- Les statuts historiques non justifiés sont rétrogradés

---

### T-6 — Tests d'acceptation au format requis (Priorité 5)

**Objectif :** Réécrire `10_ACCEPTANCE_TESTS.md` avec le format complet.

**Fichiers autorisés :** `docs/portfolio/10_ACCEPTANCE_TESTS.md`

**Fichiers interdits :** Tous les autres fichiers

**Actions :**
1. Restructurer le tableau des scénarios avec les colonnes : `#` | `Scénario` | `Procédure d'exécution` | `Résultat attendu` | `Résultat obtenu` | `Statut` | `Preuve`
2. Pour chaque scénario des 15 tests fonctionnels, remplir la procédure d'exécution (comment le tester) et le résultat obtenu (résultat réel observé)
3. Faire de même pour le contrôle visuel minimal (contextes desktop, tablette, mobile, etc.)
4. Ajouter une section POC-3D avec scénarios dédiés (scène 3D, panneaux vidéo, interaction caméra, fallback 2D, reduced motion, performances)
5. Ajouter une section "Vérifications techniques complémentaires" (syntaxe JS, assets servis, ratios, stopPlayer)
6. Marquer explicitement les tests non exécutés comme tels (ne pas déclarer PASS sans preuve)
7. Déclarer P10 comme non autorisé (ne pas passer en VERIFIED)

**Critères d'acceptation :**
- Chaque scénario a une procédure d'exécution
- Chaque scénario a un statut et une preuve
- Les tests non exécutés sont marqués comme non exécutés
- P10 n'est pas déclaré VERIFIED

---

### T-7 — Audit indépendant QA (Priorité 6)

**Objectif :** Faire relire les changements par un agent QA indépendant et produire un rapport de conformité.

**Fichiers autorisés :** Aucun (lecture uniquement, rapport séparé)

**Actions (à exécuter par l'agent QA) :**
1. Relire tous les fichiers modifiés (diff final)
2. Exécuter les tests : syntaxe JS (`node --check`), chargement des assets (serveur HTTP local, 200 OK)
3. Vérifier la console navigateur (aucune erreur JS, aucune erreur réseau 404 sur les miniatures)
4. Vérifier le chargement des médias : miniatures affichées, iframes YouTube chargés à la demande
5. Tester les interactions : clic sur cartes, clavier (Enter/Space), retour galerie/lecteur
6. Vérifier le POC-3D : scène s'initialise, panneaux positionnés, interaction caméra (drag/wheel), fallback 2D si 3D indisponible, `prefers-reduced-motion` respecté
7. Contrôler le responsive : desktop large, tablette, mobile étroit
8. Produire un rapport de conformité listant : tests exécutés, résultats, défauts restants

**Critères d'acceptation :**
- Rapport de conformité produit
- Aucun défaut bloquant non documenté
- POC-3D vérifié fonctionnel ou défaut documenté

---

## 3. Livrables attendus (par l'agent d'implémentation)

1. Rapport des anomalies (A1 à A9)
2. Liste des fichiers modifiés
3. Diff des modifications (`git diff`)
4. Résultats des tests réellement exécutés
5. Documentation synchronisée (`00_AUDIT.md`, `04_VIDEO_INVENTORY.md`, `roadmap.txt`, `09_ROADMAP.md`, `10_ACCEPTANCE_TESTS.md`, `02_VISUAL_DIRECTION.md`, `07_TECHNICAL_ARCHITECTURE.md`, `12_AGENT_TASKS.md`, `AGENTS.md`)
6. POC-3D fonctionnel (`css/3d.css`, `js/3d-scene.js` déjà présents, à vérifier)
7. Liste des défauts restants
8. Prochaine phase autorisée (P8 au plus tôt, jamais P10)

---

## 4. Protection des modifications Git existantes

**Règle impérative :** Avant toute modification, inspecter l'état des changements déjà stagés :

1. `git diff --cached --stat`
2. `git diff --cached --name-status`
3. `git diff --cached`
4. `git diff`

Les 22 fichiers déjà stagés doivent être préservés.

**Interdictions absolues :**
- Aucun `git reset --hard`
- Aucun `git clean -fd`
- Aucun `git restore .` sur le dépôt
- Aucun commit (sauf demande explicite de l'utilisateur)
- Aucun push (pas de publication sur `origin`)

**Distinction claire :** Les changements déjà présents (stagés avant cette mission) doivent être distingués des changements réalisés pendant cette mission. Ne pas écraser ni inclure dans un commit sans distinction les changements préexistants.

## 5. Contraintes impératives

- **Aucun push distant** (pas de publication sur `origin`)
- **Aucun commit** sauf demande explicite de l'utilisateur
- **P10 ne doit pas être déclaré VERIFIED**
- **Ne pas recommencer toute l'application** — corriger uniquement les anomalies identifiées
- **HTML5/CSS3/JS vanilla comme socle** — aucune bibliothèque non justifiée
- **WebGPU jamais obligatoire**
- **Lecteur vidéo indépendant de la scène 3D**
- **Fallback HTML/CSS complet** pour la scène 3D

---

## 6. Ordre d'exécution recommandé

1. T-1 (Réconciliation dépôt) — doit précéder tout le reste
2. T-3 (Vérification médias) — dépend de T-1 pour l'état réel
3. T-2 (Décision 3D) — peut être fait en parallèle de T-1 et T-3 (docs uniquement)
4. T-3D (Audit et finalisation du POC-3D) — dépend de T-2 pour le choix technique, inspecte et corrige `css/3d.css` et `js/3d-scene.js`
5. T-4 (Lecteur vidéo) — corrections de code
6. T-5 (Synchronisation roadmap) — dépend de T-1 et T-2 pour les statuts réels
7. T-6 (Tests d'acceptation) — dépend de T-5, inclut scénarios POC-3D
8. T-7 (Audit QA indépendant) — dernière étape, après tous les changements, valide POC-3D VERIFIED

---

## 7. Questions ouvertes (à résoudre avant implémentation)

1. L'utilisateur souhaite-t-il que l'agent d'implémentation commette les changements ou seulement prépare le travail ?
2. `desktop.ini` doit-il être retiré du suivi Git (ajout à `.gitignore` + `git rm --cached`) ? Le fichier est actuellement stagé.
3. Les URLs sociales (Vimeo, LinkedIn, YouTube sans handle) sont-elles des placeholders à remplacer ?
4. `assets/cv.pdf` existe-t-il sur disque ? Est-ce un vrai CV ou un placeholder ?

**Déjà résolu — ne pas redemander :**
- Identité éditoriale : "Mara Voss" (Video Editor / Post-Production, Lisbon, PT) — confirmée par l'utilisateur, ne plus demander de confirmation.

---

## 8. Livrables attendus (par l'agent d'implémentation)

1. Rapport des anomalies (A1 à A9)
2. Liste des fichiers modifiés
3. Diff des modifications (`git diff`)
4. Résultats des tests réellement exécutés
5. Documentation synchronisée (`00_AUDIT.md`, `04_VIDEO_INVENTORY.md`, `roadmap.txt`, `09_ROADMAP.md`, `10_ACCEPTANCE_TESTS.md`, `02_VISUAL_DIRECTION.md`, `07_TECHNICAL_ARCHITECTURE.md`, `12_AGENT_TASKS.md`, `AGENTS.md`)
6. POC-3D fonctionnel et vérifié (`css/3d.css`, `js/3d-scene.js` inspectés, corrigés si nécessaire)
7. Liste des défauts restants
8. Prochaine phase autorisée (P8 au plus tôt, jamais P10)

---

**Statut :** Plan corrigé et prêt pour exécution. Aucune modification de fichier n'a été effectuée à ce stade (mode Plan).