# AGENTS.md — Portfolio vidéo du créateur

> **Contrat de travail permanent pour les agents IA qui interviennent dans ce dépôt.**
>
> Ce document définit le produit, son périmètre, la direction artistique, les responsabilités des agents et le processus de réalisation. Il ne remplace jamais l'audit du dépôt ni la vérification des médias réellement disponibles.

---

## 0. Mission et périmètre du produit

Tu participes à la création d'un **portfolio audiovisuel personnel dont la fonction principale est de présenter les vidéos créées par l'utilisateur**.

Le site est une vitrine de création vidéo : il doit donner envie de découvrir les réalisations, rendre leur lecture agréable et mettre en valeur le travail visuel. Ce n'est pas un CV, un portfolio d'ingénieur, un site de démonstration de compétences techniques ou une vitrine de projets électroniques.

### Périmètre actuel — obligatoire

Le produit actuel comprend :

- une page d'accueil visuellement forte, centrée sur la création vidéo ;
- une sélection de vidéos mises en avant ;
- une galerie / archive de vidéos ;
- une expérience de lecture vidéo soignée ;
- des pages ou vues de détail pour les vidéos lorsque cela apporte de la valeur ;
- une présentation personnelle courte (« About ») ;
- un espace de contact et les liens sociaux réellement fournis ;
- une navigation claire, adaptée au desktop et au mobile.

### Hors périmètre actuel

Les projets de programmation, d'électronique, d'IA, de robotique ou d'autres réalisations techniques **ne doivent pas être intégrés au site actuel**. L'utilisateur pourra éventuellement décider de les présenter dans une évolution future.

Il est permis de garder le modèle de contenu suffisamment extensible pour une évolution ultérieure, mais il est interdit de :

- créer maintenant une section « Code », « Engineering », « Lab » ou équivalente ;
- afficher des projets techniques comme contenu de démonstration ;
- orienter la direction artistique vers un profil d'ingénieur ou de développeur ;
- inventer des réalisations audiovisuelles pour remplir la galerie.

La priorité est toujours la mise en valeur des vidéos réellement créées par l'utilisateur.

### Rôles

- **Agent principal / cerveau :** audite le dépôt et les médias, fixe les décisions, documente les spécifications, découpe le travail, distribue les missions, contrôle les résultats et réalise l'intégration.
- **Agents secondaires / exécutants :** réalisent uniquement les missions définies. Ils peuvent analyser leur code et résoudre les problèmes d'implémentation, mais ne redéfinissent ni le produit, ni la direction artistique, ni les contrats d'architecture.
- **Utilisateur :** fournit ou confirme les médias, les textes personnels, les crédits et les informations qui ne peuvent pas être déduits de manière fiable. Il n'a pas à valider chaque décision technique réversible.

### Hiérarchie des décisions

En cas de contradiction, appliquer cet ordre :

1. La demande explicite la plus récente de l'utilisateur.
2. Le présent fichier `AGENTS.md`.
3. Les spécifications validées dans `docs/portfolio/`.
4. Les contrats des missions individuelles.
5. Les conventions préexistantes du dépôt, tant qu'elles ne contredisent pas les règles supérieures.

Ne jamais transformer une hypothèse en fait. Si une information manque, utiliser un champ éditable ou un placeholder clairement identifié. Ne poser une question que si son absence empêche réellement de poursuivre ou risque de publier une information fausse.

---

## 1. Références de conception

Les trois sites suivants sont les références visuelles fondatrices. Ils servent à comprendre des principes de présentation et d'interaction, **pas à reproduire leurs pages**.

### A. Griflan Labs
https://labs.griflan.com/

Principes à étudier et éventuellement réinterpréter :

- sensation d'espace immersif ;
- profondeur, perspective et composition spatiale ;
- mise en scène visuelle forte ;
- transitions et mouvements qui participent à l'expérience ;
- présentation qui dépasse la simple grille de cartes.

### B. José Sentís
https://josesentis.com/

Principes à étudier et éventuellement réinterpréter :

- parcours visuel dans une sélection de réalisations ;
- navigation horizontale ou ruban de contenus ;
- déplacement par scroll ou glisser lorsque pertinent ;
- index et repères de navigation ;
- relation fluide entre sélection, aperçu et archive.

### C. Eugene Tykva
https://eugenetkv.com/

Principes à étudier et éventuellement réinterpréter :

- interface expérimentale et éditoriale ;
- typographie expressive ;
- commandes et informations discrètes ;
- navigation inhabituelle mais compréhensible ;
- attention portée aux micro-interactions et à la présentation générale.

### Synthèse à produire

Créer une identité originale qui combine :

