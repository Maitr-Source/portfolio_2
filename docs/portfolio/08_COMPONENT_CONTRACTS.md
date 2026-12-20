# 08_COMPONENT_CONTRACTS.md — Responsabilités, props, événements, états, interfaces

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. DataModel (data.js)

Responsabilité : détenir les données vidéo et CONFIG, exposées en lecture seule.

Interface :
- `CONFIG` : { name, role, email, timezone, availability, location, cv, socials[], showreel }
- `PROJECTS` : tableau d'objets vidéo (cf. 05_CONTENT_MODEL.md)
- Export : `getVideoById(id)`, `getAllVideos()`, `getFeatured()`, `getConfig()`

Aucune logique de présentation dans ce module.

## 2. Gallery (galerie principale)

Responsabilité : afficher les miniatures, permettre la sélection d'une vidéo, naviguer précédent/suivant.

Props/entrées : liste des vidéos, vidéo sélectionnée, fonction de sélection.

États :
- vide (aucune vidéo)
- chargement
- erreur
- sélection active

Événements :
- `videoSelect(id)` : ouvre le lecteur/détail de la vidéo
- `videoPrev()` / `videoNext()` : navigation

Contraintes : accessible au clavier et tactile ; aucune fonction essentielle liée au hover uniquement.

## 3. VideoCard (miniature)

Responsabilité : afficher une miniature avec titre, catégorie, année, ratio.

Props : objet vidéo.

États : normal, survol (desktop), sélectionné, erreur (miniature manquante → fallback SVG).

## 4. VideoPlayer (lecteur)

Responsabilité : embarquer et contrôler la lecture d'une source vidéo.

Props : source (URL), sourceType (youtube, etc.), options de ratio.

États :
- chargement
- lecture
- pause
- erreur
- indisponible

Contrôles : lecture/pause, volume/mute, progression, plein écran (quand disponible), durée/position.

Règles : pas de son automatique ; chargement de l'iframe uniquement à l'ouverture ; contrôles natifs non masqués sans solution équivalente.

## 5. VideoDetail (vue de détail)

Responsabilité : afficher titre, poster, lecteur, description, date, catégorie, rôle, crédits, liens, vidéos associées.

Props : objet vidéo.

## 6. Nav (navigation permanente)

Responsabilité : liens vers Home, Galerie, About, Contact ; indication de la section active.

Props : section active, fonction de changement de section.

## 7. Header / Footer

Responsabilité : identité du créateur, liens sociaux, contact.

Props : CONFIG.

## 8. About

Responsabilité : présentation courte (biographie, approche, domaines).

Props : CONFIG + texte éditorial.

## 9. Contact

Responsabilité : email configurable, liens sociaux, message de disponibilité.

Props : CONFIG.

## 10. États globaux gérés par app.js

- Section courante (home, gallery, detail, player, about, contact)
- Vidéo sélectionnée (id)
- États de chargement / erreur média

Aucun état global inutile. Pas de dépendances circulaires entre modules.
