# 12_AGENT_TASKS.md — Missions déléguées, responsables, fichiers et résultats

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Répartition des rôles

| Rôle | Responsabilité |
|---|---|
| Agent UI / Art Direction | Composition, typographie, layout, navigation, responsive, identité visuelle |
| Agent Video / Media | Intégration sources YouTube, lecteur, posters, chargement à la demande, états lecture/erreur |
| Agent Gallery / Content | Modèle de données vidéo, ordre éditorial, aperçus, vues de détail |
| Agent Motion / Immersion | Transitions, interactions, animations (3D exigence de direction artistique avec fallback HTML/CSS) |
| Agent QA / Accessibility | Scénarios de test, clavier, tactile, responsive, régressions, audits |

## 2. Missions initiales (après P2)

| ID | Phase | Agent | Objectif | Fichiers autorisés | Fichiers interdits | Critères d'acceptation |
|---|---|---|---|---|---|---|
| T-01 | P3 | UI | Créer structure, tokens CSS, polices, palette | index.html, style.css, data.js | 00_AUDIT.md, 04_VIDEO_INVENTORY.md, autres docs | Site démarre, structure navigable, pas de contenu personnel inventé |
| T-02 | P3 | Video | Intégrer modèle de données vidéo + CONFIG | data.js | Autres docs | Données typées, 7 vidéos, CONFIG Mara Voss |
| T-03 | P4 | UI | Accueil, navigation, header, footer | index.html, style.css | data.js (logique) | Accueil fonctionnel, accès galerie clair |
| T-04 | P5 | Gallery | Galerie, sélection, précédent/suivant, états | index.html, style.css, app.js | data.js (structure) | Chaque vidéo accessible, pas de source inexistante |
| T-05 | P6 | Video | Lecteur YouTube, contrôles, chargement à la demande, erreurs | app.js, style.css | data.js | Lecture/pause/volume/plein écran, pas de son auto, états gérés |
| T-06 | P7 | Contenu | About, Contact, config éditoriale | index.html, style.css, data.js (CONFIG uniquement) | Vidéos originales | Aucune info inventée, liens fonctionnels |
| T-07 | P8 | Motion | Transitions, apparitions, scène 3D avec panneaux vidéo, fallback HTML/CSS | style.css, app.js, css/3d.css, js/3d-scene.js | — | Scène 3D fonctionnelle avec fallback, reduced motion respecté, lecteur indépendant de la 3D |
| T-08 | P9 | QA | Tests responsive, accessibilité, performance | Fichiers de test | Sources vidéo | Desktop/tablette/mobile vérifiés, clavier, focus, contraste |
| T-09 | P10 | QA | Audit final, build, tests, rapport | Rapport final | — | Build réussit, tests exécutés, limites déclarées |

## 3. Règles de concurrence

- Un seul agent possède l'autorité de modification sur un même fichier à un instant donné.
- Les tâches parallèles ont des zones de fichiers distinctes.
- Aucun agent ne modifie les interfaces publiques d'un autre module sans coordination.
- L'agent principal est responsable de l'intégration et de la cohérence globale.

## 4. Format de compte rendu (agent secondaire)

- Résumé des changements
- Liste des fichiers modifiés
- Choix techniques réalisés
- Commandes et tests exécutés
- Résultats exacts
- Problèmes connus
- Dépendances ou interventions nécessaires

## 5. Statuts des missions

NOT_STARTED / IN_PROGRESS / BLOCKED / VERIFIED.

Aucune phase n'est VERIFIED sans contrôle de ses livrables et critères de sortie.
