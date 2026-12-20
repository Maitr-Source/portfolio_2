# 01_MASTER_BRIEF.md — Vision, périmètre et décisions produit

**Projet :** Portfolio audiovisuel du créateur  
**Dépôt :** `C:\Users\skull\Documents\portfolio`  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses  
**Statut :** VERIFIED (à confirmer par cohérence avec les autres docs P2)

## 1. Vision produit

Le site est une **vitrine audiovisuelle personnelle** dont la fonction principale est de présenter les **vidéos créées par l'utilisateur**.

Le visiteur découvre un univers de création, explore les vidéos, puis peut les regarder sans friction. Le site transmet une impression de maîtrise visuelle, de sens du rythme et de soin dans la présentation.

## 2. Périmètre

### Inclus
- Page d'accueil visuellement forte, centrée sur la création vidéo
- Sélection éditoriale de vidéos (showreel en tête)
- Galerie / archive de vidéos
- Lecteur vidéo réellement fonctionnel (YouTube distants, chargement à la demande)
- Vues de détail des vidéos
- Présentation personnelle courte (About)
- Espace de contact et liens sociaux réellement fournis
- Navigation desktop, tablette et mobile

### Exclus (hors périmètre actuel)
- Projets de programmation, électronique, IA, robotique, systèmes embarqués
- Sections « Code », « Engineering », « Lab » ou équivalentes
- Démonstrations techniques sans rapport avec la présentation des vidéos
- Faux projets, faux crédits, faux résultats, statistiques inventées

## 3. Références visuelles (réinterprétation, pas copie)

| Référence | Principe retenu |
|---|---|
| Griflan Labs | Immersion, profondeur, composition spatiale, transitions |
| José Sentís | Parcours visuel, ruban horizontal, index, relation sélection/aperçu/archive |
| Eugene Tykva | Éditorial expérimental, typographie expressive, commandes discrètes, micro-interactions |

Une **identité originale** doit en résulter, sans copier le code, les assets, les textes ou les compositions exactes.

## 4. Contenu validé (inventaire P1)

- 1 showreel : Cards Combat (YouTube, 01:33, 1920×1080)
- 6 projets : Cards Combat, Trailer Fusée, Trailer Enigme, Logo Animation, Motion Design AD for Website, SilverSurfer over the Earth
- Sources : toutes des liens YouTube distants (aucun fichier vidéo local)
- Miniatures : 7 JPG + SVG fallback dans `assets/stills/`
- CONFIG : Mara Voss, Video Editor / Post-Production, Lisbon, email, CV, réseaux (URLs de base à compléter)

## 5. Règles permanentes (AGENTS.md)

- Les vidéos sont les éléments principaux ; l'interface les met en valeur
- Pas de son automatique
- Pas de téléchargement de toutes les vidéos au chargement
- États de chargement et d'erreur gérés
- Respect de `prefers-reduced-motion`
- Accessibilité : HTML sémantique, clavier, focus visible, contrastes, textes alternatifs
- Aucune fonctionnalité essentielle ne dépend du hover ou du drag uniquement

## 6. Hiérarchie des décisions

En cas de contradiction :
1. Demande explicite la plus récente de l'utilisateur
2. AGENTS.md (contrat directeur)
3. roadmap.txt v2.0 (plan de pilotage)
4. Documents de `docs/portfolio/` (spécifications validées)
5. Contrats de missions individuelles

## 7. Critère de sortie P2

Les décisions du produit sont suffisamment précises pour que les agents secondaires codent sans réinterpréter la demande. Aucun agent ne choisit la direction artistique ou le comportement produit.