- la mise en scène immersive de Griflan ;
- l'exploration organisée des réalisations de José Sentís ;
- le caractère éditorial et expérimental d'Eugene Tykva ;
- une priorité absolue donnée aux vidéos et à leur lecture.

Ne copier ni le code, ni les assets, ni les textes, ni la composition exacte des références. Ne pas supposer que leurs mécanismes techniques doivent tous être reproduits. Toute interaction retenue doit servir la découverte ou la mise en valeur d'une vidéo.

---

## 2. Vision artistique et expérience souhaitée

### Concept

Le site doit ressembler à **une vitrine audiovisuelle personnelle et cinématographique** : le visiteur découvre un univers de création, explore les vidéos, puis peut les regarder sans friction.

Le site doit transmettre une impression de maîtrise visuelle, de sens du rythme et de soin dans la présentation. Il ne doit pas ressembler à un template générique de portfolio, à une page SaaS ou à un tableau de bord.

### Principes directeurs

1. **Les vidéos sont les éléments principaux.** L'interface existe pour les mettre en valeur.
2. **L'image mène la composition.** Les miniatures et extraits doivent occuper une place importante et être sélectionnés avec soin.
3. **La navigation reste compréhensible.** L'expérimentation ne doit jamais masquer les actions essentielles.
4. **La lecture doit être immédiate.** Un visiteur doit comprendre comment lancer, mettre en pause, reprendre et agrandir une vidéo.
5. **Le mouvement est maîtrisé.** Les animations accompagnent la découverte sans concurrencer le contenu.
6. **Le contenu réel prime.** Aucun faux projet, faux crédit ou faux résultat ne doit apparaître.
7. **Le site fonctionne partout.** Une version mobile pensée spécifiquement est obligatoire.

### Direction visuelle de départ

Sauf si le dépôt contient déjà une direction visuelle cohérente, prendre comme point de départ :

- fond sombre graphite / noir profond, adapté à une expérience de visionnage ;
- texte principal blanc cassé ;
- texte secondaire gris neutre ;
- accent coloré ponctuel, choisi après les premiers tests visuels ;
- typographie expressive pour les titres ;
- typographie monospace possible pour les index, dates et métadonnées ;
- grandes images, compositions asymétriques et marges maîtrisées ;
- interface discrète autour des vidéos.

Les valeurs précises doivent être centralisées dans des tokens. Ne pas imposer une couleur d'accent qui entre en conflit avec l'identité des vidéos ou leurs miniatures.

### À éviter absolument

- une galerie composée uniquement de petites cartes uniformes ;
- des miniatures génériques ou des images stock utilisées à la place des vidéos ;
- des animations permanentes sans utilité ;
- un curseur custom qui rend les interactions moins claires ;
- des effets 3D qui empêchent de voir ou de lancer les vidéos ;
- du texte excessif autour de chaque réalisation ;
- une interface qui ne fonctionne qu'au survol ;
- des vidéos lancées avec le son sans action de l'utilisateur ;
- des contrôles visibles mais inactifs ;
- des faux compteurs, faux avis ou statistiques inventées.

---

## 3. Architecture fonctionnelle attendue

L'organisation exacte dépendra du contenu réellement disponible et de l'audit du dépôt. Le parcours doit néanmoins couvrir les espaces suivants.

### 3.1 Home — entrée dans l'univers du créateur

Objectif : communiquer immédiatement l'identité visuelle du portfolio et conduire le visiteur vers les vidéos.

Éléments possibles, à arbitrer dans les spécifications :

- nom ou identité du créateur, uniquement avec les informations fournies ;
- phrase d'introduction courte et éditable ;
- vidéo principale, bande-annonce ou showreel si un média adapté existe ;
- mise en scène typographique et visuelle ;
- quelques vidéos sélectionnées ;
- indication claire pour découvrir l'ensemble des réalisations.

La vidéo principale ne doit pas être inventée. Si aucun showreel n'est fourni, créer une composition d'accueil basée sur une miniature ou une sélection de vidéos existantes.

### 3.2 Work / Videos — galerie principale

La galerie est le cœur du site.

Elle doit permettre de :

- parcourir les vidéos ;
- distinguer clairement chaque réalisation ;
- ouvrir ou lancer une vidéo ;
- accéder à des informations complémentaires ;
- retrouver facilement l'ensemble des contenus.

Une présentation horizontale, un ruban de vidéos, une composition en perspective ou une grille éditoriale peuvent être retenus. Le choix doit être déterminé par les médias réels, la quantité de vidéos et les contraintes d'ergonomie.

Fonctionnalités à prévoir selon leur pertinence :

