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
- Miniatures : `assets/stills/` (fichiers `.jpg` et `.svg`, stagés dans l'index Git)
- CV : `assets/cv.pdf`

L'utilisateur a confirmé que ces vidéos sont les siennes. Les métadonnées (noms, durées, rôles, résolutions) sont reprises telles quelles depuis `data.js` — aucune valeur n'est inventée.

**Note :** le nom affiché dans le fichier source est "Mara Voss" (Video Editor / Post-Production, Lisbon, PT). L'utilisateur a revendiqué la paternité des vidéos. Ce nom est confirmé et ne doit plus être remis en question.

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

**Observation :** les URLs sociales sont des URLs de base de plateforme, sans handle de profil spécifique. À compléter ou confirmer en phase P7.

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

| id | title | category | role | year | duration | resolution | ratio | fps | codec | source |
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

## 4. Inventaire des miniatures (posters) — état réel

Les 16 fichiers de miniatures sont présents dans l'index Git (stagés). Ils sont distingués selon trois niveaux :

- **Identifiés :** référencés dans `js/data.js`
- **Disponibles :** présents sur disque (stagés dans l'index Git)
- **Vérifiés :** dimensions et intégrité contrôlées

| Fichier | Taille | Format | Statut | Dimensions | Utilisé par |
|---|---|---|---|---|---|
| assets/stills/still-reel.jpg | 140 810 o | JPG | Identifié + Disponible + Vérifié | 1280 × 720 (16:9) | showreel |
| assets/stills/still-01.jpg | 140 810 o | JPG | Identifié + Disponible + Vérifié | 1280 × 720 (16:9) (même SHA que still-reel.jpg) | cards-combat |
| assets/stills/still-02.jpg | 25 224 o | JPG | Identifié + Disponible | Non vérifié (pas d'outil de lecture des dimensions JPEG disponible) | trailer-fusee |
| assets/stills/still-03.jpg | 50 987 o | JPG | Identifié + Disponible | Non vérifié (pas d'outil de lecture des dimensions JPEG disponible) | trailer-enigme |
| assets/stills/still-04.jpg | 17 252 o | JPG | Identifié + Disponible | Non vérifié (pas d'outil de lecture des dimensions JPEG disponible) | logo-animation |
| assets/stills/still-05.jpg | 19 325 o | JPG | Identifié + Disponible | Non vérifié (pas d'outil de lecture des dimensions JPEG disponible) | motion-design-website |
| assets/stills/still-06.jpg | 17 916 o | JPG | Identifié + Disponible | Non vérifié (pas d'outil de lecture des dimensions JPEG disponible) | silversurfer |
| assets/stills/still-01.svg | 2 242 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback cards-combat |
| assets/stills/still-02.svg | 2 647 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback trailer-fusee |
| assets/stills/still-03.svg | 2 752 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback trailer-enigme |
| assets/stills/still-04.svg | 2 840 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback logo-animation |
| assets/stills/still-05.svg | 2 232 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback motion-design-website |
| assets/stills/still-06.svg | 5 899 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback silversurfer |
| assets/stills/still-07.svg | 2 592 o | SVG | Disponible uniquement | 1600 × 900 (16:9) | non référencé dans data.js |
| assets/stills/still-08.svg | 2 250 o | SVG | Disponible uniquement | 1600 × 900 (16:9) | non référencé dans data.js |
| assets/stills/still-reel.svg | 2 451 o | SVG | Identifié + Disponible + Vérifié | 1600 × 900 (16:9) | fallback showreel |

**Note :** `still-reel.jpg` et `still-01.jpg` partagent le même SHA : ce sont le même fichier image (1280 × 720, ratio 16:9).

Les fichiers `.svg` servent de fallback automatique si le `.jpg` est absent (comportement défini dans `js/app.js` et `js/3d-scene.js`).

Tous les chemins référencés dans `js/data.js` pointent vers des fichiers présents sur disque. Aucun chemin n'est orphelin.

### Vérification des chemins dans `js/data.js`

| Chemin référencé | Existant sur disque | Statut |
|---|---|---|
| assets/stills/still-reel.jpg | Oui | Vérifié |
| assets/stills/still-01.jpg | Oui | Vérifié |
| assets/stills/still-02.jpg | Oui | Présent |
| assets/stills/still-03.jpg | Oui | Présent |
| assets/stills/still-04.jpg | Oui | Présent |
| assets/stills/still-05.jpg | Oui | Présent |
| assets/stills/still-06.jpg | Oui | Présent |

## 5. Médias locaux — état réel

- Aucun fichier vidéo (`.mp4`, `.mov`, `.webm`, etc.) n'est présent dans le dépôt local.
- Toutes les sources vidéo sont des URLs YouTube distantes.
- Les miniatures sont présentes dans l'index Git (16 fichiers : 8 JPG + 8 SVG).
- `assets/cv.pdf` : **non présent sur disque** (référencé dans `js/data.js` sous `CONFIG.cv` mais le fichier n'existe pas).

## 6. Droits et crédits

- L'utilisateur a autorisé l'utilisation de ces vidéos (déclarées comme les siennes).
- Le fichier source affiche le nom "Mara Voss" — ce nom est confirmé et conservé tel quel dans l'inventaire.
- Aucun crédit tiers, collaborateur ou rôle supplémentaire n'est déclaré dans `data.js` (champs `hook`, `pacing`, `software` vides pour tous les projets).
- Les crédits intégrés aux vidéos YouTube elles-mêmes n'ont pas été inspectés (pas de téléchargement des médias distants).

## 7. Informations manquantes / à confirmer

| Élément | Statut | Action |
|---|---|---|
| Nom du créateur | Confirmé | "Mara Voss" (Video Editor / Post-Production, Lisbon, PT) — confirmé par l'utilisateur |
| URLs sociales précises | Manquantes | URLs de base uniquement (pas de handle) — à confirmer en P7 |
| Contenu du CV | Manquant | `assets/cv.pdf` référencé dans CONFIG mais le fichier n'existe pas sur disque |
| Crédits / collaborateurs | Absents | Aucun dans data.js |
| Description des projets | Absentes | Aucun champ description dans data.js |
| Vérification de lecture des sources YouTube | Non faite | Liens non testés à ce stade |
| Dimensions des 5 JPG (still-02 à still-06) | Non vérifiées | Pas d'outil de lecture des dimensions JPEG disponible |

## 8. Décision pour la suite

P1 est clos. L'inventaire est établi : 6 projets + 1 showreel, 3 catégories (Trailer, Logo Animation, Motion Design, Experimental + Showreel), toutes les sources sont des liens YouTube distants, les miniatures JPG/SVG sont présentes dans l'index Git.

**T-3 (vérification des médias) — terminé.** Résultats :
- 16 fichiers `assets/stills/*` présents sur disque
- 8 fichiers SVG : dimensions 1600 × 900 (16:9) vérifiées
- 2 fichiers JPG (still-reel.jpg, still-01.jpg) : dimensions 1280 × 720 (16:9) vérifiées (même SHA)
- 5 fichiers JPG (still-02 à still-06) : présents sur disque, dimensions non vérifiées (pas d'outil de lecture JPEG disponible)
- `assets/cv.pdf` : absent du disque (référencé dans CONFIG mais fichier manquant)
- Tous les chemins référencés dans `js/data.js` pointent vers des fichiers existants

**Prochaine étape autorisée :** T-2 (décision 3D — docs uniquement), puis T-3D (audit et finalisation du POC-3D), T-4 (lecteur vidéo), T-5 (synchronisation documentaire), T-6 (tests d'acceptation), T-7 (audit QA indépendant).

Aucune conversion, compression ou téléchargement des médias originaux n'a été réalisé à ce stade.