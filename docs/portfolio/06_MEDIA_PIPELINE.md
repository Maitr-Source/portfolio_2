# 06_MEDIA_PIPELINE.md — Hébergement, formats, miniatures, chargement, diffusion

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## 1. Sources vidéo

Toutes les vidéos sont des liens YouTube distants (aucun fichier vidéo local dans le dépôt).

| Projet | Source | sourceType |
|---|---|---|
| Showreel Cards Combat | https://youtu.be/-JloIxDOgcs | youtube |
| Trailer Fusée | https://youtu.be/FDJASIY7YLM | youtube |
| Trailer Enigme | https://youtu.be/DEhB8QWW_EE | youtube |
| Logo Animation | https://youtube.com/shorts/RAYlTjG0lxw | youtube |
| Motion Design AD | https://youtube.com/shorts/B4cfkeyUREE | youtube |
| SilverSurfer over the Earth | https://youtube.com/shorts/Q3jrU2bt37k | youtube |

Aucun compte, abonnement ou service externe n'est créé ni souscrit. Les vidéos restent hébergées sur YouTube ; le site les embarque via lecteur iframe.

## 2. Miniatures et posters

- 7 fichiers JPG identifiés dans `assets/stills/` du repo de référence (still-01 à still-06 + still-reel)
- Fichiers SVG de fallback pour chaque miniature
- `still-reel.jpg` et `still-01.jpg` sont identiques (même SHA)
- Les miniatures sont téléchargées dans le dépôt local (copie dérivée, originaux préservés sur GitHub)
- Pas d'images stock ni de résultats de recherche comme substituts

## 3. Stratégie de chargement

- Page initiale charge uniquement les posters nécessaires, pas l'intégralité des vidéos
- `preload="none"` ou équivalent pour les lecteurs YouTube (chargement à l'activation)
- Aucun lecteur tiers chargé avant l'ouverture ou l'activation du média
- Pas d'aperçu vidéo automatique lancé simultanément
- Les aperçus et ressources sont arrêtés/libérés lorsqu'ils quittent le contexte actif
- Ratio préservé pour éviter le layout shift

## 4. Formats et codecs

- Sources YouTube : codec et résolution gérés par YouTube (H.264, VP9 selon projet)
- Pas de conversion ni compression des vidéos originales
- Pas de génération de variantes multiples sauf si l'hébergement le justifie

## 5. Gestion d'erreur

- État de chargement affiché pendant l'initialisation du lecteur
- État d'erreur compréhensible si la source est invalide ou indisponible
- Aucun contrôle visible purement décoratif ou inactif

## 6. Diffusion

- Hébergement du site à définir (candidat : GitHub Pages, statique)
- Aucune publication ou transfert de vidéos vers un service externe sans autorisation
