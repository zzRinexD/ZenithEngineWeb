Zenith Engine est un moteur de jeu 3D open source, léger et hautes performances, écrit de zéro en Rust et Vulkan avec un objectif clair : vous permettre de créer des jeux sans vous battre avec le moteur. C'est un logiciel open source sous **licence MIT** : 100 % gratuit, sans royalties, tant pour les projets personnels que commerciaux.

Plutôt que de traîner des décennies d'outils hérités, des menus interminables ou des gigaoctets de dépendances inutiles, Zenith Engine mise sur une architecture propre, directe et prévisible où chaque pièce a un objectif clair.

## Piliers fondamentaux

- **Scène et composants (ECS encapsulé) :** Tout naît vide en tant qu'entité et acquiert une identité par le biais de composants explicites (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). Les entités peuvent avoir une hiérarchie parent-enfant (`Parent`/`Children`) et les noms sont uniques par scène. Le moteur enveloppe `hecs` en interne sans exposer ses types dans l'API publique.
- **Scripting en Lua 5.4 :** Les scripts sont aussi des composants. Pour donner un comportement à une entité, vous ajoutez un composant Script et le pointez vers le fichier `.lua` correspondant. De là, vous pouvez écrire la logique de vos scènes et interfaces rapidement et en toute sécurité, avec une isolation bidirectionnelle entre scripts (`isolation` et `reach`).
- **Rendu Vulkan 1.3 pur :** Graphismes 3D rapides avec ombres dynamiques (jusqu'à 8 lumières, 4 projetant des ombres simultanément : directionnelle, ponctuelle, spot et surfacique), modèles glTF/GLB et pipeline 2D SDF intégré, optimisé pour fonctionner de manière fluide même sur du matériel modeste.
- **Plateformes :** Windows x64 (version 0.9-beta). Linux et Android sont prévus pour de futures versions.









## Installation

Zenith Engine est distribué sous forme de paquet prêt à l'emploi. Vous n'avez besoin d'installer aucun outil de développement ni de compiler quoi que ce soit : il suffit de télécharger, d'extraire et d'exécuter. C'est un logiciel open source sous **licence MIT** (100 % gratuit, sans royalties, pour les projets personnels et commerciaux).

### Étape par étape

1. **Téléchargez le paquet.** Rendez-vous sur [zenithengine.vercel.app](https://zenithengine.vercel.app) (ou sur la page des versions GitHub) et cliquez sur le bouton **Télécharger**. Un fichier `.zip` contenant tout le nécessaire sera téléchargé.
2. **Localisez le fichier.** Ouvrez le dossier où le `.zip` a été enregistré (généralement le dossier Téléchargements).
3. **Extrayez le contenu.** Faites un clic droit sur le fichier `.zip` et choisissez l'option d'extraction (par exemple, « Extraire ici » ou « Extraire vers... »). Un nouveau dossier sera créé avec le contenu du paquet.
4. **Ouvrez le nouveau dossier.** Entrez dans le dossier créé lors de l'extraction.
5. **Exécutez Zenith Engine.** Dans ce dossier, vous trouverez le fichier `Zenith.exe`. Double-cliquez dessus pour ouvrir le moteur.
6. **C'est terminé.** Zenith Engine s'ouvrira et vous pourrez commencer à créer.

> Si Windows affiche un avertissement de sécurité lors de l'exécution, choisissez « Plus d'informations » → « Exécuter quand même ».

## Configuration minimale

- **GPU compatible Vulkan 1.3** (avec un pilote à jour).
- **Windows x64** (version 0.9-beta).

> Le paquet est autonome : aucun runtime supplémentaire ni aucune dépendance externe n'est requis.









Avant de parler du code Lua ou de la physique, il vaut la peine de s'orienter dans la fenêtre de l'éditeur. Voici comment l'interface est organisée, comment déplacer la caméra et ce que fait chaque élément, afin que vous puissiez travailler sans vous perdre.

## Anatomie de l'interface (4 panneaux + barre d'état)

GameDitor répartit fixement la fenêtre en cinq zones : la barre de menu en haut, la Hiérarchie à gauche, les Composants/Inspecteur à droite, le Viewport au centre et l'Explorateur uniquement sous le Viewport. Tout en bas, il y a également une barre d'état.

- **Barre de menu (haut) :** commandes de l'application (Fichier, etc.).
- **Hiérarchie (gauche) :** l'arbre des entités actives dans la scène actuelle. Il permet de suivre les relations parent-enfant, de créer des entités (vide, dossier, caméra, entité UI, Cube, Sphère, Capsule, Plan et Lumière) et de les renommer ou de les supprimer.
- **Explorateur (bas, sous le Viewport) :** véritable explorateur de fichiers pour les dossiers de votre projet (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) et création rapide de prefabs primitifs (Cube, Sphère, Capsule, Plan).
- **Composants / Inspecteur (droite) :** propriétés modifiables de l'entité sélectionnée (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script), avec l'historique complet d'annulation/rétablissement (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (centre) :** la zone de travail en direct, avec des interrupteurs en haut pour basculer la grille, les collisions et l'aperçu de l'interface.

## Interrupteurs d'affichage du Viewport

La barre supérieure du Viewport expose des interrupteurs de visibilité qui sont conservés dans `game.zenproj` :

- **Collisions** — afficher/masquer les gizmos de collider.
- **UI** — afficher/masquer les entités UI.
- **Entités logiques** — afficher/masquer les entités non rendables (logique uniquement).
- **Éclairage** — activer/désactiver l'éclairage de la scène.
- **Grille** — afficher/masquer la grille de travail.

## Console intégrée

Le panneau inférieur alterne entre **Explorateur** et **Console** ; il bascule automatiquement vers la Console à l'entrée en mode Play (F5). La Console comporte deux onglets :

- **Erreurs / Logs :** cartes avec filtres (Tous, Avertissements, Erreurs, Info), champ de recherche, trace d'appel (stack traceback) dépliable et bouton **Ouvrir dans l'éditeur** qui se rend directement à la ligne fautive dans le fichier `.lua`.
- **Terminal :** un véritable terminal système (PowerShell / bash) avec accès direct à l'exécutable CLI `zenith`.

## Navigation et manipulation dans le Viewport

- **Caméra libre :** maintenez `Right-click` au-dessus du Viewport (sans relâcher) pour capturer la caméra. Avec les touches, vous pouvez vous déplacer et changer de point de vue :
  - `W` / `S` : avant / arrière.
  - `A` / `D` : se déplacer à gauche / à droite.
  - `Space` : haut ; `Ctrl` ou `C` : bas.
  - `Shift` : plus rapide.
  - Tandis que le bouton droit est maintenu, faites glisser la souris pour faire pivoter la caméra.

- **Gizmos interactifs :** sur les objets 3D du monde et sur les entités UI 2D à l'écran, les gizmos permettent de déplacer, faire pivoter et mettre à l'échelle. Cliquez sur un gizmo pour agir sur l'objet correspondant.
- **Espace local / global :** l'Inspecteur expose un commutateur Local/Global pour modifier les entités enfants dans l'espace local ou mondial ; les gizmos 3D opèrent dans le même espace.

## Mode Play et test instantané

- **F5 (Play) :** démarre instantanément la physique, l'audio et les scripts Lua dans l'éditeur. Appuyez sur `F6` pour mettre en pause.
- **Esc (Stop) :** arrête la partie et restaure la scène exactement telle qu'elle était avant d'appuyer sur Play.
- **Contrôle du curseur dans le Viewport :** lorsqu'un script appelle `input.set_cursor_locked(true)`, cliquez dans le Viewport pour capturer le curseur et contrôler la caméra du jeu ; appuyez sur `Esc` pour le libérer sans arrêter la simulation. Lorsque le jeu ne verrouille pas le curseur, celui-ci reste libre pour interagir avec l'interface, et vous pouvez toujours maintenir un glisser-clic droit dans le Viewport pour inspecter la scène avec la caméra libre pendant que le jeu s'exécute.
- **Sauvegarde GPU automatique (mode Édition) :** en mode Édition, le Viewport entre en économie automatique de GPU au repos et se rafraîchit instantanément à tout changement dans l'Inspecteur, la Hiérarchie ou via la CLI `zenith`.

## Éditeur de code Lua intégré

Chaque fichier `.lua` du projet (par exemple, ceux des dossiers `scripts/` ou `assets/scripts/`) s'ouvre dans son propre onglet dans la zone centrale, à côté du Viewport.

- **Onglets de code :** l'ouverture d'un `.lua` (double-clic dans l'Explorateur ou via le menu de la Hiérarchie) affiche un onglet avec le nom du fichier et un point s'il contient des modifications non enregistrées. L'onglet se ferme avec son bouton de fermeture.
- **Éditeur intégré :** le texte se modifie au clavier (Tab insère quatre espaces, Entrée conserve l'indentation du bloc) et la coloration syntaxique colore les jetons Lua (fonctions, tables, nombres, etc.).
- **Enregistrement :** `Ctrl+S` enregistre le document dans son chemin de projet, de sorte que le fichier sur le disque soit mis à jour.
- **Synchronisation avec l'Inspecteur (Lua → Inspecteur/Viewport) :** les modifications écrites dans l'éditeur de code intégré ne s'appliquent à l'Inspecteur et à la transformation de l'entité qu'à l'enregistrement du fichier (`Ctrl+S`), ce qui évite les changements accidentels pendant que vous tapez.
- **Synchronisation avec l'Inspecteur (Inspecteur/Gizmo 2D → Lua) :** modifier une variable dans l'Inspecteur ou faire glisser un Gizmo 2D met à jour le fichier `.lua` et l'enregistre automatiquement instantanément.
- **Transformations UI :** si un `.lua` définit des transformations (position, taille et rotation) pour des entités UI 2D, ces littéraux sont réécrits automatiquement lorsque vous modifiez la transformation dans le Viewport ou l'Inspecteur.









Un monde dans Zenith Engine n'est pas un ensemble d'objets épars : tout ce que vous voyez est une entité, et toute entité est fondamentalement un conteneur vide auquel vous ajoutez des composants.

## 1. Le principe de la Single-Entity (ECS)

- Toute entité commence vide dans la scène : il n'y a pas de classe séparée d'« ennemi », de « lumière » ou d'« élément d'UI ». La différence vient des composants qu'elle possède.
- Les composants d'identité sont : `Transform` (position, rotation et échelle locales), `MeshRenderer` (rendu de mesh + matériau), `Light` (lumière directionnelle, ponctuelle, spot ou aire), `Camera` (caméra de scène), `UI` (entité 2D) et `Script` (logique Lua). On peut ajouter un `Collider` (forme de collision) et `Physics` (dynamique de corps rigide) à n'importe quelle entité.
- Sans composants, l'entité existe mais ne fait rien de visible.

## 2. Hiérarchie parent-enfant et héritage

- Les relations sont gérées avec `Parent`/`Children` ; dans l'éditeur elles sont créées en faisant glisser des entités ou en créant la hiérarchie depuis le panneau Hiérarchie.
- Lorsqu'un enfant est parenté à un parent, ses transformations sont interprétées dans l'espace du parent : les enfants suivent automatiquement le mouvement, la rotation et l'échelle du parent.
- La hiérarchie rejette les cycles et le parentage sur soi-même ; `remove_parent` détache l'enfant, et `despawn` détruit récursivement l'entité et ses descendants.
- Les dossiers (entités vides) aident à organiser les grandes scènes et à garder l'arbre lisible.
- Les noms d'entités sont strictement uniques au sein d'une scène : créer ou renommer une entité avec un nom existant est rejeté.
- `Ctrl + D` duplique l'entité sélectionnée (ou le dossier) en conservant son parent/dossier d'origine, avec un nommage intelligent : `Plane` → `Plane 2` → `Plane 3`, et `Player` → `Player (2)` → `Player (3)`.
- Un clic droit sur un dossier propose Renommer et Créer un prefab directement à l'intérieur.

## 3. Les trois espaces de coordonnées

- **Local :** la transformation propre de l'entité (`Transform`).
- **Parental/global :** la composition avec le parent (`Global = parent × local`, dans l'ordre topologique, avec une correction par inverse du parent si nécessaire).
- En résumé : les modifications d'un parent se propagent aux enfants qui le suivent, de sorte que la hiérarchie fait bouger la scène comme un seul bloc.

## 4. Éclairage et caméras de scène

- Les lumières se déclinent en quatre types, sélectionnables par entité : **directionnelle** (lumière infinie de type soleil, sans atténuation, direction -Z dans l'espace local), **ponctuelle** (émet dans toutes les directions depuis sa position, avec une portée), **spot** (cône autour de -Z dans l'espace local, avec angles interne et externe en degrés plus une portée) et **aire** (émetteur carré de côté `size` dans le plan XY local, avec une portée). Chaque lumière a une couleur, une intensité et un indicateur `casts_shadow`. Plusieurs lumières peuvent coexister (jusqu'à 8) et leurs contributions s'additionnent ; les ombres dynamiques fonctionnent simultanément, mais seules les **4 premières lumières marquées `casts_shadow`** projettent une shadow map (les autres éclairent sans ombre).
- Les caméras actives (`Camera`) définissent ce que le joueur voit au démarrage du jeu.
- **Astuce pratique pour les caméras à la première/troisième personne :** placez la `Camera` (ou une entité pivot vide) en **enfant direct** de l'entité du joueur. Elle héritera automatiquement de la position et de la rotation du joueur, ce qui donne une caméra à la première ou à la troisième personne sans écrire aucun script de suivi. Ajustez le décalage local de l'enfant (par exemple `0, 1.6, 0` pour la hauteur des yeux) pour affiner la vue.

## 5. Fichiers de scène (.zen)

- Les scènes sont enregistrées sous forme de texte lisible (JSON) dans `scenes/`, vous pouvez donc éditer le fichier avec n'importe quel éditeur de texte.
- Un projet peut contenir plusieurs scènes, une par fichier.









Après avoir organisé les entités et la hiérarchie, l'étape suivante consiste à donner une forme visuelle à votre monde 3D.

## 1. Primitives intégrées

- **Cube, Sphère, Capsule et Plan :** formes géométriques générées par le moteur à partir du code ; idéales pour prototyper des niveaux en quelques secondes.
- Elles sont créées depuis la Hiérarchie et assignées au composant `MeshRenderer`.

## 2. Import de modèles 3D (glTF / GLB)

- Placez les fichiers `.glb` ou `.gltf` dans `assets/models/`.
- Assignez le modèle au composant `MeshRenderer` d'une entité.
- Un modèle peut contenir plusieurs primitives (meshes) ; toutes sont instanciées dans l'entité.
- Conventions glTF : droitier, `Y` vers le haut, origine UV en haut à gauche.

## 3. Textures et gestion de la VRAM (Texture)

- Appliquez des images (`.png`, `.jpg`) au matériau d'un mesh (son composant `Texture`).
- Les textures embarquées dans un `.glb` sont aussi chargées.
- La gestion des textures se fait par contenu (hash) : si 100 objets partagent la même texture, elle n'est chargée qu'une seule fois en VRAM.
- **Mappage UV avancé :** l'Inspector expose des contrôles UV par texture :
  - **Mode de mappage :** `Repeat` ou `Clamp`.
  - **Tiling (U/V) :** nombre de répétitions sur chaque axe.
  - **Offset (U/V) :** décalage des coordonnées UV.
  - **Rotation UV :** rotation en degrés.
- **Compression GPU automatique :** à l'export, le moteur compresse les textures vers des formats natifs de blocs GPU — **BC1 pour les textures opaques (économie de VRAM ×8)** et **BC3 pour les textures avec transparence (économie de VRAM ×4)**. Les mipmaps sont pré-générés et le résultat est empaqueté en `.ztex` dans `game.zpak`, de sorte que le runtime les charge directement en VRAM sans décompression et avec un démarrage instantané.

## 4. Optimisation visuelle

- Utilisez des tailles de texture raisonnables : les mipmaps sont générés automatiquement à partir de la taille (niveaux de mip par dimension), ce qui maintient un FPS élevé.
- Réutilisez les meshes et modèles identiques (le chargement par clé de contenu déduplique).
- Lumières dynamiques avec ombres (jusqu'à 8 lumières, 4 projetant des ombres en même temps) pour la profondeur sans coût excessif.









Une fois le monde peuplé d'entités, de modèles et de textures, l'étape suivante consiste à leur donner du poids, de la gravité, de la solidité et de la détection de contact.

## 1. Comment fonctionne la physique dans Zenith Engine

- La simulation avance par **pas fixe de 1/60 s**, pilotée par **Rapier 3D**, avec une gravité pointant vers le bas (9,81 m/s²).
- La physique et les colliders sont séparés en deux composants distincts : `Collider` (la forme de collision) et `Physics` (la dynamique du corps rigide).
- Le `Collider` définit la forme ; le composant `Physics` définit comment elle se déplace.

## 2. Le composant Collider (formes de collision)

- **Formes analytiques rapides :** `Box` (cube unitaire), `Sphere` (sphère unitaire), `Capsule` (diamètre 0,5 et hauteur 1,0), `Mesh` (mesh de l'entité, trimesh ou convex hull) et `Plane` (quad fini).
- La taille réelle vient de la multiplication de la forme unitaire par l'échelle du `Transform`.
- **Propriétés clés :** `offset` (déplacement local), `rotation`, `scale` (multiplicateur), `friction`, `restitution` (rebond) et `is_trigger` (zone de détection invisible).
- **Trigger :** détecte le chevauchement sans bloquer le mouvement ; idéal pour les checkpoints, les pièges ou les objectifs.

## 3. Le composant Physics (corps rigides)

- **Trois types de corps :**
  - `Dynamic` : affecté par la gravité et les forces.
  - `Kinematic` : déplacé par le code, pousse les autres sans recevoir.
  - `Static` : immobile (sols et murs).
- **Paramètres physiques :** `mass` (minimum 0,01), `use_gravity`, `pushable` (si faux, un `Dynamic` n'est pas poussé par les autres ; il ne se déplace que par gravité ou scripts) et `freeze_rotation` (verrouillage par axe X/Y/Z, vital pour que la capsule du personnage ne tombe pas de côté).

## 4. Événements de contact en Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` et `on_trigger_exit(other)`.
  - L'argument `other` est une **chaîne** contenant le nom de l'autre entité, pas un objet d'entité complet. Il n'a pas de `.name` ni de `:send()`. Utilisez `world.find(other)` si vous avez besoin d'accéder à l'autre entité.
- Appliquez des forces et des impulsions : `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









Le son du jeu se construit en déclenchant des sons depuis Lua lorsqu'un événement se produit : musique, effets et son 3D spatial lié aux entités.

## 1. La philosophie de l'audio à la demande

- Dans Zenith Engine, pas d'entités audio qui encombrent la Hiérarchie : les sons sont des ressources dans `assets/audio/` (`.wav`, `.ogg`, `.mp3`) déclenchées directement depuis Lua lorsqu'un événement se produit.
- Le moteur gère un mixer, un cache d'échantillons en RAM et un listener ; vous n'avez pas à placer de « haut-parleurs » dans la scène. Les échantillons sont lus une fois depuis le disque et réutilisés, et sans périphérique de sortie le moteur tourne en mode silencieux (pas de panic).
- Le listener suit la `Camera` active de la scène (position et orientation), avec deux oreilles séparées de 0,18 m le long de l'axe droit de la caméra.

## 2. Audio 2D (musique et effets globaux)

- **Lecture unique :** `audio.play(path, volume)` pour les boutons, alertes ou effets sans position.
- **Musique de fond en boucle :** `audio.play_loop(path, volume)` pour une boucle continue.
- `volume` est optionnel (1,0 par défaut) et limité à 0..1.

## 3. Audio 3D spatial (positionnel et lié aux entités)

- **Atténuation par distance :** linéaire, avec volume 1 au listener et 0 à la distance maximale (25 m par défaut).
- **Position fixe :** `audio.play_at(path, position, options)` déclenche un son aux coordonnées du monde.
- **Lié à une entité :** `audio.play_on(path, entity, options)` (lecture unique) et `audio.loop_on(path, entity, options)` (en boucle), idéals pour les moteurs, les torches ou les pas. Le son suit l'entité lorsqu'elle se déplace.
- `options` est une table optionnelle avec `volume` (0..1) et `max_dist` (distance maximale audible).

## 4. Contrôle par canal

- Chaque lecture renvoie un `id` opaque (valide pendant le mode Play) utilisé pour contrôler le canal.
- `audio.pause(id)`, `audio.resume(id)` (conserve la position), `audio.set_volume(id, volume)` et `audio.stop(id)`.
- `audio.stop_all()` interrompt tous les canaux à la fois.
- Pendant la pause globale du mode Play (`F6`), l'audio est aussi mis en pause et reprend lorsque le play reprend.









Chaque composant `Script` d'une entité exécute son propre code Lua 5.4 dans une machine virtuelle indépendante. Ainsi, un fichier `.lua` ne peut pas entrer en collision accidentelle avec un autre, et chacun possède son propre environnement et son propre état.

## 1. Architecture d'exécution

- Chaque `Script` possède sa **propre machine virtuelle Lua 5.4** : zéro collision accidentelle entre les fichiers `.lua`.
- Les scripts ne s'exécutent qu'en **mode Play** (F5) : appuyer sur Échap (Stop) restaure la scène et détruit les machines.

## 2. Flux d'exécution (cycle de vie)

- **`start()`** : appelée une fois au démarrage du mode Play. Idéale pour initialiser l'état.
- **`update(dt)`** : appelée une fois par frame. À utiliser pour le mouvement, l'entrée et la logique de jeu.
- **`fixed_update(dt)`** : appelée à chaque pas fixe de physique (1/60 s). À utiliser pour la physique et le mouvement stable.
- **Événements :** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, plus les événements d'UI (`on_click`, etc.).

## 3. Variables publiques dans l'Inspector

- Les variables publiques d'un script (champs numériques, booléens et chaînes en haut du fichier) sont détectées automatiquement et affichées dans l'Inspector.
- Elles peuvent être réglées depuis l'éditeur sans toucher au code : par exemple `velocidad = 5.0` ou `activo = true`.
- Les modifications s'appliquent en direct pendant le mode Play et sont enregistrées dans l'historique d'annulation/rétablissement.

## 4. Contrôle de l'entité elle-même

- Chaque script a accès à `entity` (son entité) et à ses composants : `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- Également aux namespaces comme `physics`, `input`, `audio`, `world`, `time`, `log` et `game`.
- Pour le catalogue complet des variables et des fonctions, voir les chapitres **Référence des variables** et **Référence des fonctions**.









Dans de nombreux moteurs de jeu, n'importe quel script peut retrouver n'importe quel objet de la scène et modifier ses variables internes sans restriction. Cela semble pratique au début, mais dans les projets moyens et grands cela provoque des bugs silencieux, des dépendances cachées et du code difficile à maintenir. Zenith Engine résout le problème à la racine avec un modèle de sécurité bidirectionnel fondé sur le principe du moindre privilège : tout script démarre complètement isolé, comme une boîte noire, et n'autorise que la communication que vous approuvez explicitement.

## 1. Le modèle à double clé

Pour qu'un Script A (émetteur) interagisse avec un Script B (récepteur), deux conditions indépendantes doivent être remplies :

1. **Permission de sortie (`reach` dans l'émetteur) :** le Script A doit être autorisé à regarder ou agir en dehors de lui-même.
2. **Permission d'entrée (`isolation` dans le récepteur) :** le Script B doit ouvrir sa porte au niveau requis pour cette opération.

Si l'un des deux côtés n'accorde pas la permission, l'opération est rejetée en toute sécurité, sans casser l'exécution du jeu.

## 2. Permissions d'entrée : `isolation(0..4)`

La fonction `isolation(level)` est normalement déclarée dans `start()` du script récepteur et détermine ce que les autres scripts peuvent faire avec lui :

| Niveau | Nom | Ce qu'elle permet aux scripts externes | Usage recommandé |
|---|---|---|---|
| 0 (défaut) | Hermétique | Rien : personne ne peut lire ses variables, lui envoyer des messages ni appeler ses fonctions. | Logique interne critique, contrôleurs de joueur, boutons d'UI qui ne doivent pas être modifiés. |
| 1 | Lecture seule | Permet de lire ses variables publiques depuis l'extérieur (`other.life`), mais bloque toute écriture. | Capteurs, marqueurs de score, barres d'état que les autres scripts n'ont qu'à consulter. |
| 2 | Messagerie | Permet de lire ses variables et de recevoir des ordres découplés via `entity:send(message, data)` dans `on_message`. | Portes, ennemis, panneaux d'UI ou systèmes qui réagissent aux événements sans exposer leurs variables internes. |
| 3 | Invocation publique | Permet tout ce qui précède plus d'appeler directement les fonctions publiques du script (`other:activate()`), tout en bloquant les écritures directes de variables. | Gestionnaires audio, interrupteurs, systèmes avec une API de méthodes contrôlée. |
| 4 | Ouvert (lecture/écriture) | Accès total : lecture et écriture directes des variables, messagerie et appels de fonction. | Outils de débogage, prototypage rapide ou composants auxiliaires entièrement de confiance. |

> Si un script n'appelle pas `isolation(...)`, son niveau par défaut est toujours `0` (Hermétique).

## 3. Permissions de sortie : `reach(0..2)`

La fonction `reach(level)` est déclarée dans le script émetteur et définit sa portée vers le reste de la scène :

| Niveau | Nom | Comportement envers les autres entités | Usage recommandé |
|---|---|---|---|
| 0 (défaut) | Local | Ne peut opérer que sur sa propre entité. Toute tentative d'accéder à des scripts externes est refusée. | Scripts autonomes (rotation de pièce, plateformes mobiles, effets visuels). |
| 1 | Respectueux | Peut trouver des entités (`world.find`), lire des scripts, envoyer des messages et appeler des fonctions, en respectant toujours l'`isolation` de chaque destination. | La grande majorité des scripts de jeu (joueur, armes, boutons d'UI, déclencheurs). |
| 2 | Souverain | Ignore les restrictions d'`isolation` des scripts de destination, avec accès total à n'importe quelle entité de la scène. | Contrôleurs maîtres de jeu, cinématiques ou outils de débogage. |

## 4. Tableau de compatibilité (émetteur vs. récepteur)

Ce tableau montre ce qui se passe lorsqu'un script avec `reach` tente d'interagir avec un autre script selon son `isolation` :

| Action demandée par l'émetteur | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + tout `iso` |
|---|---|---|---|---|---|---|---|
| Obtenir la référence (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Lire une variable publique | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Envoyer un message (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Appeler une fonction publique | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Écrire une variable directement | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Exemples pratiques

### Exemple A : communication sûre par fonctions (`isolation(3)` + `reach(1)`)

Un gestionnaire de musique qui laisse d'autres scripts l'interrompre, mais sans laisser personne modifier son volume interne par accident :

```lua
-- File: music_manager.lua (attached to the "Music" entity)
isolation(3) -- Allows reading variables, receiving messages and calling public functions

volume = 0.8
local channel_id = nil

function start()
    channel_id = audio.play_loop("assets/audio/theme.ogg", volume)
end

function stop_music()
    if channel_id ~= nil then
        audio.stop(channel_id)
        channel_id = nil
    end
end
```

Un bouton d'UI demande d'interrompre la musique proprement et de manière contrôlée :

```lua
-- File: mute_button.lua (attached to a UI Entity)
isolation(0) -- Nobody external can alter this button
reach(1)     -- Can interact with the world respecting permissions

function on_click()
    local entity = world.find("Music")
    if entity ~= nil then
        local music = entity:get_script("music_manager.lua")
        if music ~= nil then
            music:stop_music() -- Allowed because music_manager has isolation(3)
        end
    end
end
```

### Exemple B : découplage total par messages (`isolation(2)`)

Lorsque vous ne voulez pas que l'émetteur connaisse même le nom du fichier `.lua` de la destination, utilisez `send(message, data)` avec `isolation(2)` :

```lua
-- File: door.lua (Receiver)
isolation(2) -- Only accepts reading and messages

function on_message(message, data)
    if message == "open" then
        entity.position.y = entity.position.y + 3.0
        log.info("Door opened by: " .. tostring(data))
    end
end
```

```lua
-- File: lever.lua (Emitter)
reach(1)

function on_trigger(other_entity)
    local door = world.find("MainDoor")
    if door ~= nil then
        door:send("open", "LeverNorth")
    end
end
```

## 6. Bonnes pratiques

- Commencez toujours avec `isolation(0)` et `reach(0)` : n'augmentez le niveau que lorsqu'une interaction réelle en a besoin.
- Préférez `isolation(2)` ou `isolation(3)` à `isolation(4)` : exposer des messages ou des fonctions plutôt que des écritures directes (`isolation(4)`) garantit que le script lui-même valide toute modification de son état interne.
- Réservez `reach(2)` aux systèmes globaux : utilisez-le uniquement dans les gestionnaires de niveau, les cinématiques ou les outils de débogage.









Dans Zenith Engine, les interfaces utilisateur suivent exactement la même philosophie que le reste du moteur : pas de types rigides ni de widgets préfabriqués comme « Bouton », « Barre de vie » ou « Panneau » cachant du code magique en dessous. À la place, une interface se construit en combinant des UI Entities (UI + Transform2D) avec un script Lua où vous déclarez son apparence visuelle, son ancrage réactif et son comportement lors des clics, des touches ou du focus.

## 1. Comment créer votre premier élément d'UI

1. Dans le panneau Hiérarchie, cliquez sur créer une entité et sélectionnez **UI Entity** (ou ajoutez les composants UI et Transform2D à une entité vide).
   - Note : une entité d'UI est strictement 2D et ne peut pas être mélangée avec des composants 3D comme Mesh, Collider ou Physics.
2. Dans l'Inspector (ou en faisant glisser directement le Gizmo 2D dans le Viewport), ajustez sa position (X, Y), sa taille (Width, Height) et sa rotation.
3. Attachez un composant Script avec un fichier `.lua` où vous définissez ses propriétés visuelles et ses événements.

## 2. Exemple complet : construire un bouton interactif de zéro

Pour qu'un rectangle se comporte comme un bouton qui change de couleur au survol et exécute une action au clic, il suffit de déclarer ses propriétés et ses événements en Lua :

```lua
isolation(0)
reach(0)

-- 1. Position and size (bidirectionally synced with the 2D Gizmo)
position = { 100.0, 100.0 }
size     = { 220.0, 60.0 }
rotation = 0.0

-- 2. Visual appearance (rounded SDF panel + centered text)
visible = true
enabled = true

-- Colors accept either indexed tables `{ r, g, b, a }` or named tables `{ r = ..., g = ..., b = ..., a = ... }`, values 0..1:
background_color = { 0.14, 0.18, 0.28, 0.95 }
border_color     = { 0.35, 0.55, 0.95, 1.0 }
border_width     = 2.0
corner_radius    = 12.0

text             = "Play"
font_size        = 20
color            = { r = 1, g = 1, b = 1, a = 1 }
alignment        = "center"

-- 3. Interaction events
function on_hover_enter()
    ui.background_color = { r = 0.22, g = 0.30, b = 0.48, a = 0.98 }
end

function on_hover_exit()
    ui.background_color = { 0.14, 0.18, 0.28, 0.95 }
end

function on_click()
    log.info("Button pressed!")
end
```

> À l'intérieur des gestionnaires d'événement (`on_hover_enter`, `on_click`, etc.) utilisez le préfixe `ui.` (`ui.background_color = ...`). Dans l'en-tête du script (hors des fonctions) déclarez-les sans préfixe (`background_color = { ... }`).

> Les tables indexées `{ r, g, b, a }` et nommées `{ r = ..., g = ..., b = ..., a = ... }` sont toutes deux valides ; les canaux manquants prennent la valeur par défaut `0` (ou `1` pour `a`).

## 3. Présence : Incidental (HUD) vs Diégétique (monde 3D)

Dans le composant UI, vous pouvez choisir comment et où l'interface existe :

- **Incidental (par défaut) :** interface projetée directement à l'écran (HUD, menus, marqueurs de vie, inventaire).
  - Reste active et interactive même en mettant le monde 3D en pause avec `F6`.
  - A la priorité maximale pour recevoir les clics de souris.
- **Diégétique :** interface projetée comme un plan réel à l'intérieur du monde 3D (XY, XZ ou ZY), idéale pour les écrans d'ordinateur, les panneaux, les tableaux de bord ou les indicateurs sur des objets.
  - Peut être un enfant d'une entité 3D pour suivre sa position dans le monde.
  - Est occluse par les murs et les objets 3D, répond aux clics via le raycasting 3D et gèle avec le monde lors de la pause avec `F6`.

## 4. Couches, hiérarchie et clipping (`clip_children`)

- **Couches (`layer`) :** définit l'ordre macro de dessin et d'interaction (1..∞). Un élément avec `layer = 2` est toujours dessiné au-dessus et capture les clics avant un élément avec `layer = 1`. À couche égale, celui qui est le plus bas dans la Hiérarchie l'emporte.
- **Conteneurs et clipping (`clip_children = true`) :** si vous faites d'une UI entity un enfant d'une autre et activez `clip_children = true` sur le parent, tout ce qui déborde du rectangle du parent est rogné à la fois visuellement et pour les clics (idéal pour les listes défilables).

## 5. Design réactif (`anchor` et `dock`) et clavier

- **Ancrages (`anchor`) :** garde l'élément épinglé à un point relatif de la fenêtre ou du conteneur lorsque la résolution change (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"`, etc.).
- **Ancrage aux bords (`dock`) :** ajuste automatiquement l'élément sur un bord (`"top"`, `"bottom"`, `"left"`, `"right"`) ou remplit tout le conteneur (`"fill"`).
- **Navigation au clavier :** activez `tab_stop = true` et assignez `tab_index` pour parcourir vos contrôles avec Tab / Shift+Tab (déclenchant `on_focus()` et `on_blur()`) et les activer avec Entrée ou Espace (déclenchant `on_click()`).

## 6. Contrôles rapides dans le Viewport

- **Toggle global « Show UI » :** dans la barre supérieure du Viewport, vous pouvez masquer ou afficher l'aperçu de toute l'UI pendant l'édition de la scène 3D.
- **Visibilité individuelle (Show in Viewport) :** chaque composant d'UI a sa propre case à cocher pour le masquer dans l'éditeur sans affecter son apparence pendant le jeu.









Ce chapitre est le catalogue complet des fonctions et des variables que vous pouvez utiliser depuis les scripts Lua de Zenith Engine. Chaque entrée indique ce qu'elle fait et un exemple minimal d'utilisation.

## Cycle de vie

| Fonction | Description | Exemple |
|---|---|---|
| `start()` | Appelée une fois au démarrage du mode Play. Idéale pour initialiser l'état. | `function start() isolation(2) end` |
| `on_hover_enter()` | Appelée lorsque le curseur entre dans l'entité (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Appelée lorsque le curseur quitte l'entité (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Appelée lorsque l'entité est pressée (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Appelée lorsque l'entité est relâchée (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Appelée lorsque l'entité est cliquée (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Appelée lorsque l'entité reçoit le focus (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Appelée lorsque l'entité perd le focus (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Appelée une fois par frame. À utiliser pour le mouvement, l'entrée et la logique de jeu. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Appelée à chaque pas fixe de physique (1/60 s). À utiliser pour la physique et le mouvement stable. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Appelée lorsqu'un contact solide commence. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | Appelée lorsqu'un contact solide se termine. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | Appelée à l'entrée dans un déclencheur. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | Appelée à la sortie d'un déclencheur. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | Appelée à la réception de `entity:send(message, data)`. | `function on_message(message, data) if message == "open" then ... end end` |

## Sécurité

| Fonction | Description | Exemple |
|---|---|---|
| `isolation(0..4)` | Définit le niveau d'entrée : 0 hermétique (par défaut), 4 ouvert. | `isolation(2)` |
| `reach(0..2)` | Définit le niveau de sortie : 0 n'interagit pas, 1 respecte l'isolation de la destination, 2 l'ignore. | `reach(1)` |

## Entité (`entity`)

| Fonction / propriété | Description | Exemple |
|---|---|---|
| `entity.position` | Position de l'entité (tableau `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotation de l'entité (tableau `{x, y, z}` en degrés). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Échelle de l'entité (tableau `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Obtient une référence à un autre script (sous réserve d'isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Envoie un message découplé à une autre entité. | `entity:send("open", "Lever")` |

## Physique (`physics`)

| Fonction | Description | Exemple |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Définit la vitesse linéaire. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Renvoie la vitesse actuelle. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Applique une impulsion instantanée. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Applique une force continue. | `physics.apply_force(0, 0, 10)` |

## Audio (`audio`)

| Fonction | Description | Exemple |
|---|---|---|
| `audio.play(path[, volume])` | Lit une fois (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | Boucle (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | Lit à une position fixe du monde (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | Lit une fois lié à une entité (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | Boucle liée à une entité (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Met un canal en pause (conserve la position). | `audio.pause(channel_id)` |
| `audio.resume(id)` | Reprend un canal en pause. | `audio.resume(channel_id)` |
| `audio.stop(id)` | Arrête un canal. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | Change le volume en direct (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | Arrête tous les canaux. | `audio.stop_all()` |

## Entrée (`input`)

| Fonction | Description | Exemple |
|---|---|---|
| `input.is_key_down(key)` | La touche est-elle enfoncée maintenant ? Touches valides : lettres/chiffres uniques (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | La touche a-t-elle été pressée ce frame ? Mêmes touches valides que `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Axe de mouvement (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Déplacement de la souris depuis la dernière frame. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | Le bouton de souris est-il enfoncé ? Boutons valides : `"left"` (par défaut), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Verrouille le curseur au centre de la fenêtre (`true`, masqué par défaut) ou le libère (`false`). Idéal pour les caméras orbitales ou FPS. Dans l'éditeur, mettre en pause avec F6 ou arrêter avec Échap libère le curseur automatiquement. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Renvoie `true` si le curseur est actuellement capturé. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Affiche (`true`) ou masque (`false`) explicitement le pointeur système. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Renvoie `true` si le pointeur système est visible. | `local vis = input.is_cursor_visible()` |

## Monde (`world`)

| Fonction | Description | Exemple |
|---|---|---|
| `world.find(name)` | Trouve une entité par son nom ; renvoie l'entité ou `nil`. | `local door = world.find("MainDoor")` |

## Variables déclaratives d'UI (déclarées sans le préfixe `ui.` dans l'en-tête du script)

Ces variables sont déclarées au niveau supérieur du fichier `.lua` (hors des fonctions) **sans** le préfixe `ui.`, par exemple `background_color = { r = 0.14, ... }`. Dans les fonctions, elles sont lues/écrites avec le préfixe `ui.`, par exemple `ui.background_color`. Elles sont synchronisées avec l'Inspector.

| Variable (en-tête) | Accédée dans les fonctions | Description |
|---|---|---|
| `visible` | `ui.visible` | Afficher/masquer l'élément. |
| `enabled` | `ui.enabled` | Si l'élément reçoit l'entrée. |
| `position` | `ui.position` | Position `{ x, y }` en pixels. |
| `size` | `ui.size` | Taille `{ width, height }` en pixels. |
| `rotation` | `ui.rotation` | Rotation en degrés. |
| `layer` | `ui.layer` | Ordre de dessin/d'interaction (1..∞). |
| `clip_children` | `ui.clip_children` | Rognage du débordement des éléments enfants. |
| `background_color` | `ui.background_color` | Fond RGBA `{ r, g, b, a }` ou `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Bordure RGBA. |
| `border_width` | `ui.border_width` | Épaisseur de la bordure en pixels. |
| `corner_radius` | `ui.corner_radius` | Rayon d'arrondi des coins en pixels. |
| `text` | `ui.text` | Contenu du texte. |
| `font_size` | `ui.font_size` | Taille de la police en pixels. |
| `color` | `ui.color` | Couleur du texte RGBA. |
| `alignment` | `ui.alignment` | Alignement du texte (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Nom du point d'ancrage (`"top_left"`, `"center"`, ...) ou tableau `{ x, y }`. |
| `dock` | `ui.dock` | Bord d'ancrage (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Si l'élément peut recevoir le focus par Tab. |
| `tab_index` | `ui.tab_index` | Ordre de navigation par Tab. |
| `presence` | `ui.presence` | Présence de l'élément d'UI (`"Incidental"` HUD ou `"Diegetic"` monde 3D). |
| `text_key` | `ui.text_key` | Clé de texte localisable. |
| `texture` | `ui.texture` | Chemin de la texture. |
| `tint_color` | `ui.tint_color` | Couleur de teinte (r, g, b, a). |

> Dans l'en-tête du script (hors des fonctions) déclarez-les sans le préfixe `ui.` : `background_color = { r = 0.14, ... }`. Dans les gestionnaires d'événement (`on_hover_enter`, `on_click`, etc.) lisez/écrivez avec le préfixe `ui.` : `ui.background_color = { ... }`. Depuis une autre entité utilisez `entity.ui.background_color`.

## Log (`log`)

| Fonction | Description | Exemple |
|---|---|---|
| `log.info(text)` | Message d'information. | `log.info("Hello")` |
| `log.warn(text)` | Avertissement. | `log.warn("Caution")` |
| `log.error(text)` | Erreur. | `log.error("Failure")` |

## Jeu (`game`)

| Fonction | Description | Exemple |
|---|---|---|
| `game.quit()` | Demande à l'éditeur d'arrêter le mode Play. | `game.quit()` |









Ce chapitre est le catalogue complet des variables et des propriétés que vous pouvez lire et modifier depuis les scripts Lua de Zenith Engine. Chaque entrée indique ce qu'elle est et un exemple minimal d'utilisation.

## Entité (`entity`)

Les vecteurs (`position`, `rotation`, `scale`) sont des tableaux Lua `{x, y, z}` ; il n'existe pas de type global `Vec3`. Vous pouvez assigner le tableau complet ou modifier chaque axe individuellement.

| Variable / propriété | Description | Exemple |
|---|---|---|
| `entity.name` | Nom de l'entité (lecture/écriture). | `entity.name = "Player"` |
| `entity.id` | Identifiant unique. | `local id = entity.id` |
| `entity.position` | Position (lecture/écriture). Supporte le tableau complet `{x, y, z}` et la modification par axe. | `entity.position = { x = 0, y = 5, z = 0 }` ou `entity.position.y = 5` |
| `entity.rotation` | Rotation (lecture/écriture). Supporte le tableau complet `{x, y, z}` et la modification par axe. | `entity.rotation = { x = 0, y = 90, z = 0 }` ou `entity.rotation.y = 90` |
| `entity.scale` | Échelle (lecture/écriture). Supporte le tableau complet `{x, y, z}` et la modification par axe. | `entity.scale = { x = 2, y = 2, z = 2 }` ou `entity.scale.x = 2` |
| `entity.world_position` | Position dans l'espace du monde (lecture/écriture). Supporte le tableau complet `{x, y, z}` et la modification par axe. | `entity.world_position = { x = 0, y = 5, z = 0 }` ou `entity.world_position.y = 5` |
| `entity.world_rotation` | Rotation dans l'espace du monde en degrés (lecture/écriture). Supporte le tableau complet `{x, y, z}` et la modification par axe. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` ou `entity.world_rotation.y = 90` |
| `entity.world_scale` | Échelle dans l'espace du monde (lecture seule). | `local s = entity.world_scale` |
| `entity.forward` | Vecteur de direction forward normalisé (lecture seule). | `local f = entity.forward` |
| `entity.right` | Vecteur de direction right normalisé (lecture seule). | `local r = entity.right` |
| `entity.up` | Vecteur de direction up normalisé (lecture seule). | `local u = entity.up` |
| `entity.collider` | Sous-tableau du composant Collider (lecture/écriture). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Forme de collision (chaîne). Valeurs valides : `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Coefficient de frottement (nombre). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Rebond (0 = pas de rebond, 1 = rebond parfait). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Si le collider est un déclencheur (détecte le chevauchement sans bloquer). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Décalage local `{ x, y, z }` relatif au Transform de l'entité. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Rotation locale `[x, y, z]` en degrés (Euler, ordre YXZ). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Multiplicateur d'échelle locale `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Marge vide autour du collider (mètres). Par défaut 0,01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Sous-tableau du composant Light. Expose `color`, `intensity` et `range` (range s'applique aux lumières point, spot et area). | `entity.light.intensity = 2.0` |
| `entity.physics` | Sous-tableau du composant Physics. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Type de corps (chaîne). Valeurs valides : `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Masse en kg (minimum 0,01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Si la gravité s'applique (booléen). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Si d'autres corps peuvent pousser celui-ci (booléen). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Verrouillage de la rotation par axe `[x, y, z]` (tableau de booléens). | `entity.physics.freeze_rotation = { false, true, false }` |

## Temps (`time`)

| Variable / propriété | Description | Exemple |
|---|---|---|
| `time.delta` | Delta de frame en secondes. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Temps accumulé depuis le démarrage du mode Play. | `log.info(tostring(time.elapsed))` |

## Texture (`entity.texture`)

| Variable / propriété | Description | Exemple |
|---|---|---|
| `entity.texture.wrap_mode` | Mode de mappage de la texture (chaîne). Valeurs valides : `"repeat"` et `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | Tiling UV (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | Offset UV (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | Rotation UV en degrés (nombre). | `entity.texture.uv_rotation = 45` |

Scroll UV animé dans `update(dt)` :

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Variable / propriété | Description | Exemple |
|---|---|---|
| `entity.ui.presence` | Présence de l'élément d'UI (chaîne). Valeurs valides : `"Incidental"` (HUD) et `"Diegetic"` (monde 3D). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Texte affiché (chaîne). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | Clé de texte localisable (chaîne). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Chemin de la texture (chaîne). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | Alignement du texte (chaîne). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Couche de rendu (nombre). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Visibilité (booléen). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Activé (booléen). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Couleur de fond (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Couleur de bordure (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Couleur de teinte (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Couleur principale (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Largeur de la bordure (nombre). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Rayon des coins (nombre). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Taille de la police (nombre). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Variable / propriété | Description | Exemple |
|---|---|---|
| `entity.transform2d.position` | Position 2D (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | Taille 2D (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotation en degrés (nombre). | `entity.transform2d.rotation = 45` |

> Les variables déclaratives d'UI (`visible`, `background_color`, `text`, etc.) sont déclarées sans le préfixe `entity.ui.` dans l'en-tête d'un script d'UI et sont documentées dans le chapitre **Référence des fonctions Lua** (`## Variables declarativas de UI`).









Une fois votre jeu fonctionnel en mode Play dans l'éditeur, le transformer en exécutable autonome pour la distribution ne prend que quelques secondes.

## 1. Comment exporter votre projet

1. Ouvrez votre projet dans l'éditeur visuel (`Zenith.exe`, GameDitor).
2. Dans la barre supérieure, allez dans **File → Export…**.
3. Choisissez un dossier de destination propre et confirmez l'export.

**Export instantané :** si vous avez `gn-runtime.exe` à côté de l'exécutable de l'éditeur (inclus par défaut dans les téléchargements officiels), l'export copie le runtime précompilé et empaquette vos scènes et vos assets en moins d'une seconde, sans avoir besoin de Rust ni de compilateurs installés sur votre machine.

## 1.1 Configuration du jeu (zen.config)

Cliquez sur l'**icône d'engrenage** dans l'éditeur pour ouvrir le panneau de configuration du jeu (`zen.config`) :

- **Nom de l'exécutable** (`.exe`).
- **Titre de la fenêtre**.
- **Icône** (`.ico`).
- **Mode de fenêtre :** `Windowed`, `Maximized`, `BorderlessFullscreen` ou `Fullscreen`.
- **Résolution** et **scène de départ**.

## 1.2 Assistant d'export

Le nouvel **assistant d'export** vous permet de :

- **Sélectionner les scènes** à inclure dans l'export.
- Choisir le mode d'empaquetage :
  - **Paquet binaire** (`game.zpak`) — par défaut, empacquette tout dans un seul binaire.
  - **Dossier ouvert** — conserve `scenes/` et `assets/` sous forme de fichiers libres (utile pour les mods).

## 1.3 Outil en ligne de commande `zenith`

Un outil en ligne de commande (`zenith`) est fourni avec l'éditeur pour le scripting et l'automatisation :

- `zenith create` — crée une nouvelle entité.
- `zenith move` — déplace une entité.
- `zenith rotate` — fait tourner une entité.
- `zenith scale` — met à l'échelle une entité.
- `zenith list` — liste les entités d'une scène.
- `zenith inspect` — inspecte une entité ou un composant.

## 2. Structure du jeu exporté

Dans le dossier de destination, une structure propre est générée, prête à être compressée en `.zip` et partagée :

```text
MyGameExported/
├─ MyGame.exe          # Standalone executable based on gn-runtime
├─ game.zenproj        # Game configuration (window title, starting scene)
├─ scenes/
│  └─ main.zen         # Game scenes
└─ assets/
   ├─ models/          # 3D models (.glb / .gltf)
   ├─ textures/        # Textures (.png / .jpg)
   ├─ audio/           # Sounds and music
   └─ scripts/         # Lua scripts of the game
```

## 3. Distribution et support des mods

- **Pas de dépendances externes :** l'utilisateur final n'a qu'à double-cliquer sur `MyGame.exe` sur n'importe quel PC compatible Vulkan 1.3 (aucun installateur supplémentaire).
- **Compression automatique des textures :** les textures sont pré-compressées en BC1 (opaques, économie de VRAM ×8) ou BC3 (transparentes, économie de VRAM ×4) et empaquetées en `.ztex` dans `game.zpak`, de sorte que le jeu exporté démarre instantanément et utilise bien moins de mémoire vidéo.
- **Compatible mods :** garder `scenes/` et `assets/` dans des dossiers standards à côté de l'exécutable permet à la communauté de modifier les niveaux, les textures ou les scripts Lua facilement si vous choisissez de l'autoriser.
- **Titre de la fenêtre :** lors de l'export, le titre de la fenêtre de l'exécutable prend automatiquement le nom de la scène de départ (au lieu du nom interne du projet de développement).
- **Interactions natives dans `gn-runtime` :** toutes les interactions de la souris, l'UI 2D/3D et la capture du curseur fonctionnent nativement dans le runtime exporté.