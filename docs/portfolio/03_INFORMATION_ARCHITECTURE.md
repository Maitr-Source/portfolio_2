# 03_INFORMATION_ARCHITECTURE.md — Pages, sections, parcours, navigation

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Parcours principal du visiteur

Arrivée → Découverte (galerie) → Sélection → Lecture → Retour à la galerie → Contact / About

## 2. Pages et sections

| Section | Rôle | Contenu principal |
|---|---|---|
| Home | Entrée, identité visuelle | Identité créateur, phrase d'intro, showreel en vedette, accès galerie |
| Work / Videos | Galerie principale (cœur du site) | Miniatures, titres, catégories, sélection, navigation précédent/suivant |
| Détail vidéo | Vue dédiée ou panneau | Lecteur, titre, description, date, catégorie, tags, crédits, rôle, liens, vidéos associées |
| Lecteur | Lecture vidéo | Lecture/pause, volume/mute, progression, plein écran, durée/position, sous-titres si disponibles |
| About | Présentation courte | Biographie, approche créative, domaines pratiqués (secondaire) |
| Contact | Coordonnées | Email configurable, liens sociaux, disponibilité si confirmée |

## 3. Navigation

- Navigation permanente (accès à Galerie, About, Contact)
- Index ou compteur dans la galerie
- Boutons précédent / suivant si pertinents
- Retour clair depuis le lecteur et le détail vers la galerie
- Aucun empilement arbitraire de cartes génériques

## 4. États

- Vide (aucune vidéo)
- Chargement
- Erreur (source indisponible, format incompatible)
- Sans contenu (placeholders provisoires identifiés)

## 5. Responsive

- Desktop : composition immersive, pointeur, aperçus éventuels
- Tablette : équilibre posters / taille / tactile
- Mobile : découverte rapide, miniatures lisibles, lecture explicite ; pas de réduction simple du desktop

Aucune fonctionnalité essentielle ne dépend du hover ou du drag uniquement.
