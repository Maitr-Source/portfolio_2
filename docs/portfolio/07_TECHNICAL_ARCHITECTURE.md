# 07_TECHNICAL_ARCHITECTURE.md — Stack, modules, flux, dépendances

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Détection de stack

Le dépôt local est vierge de code (aucun package.json, aucun framework). Aucune stack n'est présumée.

## 2. Choix de stack

Stack retenue : **HTML5 / CSS3 / JavaScript vanilla**, zéro dépendance.

Justification :
- Proportionné à un portfolio vidéo avec des sources YouTube distantes (iframes)
- Aucune dépendance inutile à installer ni à maintenir
- Déploiement statique simple (GitHub Pages ou équivalent)
- Proche du repo de référence autorisé (qui utilise déjà cette stack)
- Respecte AGENTS.md : pas de Three.js, GSAP, Lenis ajoutés sans justification réelle

La 3D constitue une exigence de direction artistique pour la scène d'accueil. Une étude comparative CSS 3D / WebGL natif / Three.js doit être réalisée avant toute intégration. Three.js peut être retenu sous réserve de justification et d'autorisation explicite. WebGPU ne doit jamais être obligatoire.

## 3. Architecture des modules

| Module | Responsabilité |
|---|---|
| `data.js` | Modèle de données vidéo + CONFIG (séparé de la logique) |
| `app.js` | Moteur : navigation, galerie, lecteur, états |
| `style.css` | Tokens de design, typographie, composition, responsive |
| `index.html` | Structure sémantique : sections Home, Galerie, Détail, Lecteur, About, Contact |

Les données (vidéos, CONFIG) sont dans un fichier dédié, facilement modifiable sans toucher aux composants.

## 4. Flux de lecture

1. Visiteur sélectionne une vidéo dans la galerie
2. Ouverture de la vue détaillée / lecteur
3. Chargement de l'iframe YouTube uniquement à ce moment (pas avant)
4. Contrôles natifs YouTube (lecture, pause, volume, plein écran, progression)
5. Retour à la galerie depuis le lecteur
6. Gestion des états : chargement, erreur, indisponibilité

## 5. Dépendances

Aucune dépendance externe requise. Zéro package.json à ce stade. Le choix pourra être révisé en P3 si un besoin de build s'avère nécessaire.

## 6. Fallback

- Version HTML/CSS complète fonctionnelle sans JavaScript avancé
- Miniatures avec fallback SVG si JPG absent
- Site navigable sans WebGL (aucune scène 3D)

## 7. Performance

- Aucun téléchargement de vidéos au chargement initial
- Chargement des iframes YouTube à la demande (ouverture du lecteur)
- Chargement différé des miniatures si pertinent