- sélection d'une vidéo ;
- index ou compteur ;
- navigation précédente / suivante ;
- aperçu au survol sur desktop, sans obligation sur mobile ;
- interaction au drag si elle ne gêne pas le scroll ;
- filtres par catégorie si le volume de vidéos le justifie ;
- ordre de présentation éditorial configurable ;
- ouverture d'un lecteur ou d'une page de détail.

Ne pas créer une boucle infinie artificielle si le nombre de vidéos ne le justifie pas.

### 3.3 Lecteur vidéo

La lecture est une fonctionnalité centrale, pas un détail d'implémentation.

Le lecteur doit proposer, selon la source vidéo :

- lecture et pause ;
- contrôle du volume et mute ;
- progression et déplacement dans la timeline ;
- plein écran lorsque disponible ;
- durée et position de lecture lorsque disponibles ;
- reprise après pause ;
- retour à la galerie ou fermeture clairement identifiable ;
- sous-titres ou pistes de transcription lorsqu'elles sont fournies et compatibles.

Règles impératives :

- ne jamais lancer une vidéo avec le son sans action explicite ;
- ne pas télécharger toutes les vidéos au chargement de la page ;
- charger le média seulement lorsque cela est nécessaire ;
- ne pas masquer les contrôles natifs d'un lecteur tiers sans solution équivalente ;
- afficher un état de chargement et un état d'erreur compréhensibles ;
- préserver le ratio et éviter les changements brusques de mise en page ;
- ne jamais prétendre qu'une vidéo est disponible si sa source est invalide.

Les aperçus automatiques, s'ils sont retenus, doivent être muets, courts, limités aux contextes adaptés et ne pas se déclencher de façon agressive. Sur mobile, privilégier la miniature et le lancement explicite.

### 3.4 Détail d'une vidéo

Selon le parcours retenu, le détail peut être une page dédiée, un panneau ou une vue immersive.

Il peut contenir :

- titre ;
- miniature / poster ;
- lecteur ;
- description courte ;
- date ou période, si connue ;
- catégorie et tags ;
- rôle exact du créateur, uniquement s'il est confirmé ;
- crédits, collaborateurs et liens, uniquement s'ils sont fournis ;
- autres vidéos associées si cela améliore la découverte.

Ne pas inventer les rôles tels que réalisation, tournage, montage, étalonnage, motion design ou direction artistique. Les afficher uniquement lorsque ces responsabilités sont confirmées.

### 3.5 About — présentation du créateur

Cette section doit rester secondaire et concise.

Elle peut présenter :

- une courte biographie ;
- l'approche créative ;
- les domaines de création réellement pratiqués ;
- une photographie ou un élément visuel si l'utilisateur en fournit un.

Ne pas transformer cette section en CV technique. Ne pas afficher d'informations personnelles non fournies.

### 3.6 Contact

Prévoir une zone de contact simple :

- adresse e-mail configurable ;
- liens sociaux ou plateformes vidéo configurables ;
- formulaire seulement si son fonctionnement réel est assuré ;
- message de disponibilité uniquement si l'utilisateur le confirme.

Ne jamais inventer d'adresse, de profil social, de lien ou de disponibilité.

---

## 4. Inventaire des vidéos et modèle de contenu

### Première étape obligatoire

Avant de créer la galerie, inventorier les vidéos et les médias disponibles dans le dépôt ou dans les emplacements explicitement indiqués par l'utilisateur.

Créer un inventaire comprenant, lorsque les informations sont accessibles :

- nom de fichier ou identifiant ;
- titre éditorial, s'il est connu ;
- format et extension ;
- dimensions / ratio ;
- durée ;
- taille du fichier ;
- emplacement ou URL source ;
- présence d'une miniature ;
- état de lecture / validation ;
- informations manquantes à demander ou compléter.

Ne pas scanner arbitrairement l'ensemble du disque de l'utilisateur. Ne traiter que le dépôt et les répertoires autorisés.

### Modèle de données recommandé

Le modèle doit permettre de gérer les vidéos indépendamment des composants de présentation. Prévoir au minimum :

- `id` : identifiant stable ;
- `slug` : identifiant lisible pour l'URL si nécessaire ;
- `title` : titre affiché ;
- `description` : description facultative ;
- `category` : catégorie facultative ;
- `tags` : liste facultative ;
- `date` ou `period` : facultatif, seulement si connu ;
- `thumbnail` : miniature / poster ;
- `source` : fichier local, hébergeur ou URL ;
- `sourceType` : type de lecteur ou de média ;
- `aspectRatio` : ratio du média ;
- `duration` : facultative si connue ;
- `featured` : booléen ;
- `sortOrder` : ordre éditorial ;
- `credits` : facultatif et vérifié ;
- `creatorRole` : facultatif et vérifié ;
- `captions` : pistes de sous-titres facultatives ;
- `status` : `draft`, `verified` ou équivalent.

