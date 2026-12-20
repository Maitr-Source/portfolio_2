# 04_VIDEO_INVENTORY.md — Inventaire des vidéos et du contenu

**Projet :** Portfolio audiovisuel du créateur  
**Dépôt :** `C:\Users\skull\Documents\portfolio`  
**Date :** 2026-12-20  
**Statut :** P1 — Audit des vidéos et du contenu  
**Référence :** roadmap.txt v2.0, section "PHASE 1 — AUDIT DES VIDÉOS ET DU CONTENU" ; AGENTS.md section 4

## 1. Source des médias

Les vidéos et miniatures proviennent du repo GitHub de référence autorisé par l'utilisateur :

- `https://github.com/Maitr-Source/portfolio`
- Données structurées : `js/data.js` (CONFIG + PROJECTS)
- Miniatures : `assets/stills/` (fichiers `.jpg` et `.svg`)
- CV : `assets/cv.pdf`

L'utilisateur a confirmé que ces vidéos sont les siennes. Les métadonnées (noms, durées, rôles, résolutions) sont reprises telles quelles depuis `data.js` — aucune valeur n'est inventée.

**Note :** le nom affiché dans le fichier source est "Mara Voss" (Video Editor / Post-Production, Lisbon, PT). L'utilisateur a revendiqué la paternité des vidéos. Ce nom reste tel quel dans l'inventaire en attendant une confirmation ou une mise à jour du contenu éditorial (phase P7).

## 2. Contenu éditorial déclaré (CONFIG)

