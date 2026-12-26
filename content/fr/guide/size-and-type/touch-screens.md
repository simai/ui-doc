---
title: "Écrans tactiles"
description: "Adaptez le contenu à la largeur disponible et les interactions au type de pointeur. Prévoyez les gestes, des actions visibles et des cibles tactiles de 44 px."
---

# Écrans tactiles

Les téléphones et les tablettes soulèvent deux questions de conception distinctes : ce qui correspond à l'espace disponible et comment une personne interagit avec un doigt. Le framework leur répond avec une classification de mise en page partagée, une classification de pointeur et des règles de geste cohérentes.

## Mise en page et pointeur

- **Layout** décrit la largeur disponible pour le composant. Une mise en page `phone` est plus étroite que 600 px. Une mise en page `desktop` commence à 600 px. Mesurez le contenant de taille de l'ancêtre le plus proche (un ancêtre avec `container-type`), ou la page si elle n'y est pas. La mise en page détermine **ce que le composant montre**.
- **Pointer** décrit le périphérique d'entrée. Le pointeur est `coarse` lorsque la page a un pointeur tactile et pas de pointeur fin comme une souris ou un trackpad. Sinon, c'est `fine`. Le type Pointer détermine quels gestes fonctionnent et comment l'interface expose les actions hover.

Une tablette avec un clavier peut avoir un pointeur grossier dans une disposition de bureau. Une fenêtre de bureau étroite peut avoir un pointeur fine dans une disposition de téléphone. Lisez les deux valeurs de [`SF.device`](/fr/guide/functions/screen/device/) dans Core afin que les composants utilisent les mêmes mesures.

## Éléments propres au mobile ou à l’ordinateur

Un élément tel qu'un paramètre, un élément de menu, un onglet ou une colonne peut déclarer `devices: ["phone"]` ou `devices: ["desktop"]`. Dans l'autre layout, l'élément est **hidden** et conserve sa valeur. Désactiver un élément et expliquer pourquoi lorsqu'il appartient à la layout actuelle mais est temporairement indisponible.

