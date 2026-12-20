# 10_ACCEPTANCE_TESTS.md — Scénarios et résultats attendus

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses  
**Règle :** Aucun succès déclaré sans preuve observable. Les tests non exécutés sont marqués NOT_EXECUTED.

## 1. Scénarios fonctionnels minimaux

| # | Scénario | Procédure d'exécution | Résultat attendu | Résultat obtenu | Statut | Preuve |
|---|---|---|---|---|---|---|
| 1 | Le site démarre et l'accueil s'affiche | Ouvrir `index.html` via serveur HTTP local, vérifier l'affichage de l'accueil, l'identité Mara Voss, le showreel en vedette et le lien vers la galerie | Page d'accueil visible, identité créateur, showreel en vedette, accès galerie | Non exécuté | NOT_EXECUTED | — |
| 2 | La galerie affiche les vidéos configurées | Cliquer sur "Galerie" dans la navigation, vérifier l'affichage des 6 projets + showreel avec miniatures et métadonnées | 6 projets + showreel affichés avec miniatures et métadonnées | Non exécuté | NOT_EXECUTED | — |
| 3 | Chaque miniature ouvre la bonne vidéo | Cliquer sur chaque miniature, vérifier que l'URL YouTube correspond à la vidéo sélectionnée | Lecteur affiche la vidéo correspondante (URL YouTube correcte) | Non exécuté | NOT_EXECUTED | — |
| 4 | Lecture, pause, reprise | Ouvrir un lecteur, cliquer sur pause puis reprise, vérifier la reprise à la bonne position | Contrôles YouTube fonctionnent ; pause puis reprise reprennent au bon endroit | Non exécuté | NOT_EXECUTED | — |
| 5 | Volume et mute | Ouvrir un lecteur, tester le contrôle de volume et le bouton muet | Contrôle de volume et muet opérationnels | Non exécuté | NOT_EXECUTED | — |
| 6 | Progression et plein écran | Ouvrir un lecteur, déplacer la timeline, activer le plein écran | Timeline déplaçable ; plein écran disponible selon le navigateur | Non exécuté | NOT_EXECUTED | — |
| 7 | Retour depuis un détail | Depuis un détail ou un lecteur, cliquer sur "Retour à la galerie", vérifier le retour à un état cohérent | Retour à un état cohérent de la galerie (pas de perte de navigation) | Non exécuté | NOT_EXECUTED | — |
| 8 | Aucun son sans action explicite | Charger la page, vérifier qu'aucun son ne se lance automatiquement | Pas de lecture automatique avec son au chargement | Non exécuté | NOT_EXECUTED | — |
| 9 | Vidéo indisponible | Ouvrir un lecteur avec une source YouTube invalide, vérifier l'affichage de l'état d'erreur | État d'erreur compréhensible affiché | Non exécuté | NOT_EXECUTED | — |
| 10 | Liens externes et contact | Ouvrir la section Contact, cliquer sur chaque lien social, vérifier la destination | Liens utilisent les destinations configurées (CONFIG socials) | Non exécuté | NOT_EXECUTED | — |
| 11 | Interactions sans hover | Naviguer au clavier uniquement (Tab, Enter, Space), vérifier que toutes les interactions fonctionnent | Navigation et sélection accessibles au clavier et tactile | Non exécuté | NOT_EXECUTED | — |
| 12 | Navigation clavier et tactile | Utiliser le site sans souris, vérifier la navigation clavier et tactile | Site utilisable sans souris | Non exécuté | NOT_EXECUTED | — |
| 13 | prefers-reduced-motion | Activer `prefers-reduced-motion: reduce` dans le navigateur, vérifier l'absence d'animations forçées | Animations réduites ou désactivées si préférence utilisateur | Non exécuté | NOT_EXECUTED | — |
| 14 | Vidéos non consultées non téléchargées | Charger la page, vérifier qu'aucune vidéo YouTube n'est chargée avant l'ouverture d'un lecteur | Pas de téléchargement de toutes les vidéos au chargement initial | Non exécuté | NOT_EXECUTED | — |
| 15 | Aucun contrôle décoratif | Vérifier que chaque bouton affiché est lié à un handler fonctionnel | Tous les contrôles affichés sont opérationnels | Non exécuté | NOT_EXECUTED | — |

