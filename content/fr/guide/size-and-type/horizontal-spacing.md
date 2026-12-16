---
title: "Espacement horizontal"
description: "Choisissez l’espacement adapté entre une icône et son libellé, dans une ligne de liste, au bord d’un champ et entre des contrôles ou des groupes."
---

# Espacement horizontal

Quelle distance laisser entre une icône et son libellé, entre le contenu et le bord du conteneur ou entre deux éléments voisins ? Le framework attribue un rôle à chaque situation. Chaque rôle réutilise une variable existante : l’espacement s’adapte à la densité et à la largeur de l’écran sans modifier la règle.

Voir [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) pour les dimensions verticales et [Espacement](/fr/guide/size-and-type/spacing/) pour l'échelle `--sf-space-*`.

## Six rôles

Les valeurs ci-dessous sont exprimées en pixels pour la densité normale du bureau, la densité compacte du bureau et la largeur du téléphone. Les exemples utilisent la densité normale.

| Rôle | Où l'utiliser | Jeton | Normal | Compact | Téléphone |
|:---|:---|:---|---:|---:|---:|
| **H1** Icône à étiqueter à l'intérieur d’un contrôle | Bouton, tag, onglet, segment, bouton de lien | `--sf-ui-S--text-space-x` | 7 · 8 · 10 | 6 · 7 · 8 | 6 · 6 · 8 |
| **H2** Icône à texte en ligne | Liste, menu vertical, options, champ avec une icône, notification, cellule de table, arbre | `--sf-space-1/2` | 12 | 8 | 8 |
| **H3** Icône avec le texte en ligne | Fil d'Ariane, lien avec une icône, étiquette d'aide | `--sf-space-1/4` | 4 | 4 | 4 |
| **H4** Bord à la valeur ou première icône | Champ, déroulant et ses options, liste, menu, table des matières | Par taille (voir [H4](#h4-bords-des-champs-listes-et-menus)) | 12 · 16 · 20 | 12 · 12 · 16 | 12 · 12 · 16 |
| **H5** Entre les articles voisins | Boutons dans un groupe · tags et puces · onglets | `--sf-space-1/3` · `--sf-space-1/4` · 0 | 8 · 4 · 0 | 4 · 4 · 0 | 8 · 4 · 0 |
| **H6** Entre les groupes et les surfaces intérieures | Groupes, champ et bouton, notification, carte de cellule ·, dialogue | `--sf-space-1` · `--sf-space-2` | 16 · 20 | 12 · 16 | 12 · 16 |

Pour H1 et H4, les trois nombres correspondent aux tailles `1/2`, `1` et `2`. Pour H5 et H6, ils correspondent aux groupes séparés par des points. Distinguez d’abord un **contrôle**, que l’on active d’un seul geste, d’une **ligne** de contenu dans un conteneur. Dans un bouton, l’icône est plus proche du libellé que dans une ligne de liste.

À l'intérieur d'un composant, faites référence au token de rôle à travers la variable propre du composant. Utilisez les utilitaires de mise en page tels que `gap-2` et `p-2` sur la page pour arranger les composants.

## H1. À l’intérieur d’un contrôle

L’écart entre l’icône d’un bouton et son libellé est donné par `--sf-ui-S--text-space-x` au niveau de taille du bouton. La règle vaut aussi pour les étiquettes, les onglets, les segments et les boutons-liens. Avec une icône, la marge intérieure de début vaut `--sf-ui-S--space-x`. En son absence, ajoutez-y l’espacement du libellé pour ménager de la place avant le texte.

:::example {id="guide/horizontal-spacing/controls" label="Boutons et étiquettes à trois tailles"}
:::

## H2 et H3. Icônes dans une ligne et dans le corps du texte

Dans une ligne, séparez l’icône du texte avec `--sf-space-1/2` : 12 px en densité normale et 8 px en zone compacte ou sur téléphone. Cette valeur est commune aux listes, menus, options, champs avec icône, notifications, cellules de tableau et lignes d’arborescence. Pour composer une ligne directement en HTML, utilisez `gap-1/2`.

En cours d'exécution de texte, gardez l'icône proche de son mot avec `--sf-space-1/4` (4 px). Fil d'Ariane, liens d'icône et aide les étiquettes utilisent cet espacement.

:::example {id="guide/horizontal-spacing/rows" label="Les rangées, une notification, et les croûtes"}
:::

Alignez les lignes comme suit:

- **Alignez un champ avec sa liste.** Placez l'icône de chaque option sous l'icône du champ et son texte sous la valeur du champ.
- **Réservez la colonne d'icônes.** Si une ligne a une icône, laissez cet espace vide dans des lignes sans icônes pour que tout le texte commence sur le même axe.
- **Aligner les titres des groupes avec les icônes des lignes.** Dans les listes sans icônes, alignez les titres avec le texte.

:::example {id="guide/horizontal-spacing/row-gap" label="L'espacement entre les éléments de la ligne"}
:::

## H4. Bords des champs, listes et menus

L'insert du bord à la première icône ou texte dépend de la taille du composant. Il reste le même avec ou sans icône et inclut la bordure.

| Taille | Jeton | Normal | Compact | Téléphone |
|:---|:---|---:|---:|---:|
| `1/2` | `--sf-space-1/2` ; utiliser `--sf-space-1` dans les régions compactes et sur les téléphones | 12 | 12 | 12 |
| `1` | `--sf-space-1` | 16 | 12 | 12 |
| `2` | `--sf-space-2` | 20 | 16 | 16 |

- **Angles arrondis.** Si le rayon du champ dépasse 4 px, ajoutez la moitié du dépassement au retrait du texte : `inset = base inset + (radius − 4) / 2`. Limitez le rayon à la moitié de la hauteur du champ sur une ligne. Un champ multiligne conserve le rayon du champ sur une ligne. À l’intérieur du champ, le rayon d’une étiquette mesure 4 px de moins que celui du champ. Les icônes gardent leur retrait de base.
- **Panel.** Dans un panneau déroulant, menu contextuel ou menu vertical, l'arrière-plan de la ligne démarre `--sf-space-1/4` (4 px) à partir du bord du panneau. Utilisez le reste de l'ensemble à l'intérieur de la ligne pour que son contenu se trouve à la distance spécifiée du bord du panneau.
- **Listes jointes.** Pour une liste, un menu ou une table des matières à l'intérieur d'une bordure, utilisez le même inset de 4 px pour l'arrière-plan de la ligne et l'inset standard pour son contenu.

Les champs et listes intégrés diffèrent de cette norme comme décrit dans [Écarts actuels entre composants](#écarts-actuels-entre-composants). Il n'y a pas d'exemple en direct pour cette règle.

## H5 et H6. Éléments voisins et groupes

- Séparez les boutons dans un groupe avec `--sf-space-1/3` : 8 px normalement et 4 px à densité compacte. Utilisez `gap-1/3` dans le balisage.
- Séparer les étiquettes et les puces adjacentes avec `--sf-space-1/4` (4 px), ou `gap-1/4`.
- Séparez un groupe d'un autre, ou un champ d'un bouton, avec `--sf-space-1` : 16 px normalement et 12 px à densité compacte et sur les téléphones. Utilisez `gap-1` dans le balisage.
- Pour l’espacement intérieur de surface, utilisez `--sf-space-1` dans les notifications et les cellules de table, et `--sf-space-2` dans les cartes et les boîtes de dialogue (20 px normalement, 16 px à densité compacte et sur les téléphones).

:::example {id="guide/horizontal-spacing/neighbours" label="Groupes de boutons et balises"}
:::

Les **onglets** sont contigus : toute la ligne réagit au toucher. Leurs marges intérieures latérales sont celles d’un bouton de même taille (14 · 16 · 20 px, ou 12 · 14 · 18 px sur téléphone). Le libellé n’a pas de marge intérieure propre. Un trait de 2 px apparaît sous le texte de l’onglet sélectionné. Supprimez le retrait initial du premier onglet et le retrait final du dernier, afin d’aligner le premier caractère sur le titre au-dessus. Comme pour les boutons, la densité compacte réduit le retrait d’un niveau.

## Une seule taille par ligne

Une étiquette, sa valeur et un contrôle adjacent comme un bouton de copie, une icône d'action ou un lien d'icône partagent **une étape de taille** :

- Taille `1/2` paires de texte avec un bouton `size="1/2"` (32 px de haut, 20 px icône).
- Taille `1` paires de texte avec un bouton `size="1"` (40 px de haut, 24 px icône).

Sur une même ligne, le libellé et la valeur utilisent le même corps. Placez un libellé plus petit au-dessus de la valeur, comme pour un champ de formulaire. Un bouton inséré dans une ligne ou un champ en reprend la taille. La densité agit sur toute la ligne : dans une zone `compact`, le texte et le bouton descendent ensemble d’un niveau.

:::example {id="guide/horizontal-spacing/one-row" label="Éléments de dimensionnement d'une ligne"}
:::

## Panneaux défilants

Dans un panneau défilant, laissez `I = --sf-space-1/4` (4 px) autour du fond des lignes. Quand la barre de défilement occupe de la place, sa largeur comprend un retrait, un curseur, puis un second retrait : `I + --sf-scroll-thumb-width + I`, soit 14 px (`--sf-scroll-bg-width`). Si le défilement est inutile, conservez seulement le retrait habituel de 4 px à droite.

```text
without scrollbar: edge | 4 | row surface | 4 | edge
with scrollbar:    edge | 4 | row surface | 4 | thumb 6 | 4 | edge
```

L'écart avant la barre de défilement correspond à l'inset depuis le bord gauche.

## Niveaux d’imbrication

Décalez chaque niveau imbriqué d’une colonne de la ligne. La première colonne de l’enfant (flèche, case ou icône) s’aligne sous la deuxième colonne du parent. Le retrait vaut la largeur de colonne augmentée de l’écart H2. Une feuille réserve la place de la flèche. Pour une liste de texte, utilisez le retrait H4 : 16 · 12 · 12 px pour les menus, 12 px pour un sommaire. La règle vaut sur téléphone. Au-delà de quatre niveaux sur téléphone, envisagez d’ouvrir un panneau. Voir [Arbre](/fr/smart/navigation/tree/), [Menu](/fr/smart/navigation/menu/) et [Table des matières](/fr/smart/navigation/contents/).

## Écarts actuels entre composants

La norme précède certaines implémentations de composants. Utilisez les valeurs spécifiées dans la dernière colonne lors du choix de l’espacement.

| Composant | Comportement actuel | Norme |
|:---|:---|:---|
| [Liste](/fr/smart/content/list/) `sf-list` | L'écart entre les icônes et les textes est de 28 px normalement, 23 px à densité compacte et 22 px sur les téléphones, quelle que soit la taille. Dans une liste bordée, l'icône commence 25 px à partir du bord. Les titres du groupe n'alignent ni avec des icônes ni avec du texte. | H2: 12 · 8 · 8 px. H4 avec un fond de 4 px. Alignez les titres avec les icônes. |
| [Menu](/fr/smart/navigation/menu/) `sf-menu`, verticale | L'écart icon-textuel est de 8 px normalement et de 4 px à densité compacte. | H2: 12 · 8 · 8 px. |
| [Déroulement](/fr/smart/navigation/dropdown/) `sf-dropdown` | La valeur commence 25 px à partir du bord du champ. Les options commencent à 16 px à chaque taille, sur un axe différent. | H4: 12 · 16 · 20 px pour le champ et les options. |
| [Champs d'entrée](/fr/smart/forms/inputs/) `sf-input` | Les valeurs commencent 22 · 25 · 31 px à partir du bord, avec la bordure à l'extérieur de l'encadré. L'écart entre les valeurs est de 8 px. | H4: 12 · 16 · 20 px. H2: 12 px. |
| [onglets](/fr/smart/navigation/tabs/) `sf-tabs`, aspect ligne | Les onglets sont séparés de 20 · 24 · 32 px. Leur espacement intérieur est nul, tandis que le libellé possède son propre espacement. | Les onglets sont contigus, reprennent l’espacement intérieur des boutons et placent l’indicateur sous le texte. |
| [Contrôle par segment](/fr/smart/actions/segmented/), piste | Un segment de 32 px utilise l’espacement intérieur de l'étape 1, plaçant son texte à 28 px du bord de la voie. | Utiliser l’espacement intérieur un niveau plus compact pour un segment à l'intérieur d'une piste. |
| [Table des matières](/fr/smart/navigation/contents/) `sf-contents`, taille `1/2` | Sur les téléphones, le texte commence à 8 px du bord. L'indentation est de 8 px sur les téléphones et à densité compacte. | H4 : 12 px dans les trois cas. |
| [Arbre](/fr/smart/navigation/tree/) `sf-tree` | Indentation utilise `--sf-space-3` indépendamment des colonnes de rangées. Sur les téléphones la flèche enfant chevauche la flèche parent. Tailles `1/2` et `2` ne sont pas disponibles. | Indiquer par une colonne plus H2. Utiliser des tailles à partir de l'échelle partagée. |
| Menu multiniveaux | Le texte aligne sous le texte parent uniquement au deuxième niveau. | Alignez le texte à tous les niveaux. |
| Menu contextuel et barres de défilement déroulantes du panneau déroulant | Pouce 4 px, piste 12 px. | Utilisez `--sf-scroll-thumb-width` (6 px) pour le pouce et 14 px pour la piste. |

Certains exemples de documentation utilisent aussi `gap-2` (20 px) entre boutons ou balises.

## Voir aussi

- [Espacement](/fr/guide/size-and-type/spacing/) — l'échelle `--sf-space-*` et les écarts entre les blocs.
- [Tableau des espacements](/fr/guide/size-and-type/spacing-scale/) — à chaque étape sur des écrans étroits et larges.
- [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) — `--sf-ui-S--space-x` et `--sf-ui-S--text-space-x` à chaque étape.
- [Densité](/fr/guide/size-and-type/density/) — comment une région `compact` déplace les composants vers le bas d'une étape.
- [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/) — espacement des composants de mesure.