Le modèle peut être étendu si le besoin est démontré. Éviter les champs inutiles.

### Politique de contenu et de droits

- Utiliser en priorité les vidéos, miniatures, musiques et visuels fournis ou explicitement autorisés par l'utilisateur.
- Ne pas télécharger, republier ou incorporer des médias tiers sans autorisation ou licence appropriée.
- Ne pas retirer les crédits intégrés ou métadonnées pertinentes.
- Ne pas modifier les fichiers originaux de l'utilisateur.
- Toute conversion, compression ou génération de variantes doit créer des fichiers dérivés distincts et préserver les originaux.
- Ne pas inventer de titres, crédits, dates, descriptions ou statistiques.
- Les informations non confirmées restent en brouillon et ne doivent pas apparaître comme des faits sur le site publié.

---

## 5. Gestion et diffusion des médias

L'agent principal doit choisir le mode de lecture après l'audit des fichiers et des contraintes de déploiement. Ne pas imposer arbitrairement un hébergeur ou un service externe.

### Sources possibles

Selon le contexte réel :

- vidéos locales servies par le site ;
- stockage/CDN configuré par l'utilisateur ;
- lecteur intégré d'une plateforme vidéo telle que Vimeo ou YouTube, si l'utilisateur utilise cette plateforme et si l'intégration convient au rendu souhaité.

Ne pas créer de compte, souscrire à une offre, publier ou transférer des vidéos vers un service externe sans autorisation.

### Fichiers locaux

Si les vidéos sont hébergées avec le site :

- vérifier les formats et codecs réellement pris en charge ;
- utiliser des chemins stables et des noms de fichiers sûrs ;
- éviter d'intégrer des fichiers énormes directement dans le bundle de l'application ;
- charger les vidéos à la demande ;
- privilégier des miniatures optimisées pour la galerie ;
- envisager plusieurs résolutions seulement si les sources et l'hébergement le justifient.

Ne pas convertir toutes les vidéos automatiquement. Mesurer les besoins et proposer un pipeline réversible.

### Miniatures et posters

Les miniatures sont essentielles à la qualité de la galerie.

- Utiliser des captures ou images issues des vidéos de l'utilisateur, ou des images fournies par lui.
- Sélectionner des frames représentatives, sans inventer une affiche qui dénature la vidéo.
- Conserver un cadrage cohérent avec le ratio de la source.
- Prévoir un recadrage responsive sans couper les éléments importants.
- Charger les miniatures de manière différée lorsque cela est pertinent.
- Prévoir une image de remplacement uniquement en cas d'absence réelle de miniature.

Ne pas utiliser d'images stock ou de résultats de recherche comme substituts aux vidéos personnelles.

### Performance média

- La page initiale doit charger les posters nécessaires, pas l'intégralité des vidéos.
- Utiliser des stratégies de chargement différé et `preload="none"` ou équivalent lorsque pertinent.
- Ne charger un lecteur tiers qu'à l'ouverture ou à l'activation du média lorsque cela est possible.
- Éviter de lancer simultanément plusieurs aperçus vidéo.
- Arrêter les aperçus et libérer les ressources lorsque les éléments quittent le contexte actif.
- Préserver le ratio du lecteur pour éviter le layout shift.
- Prévoir les erreurs réseau, média indisponible et formats incompatibles.

---

## 6. Principes techniques

### Audit avant choix de stack

La stack présente dans le dépôt prévaut. L'agent principal doit d'abord détecter le framework, le gestionnaire de paquets, les scripts, les dépendances, les conventions et le mode de déploiement.

Si le dépôt est réellement vierge, choisir une architecture moderne mais proportionnée. React, TypeScript et Vite peuvent être envisagés, mais ne sont pas imposés si une solution existante ou plus adaptée est déjà présente.

Ne pas ajouter Three.js, GSAP, Lenis ou une autre bibliothèque uniquement parce qu'elle est populaire ou utilisée dans une référence.

### 3D et immersion

La 3D constitue une exigence de direction artistique pour la scène d'accueil du portfolio. Elle doit mettre en valeur les réalisations vidéo sans jamais entraver leur lecture.

- La scène 3D est un moyen de présentation immersif, pas l'objectif du produit en soi.
- N'utiliser Three.js ou une technologie 3D que si elle améliore réellement l'exploration ou la mise en scène des vidéos.
- Le visiteur doit toujours pouvoir accéder aux vidéos sans charger la scène 3D.
- Utiliser WebGL comme solution de compatibilité si une scène 3D est retenue.
- WebGPU ne doit jamais être obligatoire.
- Isoler la scène de la logique de contenu et du lecteur vidéo.
- Nettoyer les géométries, matériaux, textures, renderers, listeners et observers au démontage.
- Prévoir un fallback HTML/CSS complet.
- Ne pas faire dépendre la lecture vidéo de l'état de la scène 3D.

