# 09_ROADMAP.md — Miroir opérationnel de roadmap.txt

**Projet :** Portfolio audiovisuel du créateur  
**Phase :** P0 à P10 + POC-3D  
**Statut global :** IN_PROGRESS (mission corrective en cours)  
**Note :** Ce fichier est le miroir opérationnel détaillé de `roadmap.txt` (à la racine). En cas de mise à jour de l'un, synchroniser l'autre.

## État des phases

| Phase | Intitulé | Statut | Dépendances | Livrables |
|---|---|---|---|---|
| P0 | Audit du dépôt | VERIFIED | aucune | docs/portfolio/00_AUDIT.md |
| P1 | Audit des vidéos et du contenu | VERIFIED | P0 VERIFIED | docs/portfolio/04_VIDEO_INVENTORY.md |
| P2 | Spécifications maîtresses et direction artistique | VERIFIED | P0, P1 VERIFIED | docs/portfolio/01,02,03,05,06,07,08,10,11,12 |
| P3 | Fondations du site | VERIFIED | P2 VERIFIED | Application qui démarre, tokens, modèle vidéo, navigation |
| POC-3D | Prototype 3D préalable | IN_PROGRESS | P3 VERIFIED | css/3d.css, js/3d-scene.js (à auditer et finaliser — tests POC-3D non encore exécutés) |
| P4 | Interface éditoriale et accueil | NOT_STARTED | POC-3D VERIFIED | Accueil fonctionnel, navigation, composition éditoriale |
| P5 | Galerie vidéo et navigation | NOT_STARTED | POC-3D VERIFIED, contrats P2 | Galerie navigable, sélection, composants miniature |
| P6 | Lecteur et détails des vidéos | NOT_STARTED | P1, P2, P3 VERIFIED | Lecteur fonctionnel, vue détail, gestion d'erreur |
| P7 | About, Contact et contenu final | NOT_STARTED | P3 VERIFIED | About, Contact, config contenu final |
| P8 | Motion design et expérience immersive | NOT_STARTED | P4, P5, P6, POC-3D VERIFIED | Transitions, apparitions, scène 3D avec panneaux vidéo, fallback, reduced motion |
| P9 | Responsive, accessibilité, performance | NOT_STARTED | P4-P8 intégrées | Correctifs responsive, a11y, optimisations média |
| P10 | Audit final et livraison | NOT_STARTED | P0-P9 VERIFIED | Rapport final, tests exécutés, limites déclarées |

## Preuves P0 à P3

- P0 : dépôt audité, 4 commits sur `main`, remote `origin https://github.com/Maitr-Source/portfolio_2.git` configuré, 26 fichiers stagés, 00_AUDIT.md produit avec état réel.
- P1 : inventaire des vidéos (1 showreel + 6 projets), sources YouTube distantes, 16 miniatures présentes sur disque (`assets/stills/`), 04_VIDEO_INVENTORY.md produit avec statuts identifié/disponible/vérifié.
- P2 : 12 documents de spécifications rédigés (01_MASTER_BRIEF à 12_AGENT_TASKS).
- P3 : application statique HTML/CSS/JS qui démarre (index.html, css/style.css, js/data.js, js/app.js), testée via serveur HTTP local (200 OK).
- M5 : ratios adaptatifs du lecteur appliqués (`ratioClass` + classes CSS `ratio-*`) dans `js/app.js`.
- M6 : `js/data.js` unifié sur le champ `duration` (suppression de `runtime`).

## Défauts connus à corriger (missions M1 à M9)

- `desktop.ini` présent et commité par erreur (fichier système Windows) → retiré du suivi (commit `3f2dc55`).
- Dossier `assets/stills/` absent : miniatures référencées inexistantes localement → 16 miniatures téléchargées (still-reel.jpg/01-06.jpg, still-reel.svg/01-08.svg).
- Lecteur YouTube non arrêté à la fermeture → `stopPlayer()` implémenté (js/app.js).
- Lecteur : hauteur fixe, ratios 9:16 / 1:1 non respectés → classes `ratio-16-9` / `ratio-9-16` / `ratio-1-1` appliquées dans `openPlayer()` (js/app.js), CSS prêt (css/style.css).
- Showreel : bug `duration` vs `runtime` (affiche `undefined`) → unifié sur `duration` (js/data.js), `getVideoDuration()` gère les deux.
- Galerie : grille uniforme, non conforme à la direction éditoriale → à corriger (M7).
- `09_ROADMAP.md` contenait deux tableaux de statuts contradictoires (corrigé dans cette version).
- Aucun résultat d'exécution de test consigné dans `10_ACCEPTANCE_TESTS.md` → à faire (M8).

## Séquence principale

P0 -> P1 -> P2 -> P3 -> POC-3D -> P4/P5/P6/P7 -> P8 -> P9 -> P10

## Règle de validation

Une phase passe à VERIFIED uniquement après contrôle de ses livrables et critères de sortie. Preuves requises : commande exécutée, test, inspection visuelle ou référence au diff.

## Prochaine étape

M7 : composition éditoriale de la galerie (remplacer la grille uniforme par une composition éditoriale) + intégration 3D. Puis M8 (tests réels navigateur/clavier/tactile/responsive dans 10_ACCEPTANCE_TESTS.md) et M9 (nettoyage dépôt, git status propre).
