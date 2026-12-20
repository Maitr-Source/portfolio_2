# 00_AUDIT.md — Audit du dépôt

**Projet :** Portfolio audiovisuel du créateur  
**Dépôt :** `C:\Users\skull\Documents\portfolio`  
**Date :** 2026-12-20  
**Statut :** P0 — Phase d'audit initiale  
**Référence :** roadmap.txt v2.0, section "PHASE 0 — AUDIT DU DÉPÔT"

## 1. État général du dépôt

Le dossier racine ne contient que trois fichiers :

| Fichier | Rôle |
|---|---|
| `AGENTS.md` | Contrat directeur du produit (vision, périmètre, roadmap, règles) |
| `roadmap.txt` | Plan de pilotage v2.0 (phases P0 à P10, dépendances, critères) |
| `desktop.ini` | Fichier système Windows (non pertinent au projet) |

**Aucun code applicatif n'est présent.**  
**Aucun asset ni média n'est présent.**  
**Aucun fichier de configuration de build n'est présent** (pas de `package.json`, `vite.config.*`, `next.config.*`, etc.).  
**Dépôt Git initialisé localement** lors de cette session (`git init` effectué). Aucun remote configuré, aucun commit créé.

Le dépôt contient uniquement les documents de pilotage (AGENTS.md et roadmap.txt v2.0) ainsi que ce rapport d'audit.

## 2. Stack et technologies

Aucune stack n'est détectée dans le dépôt. Conformément à la roadmap v2.0 :

- Ne pas supposer React, Vite, Next.js, Three.js ou toute autre stack.
- Le choix de stack doit intervenir lors de P2, à partir de l'audit P0 et de l'inventaire P1, sans préférence arbitraire.

## 3. Médias et contenus

**Aucune vidéo, miniature, poster, sous-titre ni showreel n'est présent dans le dépôt.**

Conformément à la politique de contenu d'AGENTS.md et à la roadmap v2.0 :

- Aucun titre, crédit, résultat ou droit d'utilisation n'est inventé.
- Aucune fausse vidéo n'est créée pour simuler un portfolio rempli.
- La poursuite des spécifications et des fondations peut se faire sans prétendre que le contenu final est disponible.

## 4. Commandes disponibles

Aucun gestionnaire de paquets, aucun script de démarrage, de test, de lint ou de build n'est détecté. Aucune commande de projet n'est disponible à ce stade.

## 6. Référence externe découverte

Un repo GitHub de référence a été indiqué : `https://github.com/Maitr-Source/portfolio`

Constat sur ce repo :
- Portfolio one-page de "Mara Voss — Video Editor / Post-Production"
- Stack : HTML5 / CSS3 / Vanilla JS, zéro dépendance, hébergé sur GitHub Pages
- Données dans `js/data.js` (CONFIG + PROJECTS avec `videoUrl` YouTube/Vimeo/MP4, `thumbnail` dans `assets/stills/`)
- Contient des liens vidéo et des miniatures appartenant à ce tiers

**Contrainte AGENTS.md :** ces médias sont des contenus tiers. Ils ne peuvent pas être téléchargés, republiés ou incorporés sans autorisation explicite. Ils ne seront pas utilisés dans ce portfolio sans votre validation.

## 7. Contraintes et risques

| Élément | Constat | Conséquence |
|---|---|---|
| Stack | Aucune détectée | Choix à valider en P2 |
| Médias locaux | Aucun présent | P1 doit enregistrer l'absence de vidéos ; préparation d'un modèle de galerie vide |
| Médias externes | Repo GitHub de référence identifié | Contenus tiers, non réutilisables sans autorisation |
| Git | Initialisé localement, aucun remote | Pas de push/déploiement distant sans credentials et autorisation |
| Build | Aucun configuré | À mettre en place lors de P3 |
| AGENTS.md / roadmap.txt | Présents et cohérents entre eux | Servent de base aux spécifications P2 |

## 8. Décision pour la suite

La phase P0 est close. Le dépôt est compris et aucune modification destructive n'a été effectuée.

**Prochaine étape autorisée :** P1 — Audit des vidéos et du contenu (enregistrement explicite de l'absence de vidéos locales, préparation d'un modèle de contenu et d'une structure de galerie vide), puis P2 — Spécifications maîtresses et direction artistique.

**Question ouverte pour P1 :** souhaitez-vous utiliser les vidéos référencées dans le repo GitHub de référence (Mara Voss), ou disposez-vous de vos propres vidéos à intégrer ? Aucune vidéo tierce ne sera incorporée sans votre confirmation explicite.