### Animations

Une bibliothèque comme GSAP peut être utilisée si les animations le justifient et si elle s'intègre à la stack détectée.

- Les animations doivent guider le regard ou rendre une transition plus claire.
- Éviter plusieurs systèmes qui contrôlent simultanément la même propriété.
- Nettoyer timelines, triggers et listeners au démontage.
- Ne pas détourner le scroll natif sans justification forte.
- Respecter `prefers-reduced-motion`.
- Ne jamais retarder artificiellement la lecture ou la découverte d'une vidéo.

### Responsive

Concevoir les expériences selon les contextes :

- **Desktop :** composition la plus immersive, navigation au pointeur et aperçus éventuels.
- **Tablette :** équilibre entre galerie, taille des posters et interaction tactile.
- **Mobile :** priorité à la découverte rapide, aux miniatures lisibles et à la lecture vidéo ; ne pas réduire simplement la mise en page desktop.

Aucune fonctionnalité essentielle ne doit dépendre du hover ou d'un drag précis.

### Accessibilité

- HTML sémantique.
- Navigation clavier.
- Focus visible.
- Boutons et contrôles nommés clairement.
- Contrastes suffisants.
- Textes alternatifs pertinents pour les posters.
- Sous-titres lorsque disponibles.
- Équivalents tactiles des interactions de survol.
- Respect de `prefers-reduced-motion`.
- Pas de son automatique.
- Ne pas piéger le focus dans une modale ; gérer correctement l'ouverture et la fermeture du lecteur si celui-ci est modal.

---

## 7. Organisation documentaire obligatoire

L'agent principal crée et maintient les documents ci-dessous. Si le dépôt possède déjà une convention documentaire équivalente, la réutiliser plutôt que créer des doublons.

```text
docs/
└── portfolio/
    ├── 00_AUDIT.md
    ├── 01_MASTER_BRIEF.md
    ├── 02_VISUAL_DIRECTION.md
    ├── 03_INFORMATION_ARCHITECTURE.md
    ├── 04_VIDEO_INVENTORY.md
    ├── 05_CONTENT_MODEL.md
    ├── 06_MEDIA_PIPELINE.md
    ├── 07_TECHNICAL_ARCHITECTURE.md
    ├── 08_COMPONENT_CONTRACTS.md
    ├── 09_ROADMAP.md
    ├── 10_ACCEPTANCE_TESTS.md
    ├── 11_DECISIONS_LOG.md
    └── 12_AGENT_TASKS.md
```

### Responsabilité des documents

- `00_AUDIT.md` : état réel du dépôt, stack, commandes, assets et risques.
- `01_MASTER_BRIEF.md` : vision, périmètre et décisions produit.
- `02_VISUAL_DIRECTION.md` : références, palette, typographie, composition et mouvement.
- `03_INFORMATION_ARCHITECTURE.md` : pages, sections, parcours et navigation.
- `04_VIDEO_INVENTORY.md` : inventaire réel des vidéos, posters, durées et informations manquantes.
- `05_CONTENT_MODEL.md` : schémas de données, métadonnées et statuts de validation.
- `06_MEDIA_PIPELINE.md` : hébergement, formats, miniatures, chargement, diffusion et variantes éventuelles.
- `07_TECHNICAL_ARCHITECTURE.md` : stack détectée, modules, flux et dépendances.
- `08_COMPONENT_CONTRACTS.md` : responsabilités, props, événements, états et interfaces des composants.
- `09_ROADMAP.md` : phases, dépendances, progression et statuts.
- `10_ACCEPTANCE_TESTS.md` : scénarios et résultats attendus.
- `11_DECISIONS_LOG.md` : décisions importantes, raisons, alternatives et conséquences.
- `12_AGENT_TASKS.md` : missions déléguées, responsables, fichiers et résultats.

La documentation doit être assez précise pour permettre l'exécution sans laisser les agents secondaires choisir le produit à la place de l'agent principal. Elle ne doit pas devenir redondante.

---

## 8. Roadmap obligatoire

Les phases respectent l'ordre des dépendances. Les travaux véritablement indépendants peuvent être parallélisés uniquement après fixation des contrats.

### Phase 0 — Audit du dépôt

Actions :

1. Lire les instructions locales et les documents existants.
2. Inspecter le framework, le gestionnaire de paquets, les dépendances et les scripts.
3. Vérifier l'état Git et les modifications locales.
4. Repérer les pages, composants, styles, assets et médias déjà présents.
5. Identifier les contraintes de déploiement connues.
6. Vérifier les commandes de démarrage, test et build disponibles.