| Champ | Valeur |
|---|---|
| name | Mara Voss |
| role | Video Editor / Post-Production |
| email | hello@maravoss.studio |
| timezone | UTC+01:00 — Lisbon |
| availability | Available — Q4 2026 |
| location | Lisbon, PT |
| cv | assets/cv.pdf |
| socials | Vimeo (https://vimeo.com), LinkedIn (https://linkedin.com), YouTube (https://youtube.com) |

**Observation :** les URLs sociales sont des URLs de base de plateforme, sans handle de profil spécifique. À compléter ou confirmer en P7.

## 3. Inventaire des vidéos

### 3.1 Showreel (unité héros / Featured)

| Champ | Valeur |
|---|---|
| id | `showreel` |
| title | Cards Combat |
| category | Showreel |
| role | Edit / Motion |
| year | 2026 |
| duration | 01:33 |
| resolution | 1920 × 1080 (16:9) |
| fps | 30 FPS |
| codec | H.264 |
| audio | AAC / 44.1 kHz |
| sourceType | youtube |
| source | `https://youtu.be/-JloIxDOgcs` |
| thumbnail | `assets/stills/still-reel.jpg` |
| featured | true |
| sortOrder | 0 |
| status | verified |

### 3.2 Projets

| id | title | category | role | year | runtime | resolution | ratio | fps | codec | source |
|---|---|---|---|---|---|---|---|---|---|---|
| cards-combat | Cards Combat | Trailer | Edit / Motion | 2026 | 01:33 | 1920 × 1080 | 16:9 | 30 FPS | H.264 | https://youtu.be/-JloIxDOgcs |
| trailer-fusee | Trailer Fusée | Trailer | Edit | 2026 | 00:16 | 1080 × 1920 | 9:16 (vertical) | 24 FPS | H.264 | https://youtu.be/FDJASIY7YLM |
| trailer-enigme | Trailer Enigme | Trailer | Edit | 2026 | 01:12 | 1920 × 1080 | 16:9 | 15 FPS | H.264 | https://youtu.be/DEhB8QWW_EE |
| logo-animation | Logo Animation | Logo Animation | Motion / Edit | 2026 | 00:09 | 2000 × 2000 | 1:1 (carré) | 30 FPS | VP9 | https://youtube.com/shorts/RAYlTjG0lxw |
| motion-design-website | Motion Design AD for Website | Motion Design | Motion | 2026 | 00:30 | 1080 × 1920 | 9:16 (vertical) | 24 FPS | H.264 | https://youtube.com/shorts/B4cfkeyUREE |
| silversurfer | SilverSurfer over the Earth | Experimental | Edit / VFX | 2026 | 00:21 | 1080 × 1920 | 9:16 (vertical) | 24 FPS | H.264 | https://youtube.com/shorts/Q3jrU2bt37k |

Détail par projet :

**cards-combat** — `cards-combat`
- client: Independent
- thumbnail: `assets/stills/still-01.jpg`
- letterbox: non (16:9 natif)
- hook / pacing / software: vides

**trailer-fusee** — `trailer-fusee`
- client: Independent
- thumbnail: `assets/stills/still-02.jpg`
- letterbox: true (format vertical 9:16)
- hook / pacing / software: vides

**trailer-enigme** — `trailer-enigme`
- client: Independent
- thumbnail: `assets/stills/still-03.jpg`
- letterbox: non (16:9 natif)
- hook / pacing / software: vides

**logo-animation** — `logo-animation`
- client: Independent
- thumbnail: `assets/stills/still-04.jpg`
- letterbox: true (format carré 1:1)
- hook / pacing / software: vides

**motion-design-website** — `motion-design-website`
- client: Independent
- thumbnail: `assets/stills/still-05.jpg`
- letterbox: true (format vertical 9:16)
- hook / pacing / software: vides

**silversurfer** — `silversurfer`
- client: Independent
- thumbnail: `assets/stills/still-06.jpg`
- letterbox: true (format vertical 9:16)
- hook / pacing / software: vides

Toutes les sources sont des liens YouTube (watch, youtu.be ou shorts). Aucun fichier vidéo local n'est présent. Aucune vidéo n'est chargée à l'avance (preload à la demande).

## 4. Inventaire des miniatures (posters)

| Fichier | Taille | Format | Utilisé par |
|---|---|---|---|
| assets/stills/still-reel.jpg | 140 810 o | JPG | showreel |
| assets/stills/still-01.jpg | 140 810 o | JPG | cards-combat |
| assets/stills/still-02.jpg | 25 224 o | JPG | trailer-fusee |
| assets/stills/still-03.jpg | 50 987 o | JPG | trailer-enigme |
| assets/stills/still-04.jpg | 17 252 o | JPG | logo-animation |
| assets/stills/still-05.jpg | 19 325 o | JPG | motion-design-website |
| assets/stills/still-06.jpg | 17 916 o | JPG | silversurfer |
| assets/stills/still-07.svg | 2 592 o | SVG | non référencé dans data.js |
| assets/stills/still-08.svg | 2 250 o | SVG | non référencé dans data.js |
| assets/stills/still-01.svg … still-06.svg, still-reel.svg | 2 232–5 899 o | SVG | fallback automatique par projet |

**Note :** `still-reel.jpg` et `still-01.jpg` partagent le même SHA (`2fdc3ade…`) : ce sont le même fichier image.

Les fichiers `.svg` servent de fallback automatique si le `.jpg` est absent (comportement défini dans `data.js` / app.js du repo de référence).

## 5. Absence de médias locaux

- Aucun fichier vidéo (`.mp4`, `.mov`, `.webm`, etc.) n'est présent dans le dépôt local.
- Toutes les sources vidéo sont des URLs YouTube distantes.
- Les miniatures sont référencées par chemin relatif (`assets/stills/*.jpg`) mais ne sont pas encore téléchargées dans le dépôt local `C:\Users\skull\Documents\portfolio`.

## 6. Droits et crédits

- L'utilisateur a autorisé l'utilisation de ces vidéos (déclarées comme les siennes).
- Le fichier source affiche le nom "Mara Voss" — ce nom est conservé tel quel dans l'inventaire et doit être confirmé ou remplacé par l'utilisateur en phase P7 (About / Contact).
- Aucun crédit tiers, collaborateur ou rôle supplémentaire n'est déclaré dans `data.js` (champs `hook`, `pacing`, `software` vides pour tous les projets).
- Les crédits intégrés aux vidéos YouTube elles-mêmes n'ont pas été inspectés (pas de téléchargement des médias distants).

## 7. Informations manquantes / à confirmer

| Élément | Statut | Action |
|---|---|---|
| Nom du créateur | À confirmer | "Mara Voss" dans la source ; utilisateur a revendiqué les vidéos |
| URLs sociales précises | Manquantes | URLs de base uniquement (pas de handle) |
| Contenu du CV | Non inspecté | `assets/cv.pdf` de 1 285 o (possiblement un placeholder) |
| Crédits / collaborateurs | Absents | Aucun dans data.js |
| Description des projets | Absentes | Aucun champ description dans data.js |
| Vérification de lecture des sources YouTube | Non faite | Liens non testés à ce stade |

## 8. Décision pour la suite

P1 est clos. L'inventaire est établi : 6 projets + 1 showreel, 3 catégories (Trailer, Logo Animation, Motion Design, Experimental + Showreel), toutes les sources sont des liens YouTube distants, les miniatures JPG/SVG sont identifiées.

**Prochaine étape autorisée :** P2 — Spécifications maîtresses et direction artistique (définir le parcours, la stack, les tokens de design, le modèle de contenu, les contrats de composants).

Aucune conversion, compression ou téléchargement des médias originaux n'a été réalisé à ce stade.
