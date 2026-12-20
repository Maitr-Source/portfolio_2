# 10_ACCEPTANCE_TESTS.md — Scénarios et résultats attendus

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Scénarios fonctionnels minimaux

| # | Scénario | Résultat attendu |
|---|---|---|
| 1 | Le site démarre et l'accueil s'affiche | Page d'accueil visible, identité créateur, showreel en vedette, accès galerie |
| 2 | La galerie affiche les vidéos configurées | 6 projets + showreel affichés avec miniatures et métadonnées |
| 3 | Chaque miniature ouvre la bonne vidéo | Clic → lecteur affiche la vidéo correspondante (URL YouTube correcte) |
| 4 | Lecture, pause, reprise | Contrôles YouTube fonctionnent ; pause puis reprise reprennent au bon endroit |
| 5 | Volume et mute | Contrôle de volume et muet opérationnels |
| 6 | Progression et plein écran | Timeline déplaçable ; plein écran disponible selon le navigateur |
| 7 | Retour depuis un détail | Retour à un état cohérent de la galerie (pas de perte de navigation) |
| 8 | Aucun son sans action explicite | Pas de lecture automatique avec son au chargement |
| 9 | Vidéo indisponible | État d'erreur compréhensible affiché |
| 10 | Liens externes et contact | Liens utilisent les destinations configurées (CONFIG socials) |
| 11 | Interactions sans hover | Navigation et sélection accessibles au clavier et tactile |
| 12 | Navigation clavier et tactile | Site utilisable sans souris |
| 13 | prefers-reduced-motion | Animations réduites ou désactivées si préférence utilisateur |
| 14 | Vidéos non consultées non téléchargées | Pas de téléchargement de toutes les vidéos au chargement initial |
| 15 | Aucun contrôle décoratif | Tous les contrôles affichés sont opérationnels |

## 2. Contrôle visuel minimal

| Contexte | Vérification |
|---|---|
| Desktop large | Galerie, lecteur, About, Contact lisibles et fonctionnels |
| Tablette | Adaptation galerie, taille posters, tactile |
| Mobile étroit | Découverte rapide, miniatures lisibles, lecture explicite |
| Accueil | Identité visuelle, showreel, accès galerie |
| Galerie | Miniatures, sélection, précédent/suivant |
| Lecteur / détail | Lecture, contrôles, retour galerie |
| About | Présentation courte |
| Contact | Email, liens sociaux |
| Chargement / erreur | États affichés correctement |
| Mouvement réduit | prefers-reduced-motion respecté |
| Fallback sans 3D | Site utilisable sans scène 3D (aucune 3D dans cette version) |

## 3. Critère de sortie

Chaque scénario a été exécuté et le résultat est consigné. Aucun succès déclaré sans preuve observable.
