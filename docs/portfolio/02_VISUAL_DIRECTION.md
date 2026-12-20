# 02_VISUAL_DIRECTION.md — Références, palette, typographie, composition, mouvement

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Palette (tokens centralisés)

| Token | Rôle | Valeur |
|---|---|---|
| `--bg-primary` | Fond principal (visionnage) | #0B0B0C |
| `--bg-secondary` | Surface secondaire | #171719 |
| `--text-primary` | Texte principal | #E9E5DC |
| `--text-secondary` | Texte secondaire, gris neutre | #929097 |
| `--accent` | Accent ponctuel (à confirmer après tests visuels) | non imposé |
| `--border` | Séparateurs | #303034 |

L'accent est utilisé avec parcimonie. Aucune couleur d'accent n'est imposée qui entrerait en conflit avec l'identité des vidéos ou leurs miniatures.

## 2. Typographie

| Usage | Police | Rôle |
|---|---|---|
| Titres, textes importants | Expressive (à choisir, ex. Space Grotesk ou équivalent) | Hiérarchie monumentale, asymétrie |
| Index, dates, métadonnées, annotations | Monospace (ex. IBM Plex Mono ou équivalent) | Informations techniques discrètes |

Hiérarchie typographique stricte. Les titres occupent une place importante sans dominer les vidéos.

## 3. Composition

- Grandes zones de respiration
- Grille éditoriale, marges généreuses
- Titres asymétriques
- Informations techniques discrètes
- Grandes images (miniatures, posters) sélectionnées avec soin
- Aucune galerie uniquement constituée de petites cartes uniformes
- Interface discrète autour des vidéos

## 4. Mouvement

- Animations qui guident le regard ou clarifient une transition
- Aucune animation permanente sans utilité
- Pas de curseur custom qui réduit la clarté
- Pas d'effets 3D qui empêchent de voir ou lancer les vidéos : la scène 3D doit rester secondaire à la lecture vidéo
- Respect de `prefers-reduced-motion`
- Nettoyage des timelines, triggers et listeners au démontage
- Aucune animation ne bloque l'accès ou la lecture d'une vidéo

## 5. Direction de départ (sauf cohérence existante)

- Fond sombre graphite / noir profond adapté au visionnage
- Texte principal blanc cassé
- Texte secondaire gris neutre
- Typographie expressive pour les titres
- Typographie monospace pour index, dates, métadonnées
- Grandes images, compositions asymétriques, marges maîtrisées

Les valeurs précises sont centralisées dans des tokens CSS (voir P3).
