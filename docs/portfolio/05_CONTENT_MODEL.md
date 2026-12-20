# 05_CONTENT_MODEL.md — Schéma de données vidéo, métadonnées, statuts

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Objet vidéo (champs minimum)

| Champ | Type | Obligatoire | Description |
|---|---|---|---|
| id | string | oui | Identifiant stable (slug) |
| slug | string | oui | Identifiant lisible pour l'URL |
| title | string | oui | Titre affiché |
| description | string | non | Description éditoriale |
| category | string | non | Catégorie (Trailer, Logo Animation, Motion Design, Experimental, Showreel) |
| tags | string[] | non | Liste de tags |
| date | string | non | Date ou période, si connue |
| thumbnail | string | oui | Chemin ou URL de la miniature / poster |
| source | string | oui | Fichier local, hébergeur ou URL |
| sourceType | string | oui | youtube, vimeo, mp4, iframe, etc. |
| aspectRatio | string | non | 16:9, 9:16, 1:1, etc. |
| duration | string | non | Durée si connue |
| featured | boolean | non | Vidéo mise en avant (showreel) |
| sortOrder | number | non | Ordre éditorial configurable |
| credits | object | non | Crédits, collaborateurs, liens (uniquement si fournis) |
| creatorRole | string | non | Rôle exact du créateur, uniquement si confirmé |
| captions | string[] | non | Pistes de sous-titres |
| status | string | oui | draft, verified |

## 2. Objet CONFIG (informations personnelles)

| Champ | Type | Obligatoire | Description |
|---|---|---|---|
| name | string | oui | Identité du créateur |
| role | string | oui | Rôle / fonction |
| email | string | non | Adresse e-mail configurable |
| timezone | string | non | Fuseau horaire |
| availability | string | non | Disponibilité si confirmée |
| location | string | non | Localisation |
| cv | string | non | Chemin du CV |
| socials | array | non | Liste {label, url} |

## 3. Statuts de validation

- `draft` : contenu en préparation, non publié
- `verified` : contenu vérifié, publiable

Toutes les informations non confirmées restent en brouillon et n'apparaissent pas comme des faits publiés.

## 4. Données de l'inventaire P1 (intégrées)

7 vidéos (1 showreel + 6 projets), sources YouTube distantes, miniatures `assets/stills/*.jpg` avec fallback `.svg`, CONFIG Mara Voss. Aucun fichier vidéo local.

Les données sont typées et séparées de la logique des composants ; modifiables sans toucher aux composants.
