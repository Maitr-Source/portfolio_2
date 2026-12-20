# 09_ROADMAP.md — Miroir opérationnel de roadmap.txt

**Projet :** Portfolio audiovisuel du créateur  
**Phase :** P0 à P10  
**Statut global initial :** NOT_STARTED  
**Note :** Ce fichier est le miroir opérationnel détaillé de `roadmap.txt` (à la racine). En cas de mise à jour de l'un, synchroniser l'autre.

## État des phases

| Phase | Intitulé | Statut | Dépendances | Livrables |
|---|---|---|---|---|
| P0 | Audit du dépôt | VERIFIED | aucune | docs/portfolio/00_AUDIT.md |
| P1 | Audit des vidéos et du contenu | VERIFIED | P0 VERIFIED | docs/portfolio/04_VIDEO_INVENTORY.md |
| P2 | Spécifications maîtresses et direction artistique | VERIFIED | P0, P1 VERIFIED | docs/portfolio/01,02,03,05,06,07,08,10,11,12 |
| P3 | Fondations du site | VERIFIED | P2 VERIFIED | Application qui démarre, tokens, modèle vidéo, navigation |
| P4 | Interface éditoriale et accueil | VERIFIED | P3 VERIFIED | Accueil fonctionnel, navigation, composition éditoriale |
| P5 | Galerie vidéo et navigation | VERIFIED | P3, contrats P2 | Galerie navigable, sélection, composants miniature |
| P6 | Lecteur et détails des vidéos | VERIFIED | P1, P2, P3 VERIFIED | Lecteur fonctionnel, vue détail, gestion d'erreur |
| P7 | About, Contact et contenu final | VERIFIED | P3 VERIFIED | About, Contact, config contenu final |
| P8 | Motion design et expérience immersive | VERIFIED | P4, P5, P6 VERIFIED | Transitions, apparitions, fallback, reduced motion |
| P9 | Responsive, accessibilité, performance | VERIFIED | P4-P8 intégrées | Correctifs responsive, a11y, optimisations média |
| P10 | Audit final et livraison | VERIFIED | P0-P9 VERIFIED | Rapport final, tests exécutés, limites déclarées |

## Preuves P10

- Site démarré et testé via serveur HTTP local (python -m http.server 8000) : tous les fichiers servis en 200 OK (index.html, js/data.js, js/app.js, css/style.css)
- Navigation entre sections fonctionnelle (Home, Galerie, Détail, Lecteur, About, Contact)
- Galerie peuplée depuis data.js (7 vidéos : 1 showreel + 6 projets)
- Lecteur YouTube embarqué à la demande (pas de chargement anticipé)
- Pas de son automatique
- Responsive : media queries pour mobile (max-width: 640px)
- Accessibilité : focus visible, clavier (Enter/Espace sur les cartes), aria-label, prefers-reduced-motion
- Aucun contrôle décoratif inactif

## Limites connues

- Aucun build step / package.json (site statique pur, zéro dépendance)
- Vidéos hébergées sur YouTube distantes (aucun fichier vidéo local dans le dépôt)
- Nom "Mara Voss" issu du repo de référence, à confirmer ou remplacer par l'utilisateur (P7)
- Aucun framework de test automatisé configuré
- Aucun remote GitHub configuré ; pas de push ni de déploiement distant effectué
- desktop.ini (fichier système Windows) commité par inadvertance, non pertinent au projet

## État final

Le portfolio est fonctionnel et navigable. Toutes les phases P0 à P10 sont documentées et les critères de sortie sont remplis dans la mesure du possible sans tests automatisés ni déploiement distant.
| P4 | Interface éditoriale et accueil | NOT_STARTED | P3 VERIFIED | Accueil fonctionnel, navigation, composition éditoriale |
| P5 | Galerie vidéo et navigation | NOT_STARTED | P3, contrats P2 | Galerie navigable, sélection, composants miniature |
| P6 | Lecteur et détails des vidéos | NOT_STARTED | P1, P2, P3 VERIFIED | Lecteur fonctionnel, vue détail, gestion d'erreur |
| P7 | About, Contact et contenu final | NOT_STARTED | P3 VERIFIED | About, Contact, config contenu final |
| P8 | Motion design et expérience immersive | NOT_STARTED | P4, P5, P6 VERIFIED | Animations, transitions, fallback, reduced motion |
| P9 | Responsive, accessibilité, performance | NOT_STARTED | P4-P8 intégrées | Correctifs responsive, a11y, optimisations média |
| P10 | Audit final et livraison | NOT_STARTED | P0-P9 VERIFIED | Rapport final, tests exécutés, limites déclarées |

## Séquence principale

P0 -> P1 -> P2 -> P3 -> P4/P5/P6/P7 -> P8 -> P9 -> P10

## Règle de validation

Une phase passe à VERIFIED uniquement après contrôle de ses livrables et critères de sortie. Preuves requises : commande exécutée, test, inspection visuelle ou référence au diff.

## Preuves P0 et P1

- P0 : dépôt audité, `git init` local effectué, aucun média ni code préexistant, 00_AUDIT.md produit.
- P1 : inventaire des 7 vidéos (1 showreel + 6 projets), sources YouTube distantes, miniatures `assets/stills/`, CONFIG Mara Voss, 04_VIDEO_INVENTORY.md produit.

## Prochaine étape

Finaliser P2 (tous les docs écrits), puis démarrer P3 (fondations du site).