Un composant peut marquer ses propres éléments spécifiques à la mise en page, comme un paramètre qui s'applique uniquement à une table. La déclaration de l'auteur de la page a priorité : le composant fournit une valeur par défaut uniquement pour les éléments sans `devices`. [Paramètres](/fr/smart/navigation/settings/#téléphone-et-ordinateur) (`sf-settings`) lit ces déclarations. Les éléments du menu de contexte, les onglets et les actions de liste apparaissent dans toutes les mises en page.

Configurer les colonnes de bureau et de téléphone dans **une liste commandée**. Utilisez la case à cocher de chaque colonne pour le bureau et son commutateur. Les deux mises en page partagent la commande, sans onglets de bureau et de téléphone séparés.

## Gestes

Un geste est un raccourci. Fournissez un contrôle visible qui effectue la même action dans un seul tap :

| Gestion | Alternative visible |
|:---|:---|
| glisser entre les sections | onglet de section |
| Baisse un tiroir. | Fermer (×) bouton ou bouton sur la poignée du tiroir |
| Appui prolongé | Sélectionner ou plus () |
| Faites glisser | Allez vers... |
| Pince | Zoom (+) et zoom out (−) |

Le framework soutient ces gestes :

- Tape.
- Presse longue pour 500 ms, la même durée utilisée pour une pointe d'outils.
- Tournez horizontalement entre pairs, comme les sections d'enregistrement, les colonnes de planches ou les images de galeries.
- Faites glisser sur une poignée de tiroir ou sur un en-tête pour la rejeter, ou vers le bord pour fermer un panneau latéral à plein écran.

Les lignes de liste ne supportent pas les actions de glissement. Laisser les gestes commençant à l'écran vers l'action arrière du système. Les gestes de pincement s'appliquent uniquement aux images et aux cartes.

## Appui prolongé

Dans une vue à sélection multiple, un appui prolongé active le mode de sélection et sélectionne l’élément. Touchez ensuite un élément pour le sélectionner ou le désélectionner. Chaque élément affiche une case à cocher. La barre d’actions indique le nombre d’éléments sélectionnés et les actions disponibles. Fermer (×) ou `Escape` quitte ce mode. Le bouton visible « Sélectionner » permet également d’y entrer. Dans une vue sans sélection, l’appui prolongé ouvre le menu des actions supplémentaires (⋯) de l’élément.

Supprimez le menu contextuel de longue pression du navigateur pendant que l'utilisateur détient un élément, mais conservez-le dans les champs d'entrée. Core gère le timing avec [`SF.longPress`](/fr/guide/functions/screen/long-press/). Annoncez la sélection résultante pour les lecteurs d'écran, par exemple.

## Actions accessibles sans survol

Lorsque le pointeur est grossier, les contrôles sont normalement révélées sur le hover, comme les cases à cocher, les poignées de glisser et les boutons Plus, restent visibles ou apparaissent en mode de sélection.

## Conflits entre gestes

- Ne démarrez pas un glissement sur un bouton, un champ d'entrée, un curseur ou une région qui défile le long du même axe. Continuez à défiler dans cette région à sa limite avec `overscroll-behavior: contain`.
- Évitez d’imbriquer des gestes de balayage sur un même axe.
- Donnez la priorité au défilement vertical des pages jusqu'à ce que le mouvement soit clairement horizontal.
- Avec `prefers-reduced-motion: reduce`, les changements de page et les tiroirs se déplacent sans animation. Les gestes fonctionnent toujours.

## Cibles tactiles de 44 px

Pour les pointeurs grossiers, la cible tactile standard est au moins 44 × 44 px (`--sf-hit--touch`). La taille visuelle suit le [échelle de taille](/fr/guide/size-and-type/size-ladder/). Expandez la zone de frappe comme décrit ci-dessous. Les pointeurs fins conservent la géométrie habituelle.

- **Éléments contigus en ligne ou en colonne.** Les lignes de paramètres, entrées de menu, lignes de liste et onglets font au moins 44 px de haut, quelle que soit leur taille ou leur apparence. Si deux lignes se touchent, étendre une cible de 44 px au-delà d’une ligne de 28 px intercepterait les appuis destinés à sa voisine. La taille du composant continue de déterminer le corps du texte, l’espacement intérieur et le soulignement de l’onglet.
- **Contrôles isolés.** Une case à cocher sans libellé, un interrupteur, un bouton radio ou un bouton-icône garde sa taille visuelle. Sur chaque axe où le contrôle mesure moins de 44 px, une cible invisible s’étend jusqu’à 44 px. Placée derrière les éléments voisins, elle ne capte les appuis que dans l’espace libre autour du contrôle. Les cases et le texte voisins conservent leurs propres cibles.
- **Commandes autonomes avec des centres séparés de moins de 44 px.** Augmenter la distance entre eux.
- **Contrôles sans zone de frappe supplémentaire.** Un contrôle étiqueté utilise toute sa ligne. Les boutons à l'intérieur des onglets et des lignes de réglages bénéficient de la taille accrue de la ligne. Les boutons de suppression des balises ont leur propre cible de 24 px, et les boutons d'en-tête du panneau latéral ont leur propre cible de 44 px.

Core fournit automatiquement cette règle dans les styles de composants.

## Valeurs

| Mesure | Source | Valeur |
|:---|:---|:---|
| Seuil en dessous duquel la mise en page est `phone` | `SF.device.PHONE_BELOW` | 600 px |
| Appui prolongé | `SF.longPress.ms` | 500 ms |
| Cible de pointeur grossière | `--sf-hit--touch` (`--sf-d1`) | 44 px |

Ces constantes sont les mêmes sur le bureau, dans les régions compactes, et sur les téléphones.

## Détails de mise en œuvre

- Le seuil de 600 px correspond à l'interrupteur de mise en page pour les vues de carte, de calendrier et de carte dans l'ensemble `view`. Il est indépendant des points d'arrêt `sm` par `xxl`.
- La règle 44 px couvre les parties listées ci-dessus. Les lignes rendues par des ensembles de composants, tels que les tables `view` et les listes Pro, l'héritent lorsqu'elles sont construites à partir de ces parties.
- Si le parent d'un contrôle autonome n'a pas de boîte propre (`display: contents`), la zone de frappe se trouve derrière la boîte d'ancêtre la plus proche. Le contrôle visible reste la cible.

## Voir aussi

- [Mise en page et pointeur de l'appareil](/fr/guide/functions/screen/device/) — utilisez `SF.device` dans les scripts.
- [Appui prolongé](/fr/guide/functions/screen/long-press/) — `SF.longPress`.
- [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/) — mesures mobiles et de bureau.
- [Indicateur de focus](/fr/guide/size-and-type/focus/) — indicateurs de focus du clavier.