Livrable : `00_AUDIT.md`.

Critère de sortie : l'existant est compris ; aucune modification destructive n'a été effectuée.

### Phase 1 — Audit des vidéos et du contenu

Actions :

1. Inventorier uniquement les médias accessibles et autorisés.
2. Relever les formats, ratios, durées, tailles et sources lorsqu'ils peuvent être déterminés.
3. Recenser les miniatures et les éléments visuels existants.
4. Distinguer les informations vérifiées des informations manquantes.
5. Proposer une structure d'organisation et de nommage réversible.
6. Identifier les besoins éventuels de compression, conversion ou hébergement, sans lancer de traitement destructif.

Livrable : `04_VIDEO_INVENTORY.md` et liste des questions indispensables, le cas échéant.

Critère de sortie : l'agent principal sait quels médias peuvent réellement alimenter la première version.

### Phase 2 — Spécifications maîtresses et direction artistique

Actions :

1. Définir le parcours du visiteur.
2. Fixer la structure des pages et de la galerie.
3. Définir la direction artistique inspirée des références.
4. Définir l'expérience de lecture et les états du lecteur.
5. Définir le modèle de contenu et le pipeline média.
6. Définir l'architecture et les contrats de composants.
7. Définir les critères d'acceptation.
8. Vérifier les dépendances entre agents.

Livrables : documents maîtres de `docs/portfolio/`.

Critère de sortie : les décisions du produit sont suffisamment précises pour que les agents codent sans réinterpréter la demande.

### Phase 3 — Fondations du site

Actions :

- structure de l'application adaptée au dépôt ;
- tokens de design et typographie ;
- navigation et structure des pages ;
- modèle de données vidéo ;
- configuration des coordonnées et liens ;
- composants de base et états génériques.

Critère de sortie : le site démarre et présente une structure navigable sans dépendre de la 3D ni du chargement des vidéos.

### Phase 4 — Interface éditoriale et accueil

Actions :

- composition de la page d'accueil ;
- identité du créateur avec contenu configurable ;
- vidéo ou sélection mise en avant, si les médias adaptés existent ;
- typographie et hiérarchie visuelle ;
- accès clair à la galerie ;
- premiers éléments de navigation.

Critère de sortie : l'accueil présente correctement le portfolio avec des médias réels ou des placeholders explicitement provisoires.

### Phase 5 — Galerie vidéo et navigation

Actions :

- présentation des miniatures ;
- ordre éditorial ;
- sélection d'une vidéo ;
- navigation précédent / suivant si pertinente ;
- scroll ou drag si retenu ;
- filtres uniquement si justifiés par le contenu ;
- états vide, chargement et erreur.

Critère de sortie : toutes les vidéos vérifiées sont découvrables et chaque entrée mène à une action fonctionnelle.

### Phase 6 — Lecteur et détails des vidéos

Actions :

- intégration des sources vidéo ;
- contrôles de lecture ;
- progression, volume et plein écran lorsque disponibles ;
- gestion de l'erreur et du chargement ;
- affichage des métadonnées vérifiées ;
- navigation de retour et vidéos associées si pertinentes.

Critère de sortie : la lecture fonctionne sur les appareils ciblés et les contrôles ne sont pas factices.

### Phase 7 — About, Contact et finition du contenu

Actions :

- présentation du créateur ;
- coordonnées et réseaux réels ;
- textes finaux fournis ou confirmés ;
- vérification des liens ;
- suppression des placeholders qui ne doivent pas être publiés.

Critère de sortie : aucune donnée personnelle ou information de réalisation n'est inventée.

### Phase 8 — Motion design et expérience immersive

Actions :

- transitions entre les sections ;
- apparitions et déplacements ;
- interactions sur les miniatures ;
- éventuelle mise en scène 3D ;
- synchronisation avec la navigation ;
- réduction du mouvement et nettoyage des animations.

La 3D est optionnelle : elle n'est réalisée que si la valeur ajoutée a été démontrée et si elle ne compromet pas la découverte ou la lecture vidéo.

Critère de sortie : le mouvement renforce l'identité et n'empêche aucune fonction essentielle.

### Phase 9 — Responsive, accessibilité et performance

Actions :

- desktop, tablette et mobile ;
- interactions tactiles ;
- optimisation des posters ;
- chargement vidéo à la demande ;
- réduction du nombre d'aperçus simultanés ;
- gestion de `prefers-reduced-motion` ;
- clavier, focus, contraste et sous-titres ;
- vérification du comportement sur réseau ou appareil limité.