## 2. Contrôle visuel minimal

| Contexte | Vérification | Procédure d'exécution | Résultat attendu | Résultat obtenu | Statut | Preuve |
|---|---|---|---|---|---|---|
| Desktop large | Galerie, lecteur, About, Contact lisibles et fonctionnels | Tester sur écran ≥ 1024px | Lisibles et fonctionnels | Non exécuté | NOT_EXECUTED | — |
| Tablette | Adaptation galerie, taille posters, tactile | Tester sur écran 768px-1024px | Adaptation correcte | Non exécuté | NOT_EXECUTED | — |
| Mobile étroit | Découverte rapide, miniatures lisibles, lecture explicite | Tester sur écran ≤ 768px | Miniatures lisibles, lecture au clic | Non exécuté | NOT_EXECUTED | — |
| Accueil | Identité visuelle, showreel, accès galerie | Charger l'accueil, vérifier les éléments visuels | Identité visuelle claire, showreel en vedette, accès galerie | Non exécuté | NOT_EXECUTED | — |
| Galerie | Miniatures en ruban horizontal, sélection, détail | Ouvrir la galerie, vérifier le ruban horizontal et la sélection | Miniatures en ruban, sélection fonctionnelle | Non exécuté | NOT_EXECUTED | — |
| Lecteur / détail | Lecture, contrôles, retour galerie | Ouvrir un lecteur depuis un détail, tester les contrôles et le retour | Lecture, contrôles, retour galerie fonctionnels | Non exécuté | NOT_EXECUTED | — |
| About | Présentation courte (Mara Voss) | Ouvrir la section About | Présentation courte affichée | Non exécuté | NOT_EXECUTED | — |
| Contact | Email, liens sociaux configurés | Ouvrir la section Contact, vérifier les liens | Email et liens sociaux configurés | Non exécuté | NOT_EXECUTED | — |
| Chargement / erreur | États affichés correctement | Tester une source invalide, vérifier l'état d'erreur | États d'erreur et de chargement affichés | Non exécuté | NOT_EXECUTED | — |
| Mouvement réduit | `prefers-reduced-motion` respecté | Activer la préférence de réduction du mouvement | Aucune animation forcée | Non exécuté | NOT_EXECUTED | — |
| Fallback sans 3D | Site utilisable sans scène 3D | Tester sans support 3D | Site utilisable avec fallback 2D | Non exécuté | NOT_EXECUTED | — |

## 3. Vérifications techniques complémentaires

| Vérification | Procédure d'exécution | Résultat attendu | Résultat obtenu | Statut | Preuve |
|---|---|---|---|---|---|
| Syntaxe JS (`app.js`, `data.js`, `3d-scene.js`) | Exécuter `node --check` sur chaque fichier | Aucune erreur de syntaxe | Valide | PASS | `node --check` OK |
| Tous les assets servis (HTML, CSS, JS) | Démarrer un serveur HTTP local, requêter chaque asset | Code HTTP 200 pour chaque asset | 200 OK | PASS | `Invoke-WebRequest` sur localhost:8000 |
| Champs `duration` unifiés (suppression de `runtime`) | Vérifier `js/data.js` ne contient plus `runtime` | Aucun champ `runtime` | PASS | PASS | `js/data.js` sans `runtime` |
| Classes ratio appliquées au lecteur | Ouvrir un lecteur pour chaque résolution, vérifier la classe ratio | Classe `ratio-*` correcte appliquée | Non exécuté | NOT_EXECUTED | — |
| `stopPlayer()` appelé à la fermeture du player | Ouvrir un lecteur puis le fermer, vérifier qu'un seul iframe existe à la fois | Un seul player iframe dans le DOM | Non exécuté | NOT_EXECUTED | — |

