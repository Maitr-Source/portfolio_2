# 11_DECISIONS_LOG.md — Décisions importantes, raisons, alternatives, conséquences

**Projet :** Portfolio audiovisuel du créateur  
**Date :** 2026-12-20  
**Phase :** P2 — Spécifications maîtresses

## D1 — Périmètre : portfolio vidéo uniquement, hors projets techniques

**Décision :** Le site ne présente que les vidéos de l'utilisateur. Aucun projet électronique, code, IA ou robotique.

**Raison :** AGENTS.md et roadmap.txt v2.0 excluent explicitement ces contenus du périmètre actuel.

**Alternative considérée :** Intégrer les 6 projets techniques de l'ancienne roadmap (ESP32, CNN, sonomètre, etc.).

**Conséquence :** Ces projets ne sont pas intégrés. Ils pourront faire l'objet d'une évolution future sur demande explicite.

## D2 — Source des vidéos : repo GitHub de référence (Maitr-Source/portfolio)

**Décision :** Utiliser les vidéos et miniatures du repo `https://github.com/Maitr-Source/portfolio`, autorisé par l'utilisateur qui déclare en être l'auteur.

**Raison :** L'utilisateur a confirmé l'autorisation. Ces contenus sont les seules vidéos disponibles identifiées.

**Alternative considérée :** Attendre que l'utilisateur fournisse ses propres fichiers vidéo.

**Conséquence :** Les vidéos restent hébergées sur YouTube (liens distants). Les miniatures sont copiées depuis le repo de référence. Le nom "Mara Voss" apparaît dans la source et doit être confirmé ou remplacé par l'utilisateur (P7).

## D3 — Stack : HTML5 / CSS3 / JavaScript vanilla, zéro dépendance

**Décision :** Pas de framework (React, Vue, etc.), pas de build tool, pas de Three.js/GSAP/Lenis.

**Raison :** Dépôt vierge ; portfolio vidéo simple avec iframes YouTube ; proportionné ; pas de dépendance inutile ; proche du repo de référence.

**Alternative considérée :** React + Vite + TypeScript (suggéré par AGENTS.md si dépôt vierge).

**Conséquence :** Aucun package.json, aucun build. Le site est statique et déployable directement (GitHub Pages). Le choix pourra être révisé en P3 si un besoin émerge.

## D4 — Aucune scène 3D dans la version initiale

**Décision :** La 3D est exclue de la première version.

**Raison :** La 3D est optionnelle (AGENTS.md, roadmap v2.0). La galerie vidéo suffit à mettre en valeur les contenus. Une 3D mal maîtrisée pourrait nuire à la lecture.

**Alternative considérée :** Intégrer Three.js pour une scène immersive (référence Griflan Labs).

**Conséquence :** Pas de canvas WebGL, pas de nettoyage GPU à gérer. Le site est accessible sans 3D. Une immersion légère pourra être ajoutée en P8 si elle apporte une valeur réelle.

## D5 — Hiérarchie des documents

**Décision :** En cas de contradiction : 1. demande utilisateur, 2. AGENTS.md, 3. roadmap.txt v2.0, 4. docs/portfolio/, 5. contrats de missions.

**Raison :** Respect de la hiérarchie d'AGENTS.md et de la roadmap v2.0 (section 0).

**Conséquence :** Les docs de P2 sont subordonnés à AGENTS.md et roadmap.txt v2.0.
