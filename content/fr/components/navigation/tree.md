---
title: "Arborescence"
description: "Affichez une hiérarchie de rubriques, de dossiers ou de catégories avec des branches que l’on peut déplier."
profile: reference
---

# Arborescence

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Une arborescence représente une hiérarchie de dossiers, de rubriques ou de catégories. L’utilisateur peut déplier ou replier chaque branche. Pour la navigation du site avec des sous-menus, utilisez [menu](/fr/components/navigation/menu/). Pour deux niveaux, [liste](/fr/smart/content/list-item/) suffit généralement.

## Exemple

:::example {id="components/tree/overview" label="Arborescence de fichiers"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. La racine `sf-tree` contient des nœuds `sf-tree-item`. Chaque nœud contient une ligne `sf-tree-item-container` et, pour une branche, une `sf-tree-group` d'enfants.

- Donnez à la racine `sf-tree` un `aria-label`. La racine et les nœuds arrangent leur contenu en colonnes, avec 4 px entre les lignes et entre une branche et son groupe. Le script définit le rôle `tree`.
- Chaque `sf-tree-item` est un enfant direct de la racine ou d'un groupe. Sa ligne `sf-tree-item-container` utilise `flex items-cross-center` et contient une commutation, une icône de type `sf-tree-node-icon` et une étiquette `sf-tree-item-name`.
- Nichez les enfants dans un `sf-tree-group` dans leur parent. Le groupe fournit l'indentation et `role="group"`. Le script regroupe les nœuds placés directement dans un parent.
- Commencez chaque rangée de branches avec un `sf-icon-button` ou un `sf-tree-chevron` contenant `chevron_right` ou `keyboard_arrow_down`. Utilisez `sf-tree-toggle-spacer` dans cette position pour une feuille.
- Une étiquette peut être un lien `<a href>`. Appuyant sur Entrée sur le nœud puis suivez le lien.

### Nœud de l’arborescence

Un noeud `sf-tree-item` a une ligne contenant une branche commutant, une icône et une étiquette. Dans une branche, un `sf-tree-group` d'enfants suit immédiatement la ligne. Utilisez des nœuds à l'intérieur d'une racine `sf-tree`, qui fournit l'extension, les rôles et le support de clavier.

Les attributs de nœuds incluent `open` pour une branche élargie, `data-value` pour sa valeur d'événement, `data-open-icon` et `data-closed-icon` pour les icônes de type étendue et effondrée (par défaut `folder_open` et `folder`) et `aria-disabled="true"` pour un nœud désactivé.

:::example {id="components/tree-item/overview" label="Branche et feuille"}
:::

#### Icône du nœud

Placez l'icône de type `sf-icon sf-tree-node-icon` entre la commutation et l'étiquette. Utilisez un dossier pour une branche et une icône de page, de fichier ou d'image pour une feuille, selon le cas. L'icône utilise une couleur muette et hérite de la couleur de l'étiquette sur le plan ou dans une ligne sélectionnée. Pour modifier sa couleur, définissez `--sf-tree-item-icon-color` (voir [Variables](#variables)). Dans un arbre sans icônes de type, seul le chevron précède l'étiquette.

:::example {id="components/tree-item/icon" label="Noeuds avec icônes"}
:::

#### Libellé avec lien

Si un nœud mène à une page, utilisez `<a class="sf-tree-item-name">` pour l'étiquette. Entrez sur le nœud suivant le lien. Définissez `tabindex="-1"` sur le lien pour le garder hors de l'ordre `Tab` parce que le nœud lui-même reçoit la focus.

:::example {id="components/tree-item/link" label="Étiquettes liées"}
:::

## Variantes

### Déplier ou replier une branche

Dans `sf-icon-button` ou `sf-tree-chevron`, le script place un chevron `keyboard_arrow_down` pour une branche ouverte et `chevron_right` pour une branche fermée. Cliquer sur l’une ou l’autre commande déplie ou replie la branche. Cliquer ailleurs sur la ligne lui donne le focus. Dans une arborescence sans sélection, ce clic déplie aussi la branche ou ouvre la feuille. Le script alterne entre les icônes `folder_open` et `folder`. Pour une sélection par cases à cocher, utilisez [Composante intelligent pour arbre](/fr/smart/navigation/tree/).

:::example {id="components/tree/toggle" label="Bouton et chevron"}
:::

### Taille

`sf-tree--size-1/2`, `sf-tree--size-2` • [référence](#classes)

Une ligne d'arbre suit l'échelle de taille de contrôle. La hauteur de la ligne, les colonnes de chevron et d'icônes et le texte de l'étiquette utilisent tous la même taille. La taille 1 est la valeur par défaut (40 px rang, 36 px sur les téléphones). Utilisez `sf-tree--size-1/2` pour un panneau étroit ou `sf-tree--size-2` pour une ligne plus grande. Chaque niveau est indenté par une colonne de chevron plus l'écart, en plaçant l'icône enfant sous l'étiquette mère.

:::example {id="components/tree/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Arborescence statique

`sf-tree--static` • [référence](#classes)

Utilisez `sf-tree--static` pour décrire une structure dans le texte, comme des fichiers de projet ou des sections de documentation. Il utilise une liste `ul` / `li` des groupes `sf-tree-group` sans chevrons, actions de clic, arrêts d'onglets, ou mise en évidence. Les lignes utilisent des hauteurs de lignes de texte normales et des étiquettes monoespace. Un `sf-tree-item-note` suivant l'étiquette s'enveloppe en dessous en rangs étroits. Le script saute les arbres statiques.

:::example {id="components/tree/static" label="Structure du projet"}
:::

### Alignement des feuilles

Sur une feuille, `sf-tree-toggle-spacer` réserve l'espace de commutation et aligne les étiquettes des feuilles sur les étiquettes des branches. Si aucun nœud ne s'élargit, placez `data-sf-tree-flat="true"` sur la racine pour supprimer ces indents.

:::example {id="components/tree/alignment" label="Feuilles alignées"}
:::

## États

Hover ne met en évidence que la ligne sous le pointeur avec `--sf-surface-container-hover`. La ligne mère garde son propre arrière-plan.

### Déplié

La classe ou l'attribut `open` sur un nœud révèle son groupe. Le script conserve la synchronisation, définit `aria-expanded` sur les branches et met à jour l'icône de commutation. Il supprime `open` des feuilles.

:::example {id="components/tree/states" label="Branches repliées et dépliées"}
:::

### Sélectionné

Définissez `data-selection` sur la racine pour permettre la sélection, avec `single` pour un seul nœud ou `multiple` pour plusieurs. En mode multiple, la racine reçoit `aria-multiselectable`. Appuyez sur Espace ou cliquez sur la ligne pour la sélectionner. Le nœud sélectionné reçoit `aria-selected="true"`, la classe `active` et un fond principal léger (`--sf-primary-container`). Le survol fonce la couleur d’un cran. Sans `data-selection`, Espace active le nœud, comme Entrée active une feuille.

:::example {id="components/tree/state-selected" label="Noeud sélectionné"}
:::

### Page en cours

Pour la navigation de la page, marquez la page actuelle avec `aria-current="page"`. Sa ligne reçoit un texte de remplissage primaire et semi-bold. Le chevron et l'icône utilisent la couleur de l'étiquette. Un ancêtre de la page courante a un label semi-bold sans le remplissage, gardant l'emplacement actuel visible même à l'intérieur d'une branche fermée.

:::example {id="components/tree/current" label="Page courante et son ancêtre replié"}
:::

### Désactivé

`aria-disabled="true"` dims un nœud et supprime le surlignement de hover. Entrer ne pas activer une feuille désactivée.

:::example {id="components/tree/state-disabled" label="Nœud désactivé"}
:::

### Focus

Un noeud focalisé reçoit un anneau `:focus-visible`. L'exemple utilise la classe `focus-visible`, que les styles de composants comme la pseudo-classe.

:::example {id="components/tree/state-focus" label="Nœud avec le focus"}
:::

## Accessibilité

Le script définit `role="tree"` sur la racine, `role="treeitem"` sur les nœuds, `role="group"` sur les groupes et `aria-expanded` sur les branches. Un noeud reste dans l'ordre des onglets. Fournissez un `aria-label` ou `aria-labelledby` sur la racine.

Déplacez vers le nœud visible adjacent. La maison et la fin passent vers le premier et le dernier. La droite étend une branche ou se déplace vers son premier enfant si elle est ouverte. La gauche s'effondre une branche ou se déplace vers son parent. Entrez étend une branche ou active une feuille. L'espace sélectionne un nœud. La typographie met en valeur un nœud dont l'étiquette commence par ces lettres.

Le commutateur fournit un pointeur équivalent aux touches fléchées. Le node `aria-expanded` communique déjà son état. Donnez le commutateur `tabindex="-1"` et `aria-hidden="true"` pour éviter des arrêts Tab supplémentaires et dupliquer les étiquettes dans le nom accessible du node.

## JavaScript

Le script charge automatiquement pour chaque `.sf-tree`, y compris les arbres ajoutés plus tard. Il saute les racines à l'intérieur du composant Smart `<sf-tree>`.

| Fonction | Comportement |
|:---|:---|
| `SF.Tree.init(target)` | Initialise les arbres dans `target`. |
| `SF.Tree.sync(root)` | Mise à jour des rôles, des groupes et des icônes après les changements de balisage. |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | Expandez, effondrez ou commuez une branche. Chacun renvoie `false` pour une feuille. |

Evénements bulles et ont les mêmes noms que ceux du composant Smart `<sf-tree>`:

| Événement | Cible et déclenchement | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | Noeud : une branche s'élargit ou s'effondre. | `id`, `open`, `value` |
| `sf-tree-open` | Noeud : Entrez sur une feuille dont l'étiquette n'est pas un lien. | `id`, `value` |
| `sf-tree-select` | Root : changements de sélection. | `ids`, `id`, `selected` |

`id` et `value` proviennent de l'attribut `data-value`. `detail` ne porte que des données. Utilisez `event.target` pour le nœud. Pour `sf-tree-select`, la cible est la racine, alors trouvez le nœud par `id`. Activez la sélection avec `data-selection` défini sur `single` ou `multiple`.

Le composant enregistre la classe `Tree`. `SF.Loader` est disponible lorsque `window` reçoit `sf-loader-init`. `SF.Loader.ready('Tree', callback)` appelle `callback` lorsque le script se charge.

Dans l'exemple, les boutons s'étendent et s'effondrent à partir du code. Appuyant sur Entrée sur un fichier, `sf-tree-open` est envoyé et la page affiche le nom du fichier.

:::example {id="components/tree/open" label="Contrôler un arbre à partir du code" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## Classes

**`sf-tree`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-tree` |
| Éléments | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| Modificateurs | `sf-tree--static` |
| Tailles | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-tree-item` |
| Éléments | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| Modificateurs | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`sf-tree-item, .sf-tree-item`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-tree-item-gap` | Lacune entre le chevron, la case à cocher, l'icône et le nom. L'étape d'indentation sf-tree suit cette lacune. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | Nom couleur à l'extérieur d'un arbre. À l'intérieur d'un arbre, le nom hérite de sa couleur de rangée. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | Chevron et couleur des icônes. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | Contexte d'un nœud visé par une goutte. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | Bague sur un nœud ciblé par une goutte. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`sf-tree, .sf-tree`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-tree-gap` | Écart entre les lignes (4 px, comme dans une colonne de menu). | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | Remplissage en ligne des deux côtés des rangées. | `var(--sf-space-1)` |
| `--sf-tree-indent` | Indentation par niveau. Par défaut, la première colonne de largeur plus l'écart de rangée place la première colonne de l'enfant sous la seconde de l'enfant. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | Le rayon de la rangée. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | Couleur du texte de la ligne. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | Remplir la ligne sélectionnée ou courante. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### Implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-tree`, `.sf-tree-item`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover` définit `currentColor`. | — |

## Voir aussi

- [Menu](/fr/components/navigation/menu/)
- [Composante intelligent pour arbres](/fr/smart/navigation/tree/)