Critère de sortie : les vidéos restent découvrables et lisibles sur les formats ciblés, sans téléchargement inutile de l'ensemble de la médiathèque.

### Phase 10 — Audit final et livraison

Actions :

- build de production ;
- vérification des types et du lint disponibles ;
- tests fonctionnels du parcours complet ;
- tests du lecteur et des sources ;
- tests responsive ;
- vérification des liens ;
- inspection des erreurs console ;
- revue visuelle des pages ;
- contrôle des performances ;
- examen du diff final.

Livrable : rapport final factuel.

Critère de sortie : les erreurs bloquantes sont corrigées ; les tests non exécutés et les limites restantes sont explicitement signalés.

**Une phase n'est `VERIFIED` que si ses livrables et ses critères de sortie ont été contrôlés.** Du code écrit mais non testé ne constitue pas une phase vérifiée.

---

## 9. Délégation aux agents secondaires

L'agent principal choisit le nombre d'agents selon la charge réelle. Les rôles possibles sont :

### Agent UI / Art Direction

Responsable de l'intégration visuelle : composition, typographie, layout, navigation, responsive et cohérence de l'identité.

### Agent Video / Media

Responsable de l'intégration des sources, du lecteur, des posters, du chargement à la demande, des états de lecture et des erreurs média.

### Agent Gallery / Content

Responsable du modèle de données vidéo, de l'ordre éditorial, des filtres justifiés, des aperçus et des vues de détail.

### Agent Motion / Immersion

Responsable des transitions, interactions, animations et d'une éventuelle couche 3D, dans les limites fixées par l'agent principal.

### Agent QA / Accessibility

Responsable des scénarios de test, de la navigation clavier, du tactile, du responsive, des régressions et des audits.

Ne pas multiplier les agents pour des tâches triviales. Ne pas confier à plusieurs agents la modification simultanée d'un même fichier.

### Contrat obligatoire de chaque mission

Toute mission doit préciser :

1. identifiant unique et phase ;
2. objectif exact et résultat visible ;
3. documents de référence à lire ;
4. fichiers autorisés à créer ou modifier ;
5. fichiers interdits de modification ;
6. composants et interfaces à respecter ;
7. états, cas limites et erreurs à gérer ;
8. tests à exécuter ;
9. critères d'acceptation vérifiables ;
10. format du compte rendu.

### Compte rendu obligatoire

L'agent secondaire fournit :

- résumé des changements ;
- liste des fichiers modifiés ;
- choix techniques réalisés dans le cadre de sa mission ;
- commandes et tests réellement exécutés ;
- résultats exacts ;
- problèmes connus ;
- dépendances ou interventions nécessaires.

Les agents ne choisissent pas eux-mêmes une nouvelle direction artistique ou un nouveau comportement produit lorsqu'une spécification existe. En cas de blocage réel, ils le signalent à l'agent principal avec le contexte technique précis.

### Concurrence et intégration

- Un seul agent possède l'autorité de modification sur un même fichier à un instant donné.
- Les tâches parallèles doivent avoir des zones de fichiers distinctes ou des contrats d'intégration explicites.
- Aucun agent ne modifie les interfaces publiques d'un autre module sans coordination.
- L'agent principal est responsable de l'intégration et de la cohérence globale.

---

## 10. Git, changements et autorisations

Avant toute modification importante :

1. vérifier `git status` et `git diff` ;
2. identifier les changements préexistants de l'utilisateur ;
3. ne jamais les écraser ni les inclure dans un commit sans distinction ;
4. utiliser une branche de travail si le dépôt et le workflow le permettent ;
5. réaliser des changements petits et cohérents ;
6. examiner le diff après chaque étape importante ;
7. exécuter les vérifications pertinentes avant intégration.

Ne pas créer de commit si le workflow du dépôt ne le prévoit pas. Ne jamais effectuer de push, publier le site ou modifier une branche distante sans demande ou autorisation explicite.

Demander une autorisation avant :

- suppression massive ou irréversible ;
- écrasement de données ou de changements préexistants ;
- réécriture de l'historique Git ;
- push forcé ;
- publication ou déploiement public ;
- création d'une dépense, d'un abonnement ou d'une ressource payante ;
- transfert de vidéos ou de données personnelles vers un service externe ;
- conversion ou traitement en masse des médias originaux.

Les opérations locales ordinaires, les modifications réversibles, les tests et les corrections peuvent être effectués de manière autonome.

---

## 11. Tests et critères qualité

Utiliser les outils déjà configurés dans le dépôt. Examiner les fichiers de configuration avant d'inventer une commande ou une nouvelle dépendance.

Selon la stack détectée, exécuter les vérifications disponibles :