## 4. Scénarios de test POC-3D (phase POC-3D — IN_PROGRESS)

| # | Scénario | Procédure d'exécution | Résultat attendu | Résultat obtenu | Statut | Preuve |
|---|---|---|---|---|---|---|
| P3D-1 | Initialisation de la scène 3D | Ouvrir la section Home sur desktop, vérifier que `.scene-3d__stage` est présent et que `window.Scene3D.init()` a été appelé | Scène 3D initialisée, panneaux positionnés sur ruban incurvé | Non exécuté | NOT_STARTED | — |
| P3D-2 | Perspective et caméra | Vérifier `perspective: 1200px` sur `.scene-3d` et `transform-style: preserve-3d` sur `.scene-3d__stage` | Perspective et caméra configurées | Non exécuté | NOT_STARTED | — |
| P3D-3 | Panneaux vidéo | Vérifier que chaque vidéo a un panneau avec poster, titre, catégorie, année | Panneaux rendus avec contenu correct | Non exécuté | NOT_STARTED | — |
| P3D-4 | Interaction caméra (drag) | Glisser la souris sur la scène 3D, vérifier que la caméra pivote | Caméra réagit au drag, `requestAnimationFrame` actif | Non exécuté | NOT_STARTED | — |
| P3D-5 | Interaction caméra (wheel) | Utiliser la roulette sur la scène 3D, vérifier que la perspective change | Perspective zoomée/dézoomée | Non exécuté | NOT_STARTED | — |
| P3D-6 | Clic sur panneau | Cliquer sur un panneau vidéo, vérifier que `openDetail()` est appelé | Détail vidéo ouvert pour le panneau sélectionné | Non exécuté | NOT_STARTED | — |
| P3D-7 | Fallback 2D (3D non supporté) | Désactiver le support CSS 3D ou utiliser un ancien navigateur, vérifier l'affichage du fallback | `.scene-3d__fallback` affiché, scène 3D cachée | Non exécuté | NOT_STARTED | — |
| P3D-8 | Fallback 2D (reduced motion) | Activer `prefers-reduced-motion: reduce`, vérifier que les transitions sont désactivées | Transitions désactivées, caméra figée, pas d'animation forcée | Non exécuté | NOT_STARTED | — |
| P3D-9 | Fallback 2D (mobile) | Tester sur viewport ≤ 768px, vérifier que la 3D est désactivée | Affichage en grille simple, pas de perspective | Non exécuté | NOT_STARTED | — |
| P3D-10 | Nettoyage des ressources | Vérifier que `requestAnimationFrame` est annulé et que les event listeners sont retirés au démontage | Pas de fuite de ressources, pas de listeners orphelins | Non exécuté | NOT_STARTED | — |
| P3D-11 | Performances | Surveiller la mémoire et le CPU pendant l'interaction avec la scène 3D | Pas de fuite mémoire, FPS acceptable | Non exécuté | NOT_STARTED | — |
| P3D-12 | Lecteur indépendant de la 3D | Ouvrir un lecteur vidéo avec et sans scène 3D active, vérifier que la lecture fonctionne dans les deux cas | Lecture vidéo fonctionnelle indépendamment de la scène 3D | Non exécuté | NOT_STARTED | — |

## 5. Critère de sortie

Chaque scénario a été exécuté et le résultat est consigné. Aucun succès déclaré sans preuve observable.

Les phases P0 à P3 sont VERIFIED (preuves dans `00_AUDIT.md`, `04_VIDEO_INVENTORY.md`, `07_TECHNICAL_ARCHITECTURE.md`). POC-3D est IN_PROGRESS (tests non exécutés). Les phases P4 à P10 sont NOT_STARTED.