# 00_AUDIT.md — Audit du dépôt

**Projet :** Portfolio audiovisuel du créateur  
**Dépôt :** `C:\Users\skull\Documents\portfolio`  
**Date :** 2026-12-20  
**Statut :** P0 — Phase d'audit initiale (réconciliation après correction)  
**Référence :** roadmap.txt v2.0, section "PHASE 0 — AUDIT DU DÉPÔT"

## 1. État général du dépôt

Le dossier racine contient les fichiers et dossiers suivants :

| Élément | Rôle |
|---|---|
| `AGENTS.md` | Contrat directeur du produit (vision, périmètre, roadmap, règles) |
| `roadmap.txt` | Plan de pilotage v2.0 (phases P0 à P10, dépendances, critères) |
| `index.html` | Point d'entrée du site (Home, Galerie, Détail, Lecteur, About, Contact) |
| `css/style.css` | Tokens de design, typographie, composition, responsive |
| `css/3d.css` | Scène 3D POC-3D (perspective, panneaux, fallback 2D) |
| `js/data.js` | Modèle de données vidéo et CONFIG (identité Mara Voss) |
| `js/app.js` | Moteur : navigation, galerie, lecteur YouTube, états |
| `js/3d-scene.js` | Logique POC-3D (positionnement panneaux, caméra, interactions, fallback) |
| `desktop.ini` | Fichier système Windows (stagé par erreur, à retirer du suivi Git) |
| `assets/stills/` | 16 miniatures (8 JPG + 8 SVG) stagées dans l'index Git |
| `docs/portfolio/` | Documentation maîtresse (00 à 12) |

**Stack détectée :** HTML5 / CSS3 / JavaScript vanilla, zéro dépendance, aucun `package.json`.  
**Dépôt Git :** initialisé localement, branche `main`, 4 commits, remote configuré.  
**État des fichiers :** 26 fichiers stagés, 0 fichier non stagé, aucun changement depuis le dernier commit `3f2dc55`.

### Commits historiques

| Commit | Message |
|---|---|
| `3f2dc55` | M1: retire desktop.ini du suivi Git et réconcile la documentation |
| `99718ff` | P10: audit final et limites documentées |
| `250bf28` | P4-P10: site fonctionnel, galerie, lecteur, About, Contact, transitions, responsive, a11y |
| `eebc7ce` | Initial commit: portfolio audiovisuel — audit P0-P3, specs P2, fondations P3 |

## 2. Stack et technologies

Stack en place : HTML5 / CSS3 / JavaScript vanilla, zéro dépendance.  
Aucun framework, aucun build tool, aucun gestionnaire de paquets.

## 3. Médias et contenus

**Aucune vidéo locale n'est présente.** Toutes les sources vidéo sont des liens YouTube distants (7 sources : 1 showreel + 6 projets).

**16 miniatures sont présentes dans l'index Git** (dossier `assets/stills/`, 8 fichiers `.jpg` et 8 fichiers `.svg`). Elles sont référencées dans `js/data.js` et stagées avec le reste du dépôt.

Les chemins référencés dans `js/data.js` pointent vers des fichiers présents dans l'index Git :
- `assets/stills/still-reel.jpg` (showreel Cards Combat)
- `assets/stills/still-01.jpg` (cards-combat)
- `assets/stills/still-02.jpg` (trailer-fusee)
- `assets/stills/still-03.jpg` (trailer-enigme)
- `assets/stills/still-04.jpg` (logo-animation)
- `assets/stills/still-05.jpg` (motion-design-website)
- `assets/stills/still-06.jpg` (silversurfer)
- `assets/stills/still-01.svg` à `still-08.svg` (fallbacks automatiques)

L'identité éditoriale affichée est "Mara Voss" (Video Editor / Post-Production, Lisbon, PT), confirmée par l'utilisateur comme ses propres vidéos.

## 4. Commandes disponibles

Aucun gestionnaire de paquets, aucun script de démarrage, de test, de lint ou de build n'est détecté. Le site se lance via un serveur HTTP statique (ex: `python -m http.server 8000`).

## 5. Référence externe

Repo GitHub de référence autorisé : `https://github.com/Maitr-Source/portfolio`  
Contient les vidéos YouTube et les miniatures `assets/stills/` utilisées dans ce portfolio avec l'autorisation de l'utilisateur.

Remote configuré : `origin https://github.com/Maitr-Source/portfolio_2.git` (fetch + push).

## 6. Contraintes et risques

| Élément | Constat | Conséquence |
|---|---|---|
| Stack | HTML/CSS/JS vanilla | Pas de build step ; déploiement statique direct |
| Médias locaux | 16 miniatures stagées, aucune vidéo locale | Miniatures présentes, vidéos sur YouTube distant |
| Git | 4 commits sur `main`, remote `origin` configuré | Pas de push/déploiement distant sans autorisation explicite |
| Identité | "Mara Voss" confirmée | Identité publiée validée par l'utilisateur |
| `desktop.ini` | Présent et stagé (fichier système Windows) | À retirer du suivi Git (ajout `.gitignore` + `git rm --cached`) |
| Documentation | Statuts contradictoires entre `roadmap.txt` et `09_ROADMAP.md` | À réconciliérer (états réels, pas déclarations prématurées) |
| 3D | Décision d'exclusion annulée par l'utilisateur | POC-3D requis avant intégration immersive (phase P8) |

## 7. Décision pour la suite

La phase P0 est close. Le dépôt est compris. Aucune modification destructive n'a été effectuée.

**Prochaine étape autorisée :** T-1 (réconciliation du dépôt — en cours), puis T-3 (vérification des médias), T-2 (décision 3D), T-3D (audit et finalisation du POC-3D), T-4 (lecteur vidéo), T-5 (synchronisation documentaire), T-6 (tests d'acceptation), T-7 (audit QA indépendant).

Aucun commit et aucun push ne sont effectués dans le cadre de cette mission.