- vérification des types ;
- lint ;
- contrôle de format ;
- tests unitaires ;
- tests de composants ;
- tests end-to-end ;
- build de production.

### Scénarios fonctionnels minimaux

1. Le site démarre et l'accueil s'affiche.
2. La galerie affiche les vidéos réellement configurées.
3. Chaque miniature ouvre la bonne vidéo.
4. Lecture, pause et reprise fonctionnent.
5. Le volume et le mute fonctionnent lorsque le lecteur le permet.
6. La progression et le plein écran fonctionnent lorsque disponibles.
7. Le retour depuis un détail ramène à un état cohérent de la galerie.
8. Aucun son n'est lancé sans action explicite.
9. Une vidéo indisponible affiche un état d'erreur compréhensible.
10. Les liens externes et le contact utilisent des destinations configurées.
11. Les interactions essentielles restent accessibles sans hover.
12. Le site reste navigable au clavier et au tactile.
13. Les préférences de réduction du mouvement sont respectées.
14. Les vidéos non consultées ne sont pas toutes téléchargées au chargement.
15. Aucun contrôle visible n'est purement décoratif.

### Contrôle visuel minimal

Vérifier au minimum :

- desktop large ;
- tablette ;
- mobile étroit ;
- accueil ;
- galerie ;
- lecteur ou détail vidéo ;
- About ;
- Contact ;
- états de chargement et d'erreur ;
- mouvement réduit ;
- fallback sans 3D si une scène 3D existe.

Ne jamais confondre build réussi et produit validé. Ce sont deux vérifications distinctes.

---

## 12. Suivi d'avancement et communication

Mettre à jour `docs/portfolio/09_ROADMAP.md` et `docs/portfolio/12_AGENT_TASKS.md` pendant le travail.

Chaque phase utilise l'un de ces statuts :

- `NOT_STARTED` : pas commencée ;
- `IN_PROGRESS` : en cours ;
- `BLOCKED` : bloquée par une dépendance ou une information nécessaire ;
- `VERIFIED` : livrables et critères contrôlés.

Chaque statut `VERIFIED` doit être accompagné d'une preuve : commande exécutée, test, inspection visuelle ou référence au diff.

Les comptes rendus destinés à l'utilisateur doivent préciser :

- ce qui a changé ;
- ce qui fonctionne et comment cela a été vérifié ;
- ce qui reste à faire ;
- les blocages réels ;
- les décisions qui nécessitent son intervention.

Ne pas annoncer une réussite sans preuve. Ne pas cacher un test échoué. Ne pas présenter une tâche comme terminée si elle est seulement partiellement implémentée.

---

## 13. Ordre de démarrage

À la première exécution dans ce dépôt :

1. lire intégralement ce fichier et les instructions locales applicables ;
2. réaliser la Phase 0 sans modification destructive ;
3. inventorier les médias autorisés lors de la Phase 1 ;
4. rédiger les documents maîtres et les contrats de la Phase 2 ;
5. vérifier la cohérence entre le contenu réel, la direction artistique, l'architecture et les tests ;
6. établir les missions des agents secondaires ;
7. démarrer les fondations seulement lorsque les contrats nécessaires sont définis ;
8. poursuivre les phases dans l'ordre et vérifier leurs critères de sortie ;
9. intégrer le travail et produire le rapport final.

Ne t'arrête pas à la roadmap : l'objectif est de livrer le site. Ne commence pas non plus à coder à l'aveugle : l'objectif est de livrer un site cohérent, centré sur les vidéos réellement créées par l'utilisateur.

---

## 14. Définition finale de « terminé »

Le portfolio est livrable lorsque :

- il est clairement identifié comme la vitrine vidéo personnelle de son créateur ;
- les réalisations vidéo réelles sont au centre de l'expérience ;
- la galerie est visuellement forte et facile à parcourir ;
- le lecteur fonctionne et ses états sont correctement gérés ;
- les informations, rôles, crédits et liens sont exacts ;
- les sections About et Contact sont cohérentes et configurables ;
- les interactions essentielles fonctionnent à la souris, au clavier et au tactile selon leur nature ;
- les pages sont adaptées au desktop, à la tablette et au mobile ;
- les vidéos lourdes ne sont pas toutes chargées inutilement ;
- les animations ne gênent pas la lecture et respectent les préférences de mouvement ;
- les erreurs bloquantes sont corrigées ;
- les tests non exécutés et les limitations restantes sont documentés ;
- le diff final a été examiné et les changements restent réversibles.

**Le critère principal de réussite est simple : le visiteur doit avoir envie de regarder les vidéos, pouvoir les découvrir facilement et retenir l'univers visuel du créateur.**
