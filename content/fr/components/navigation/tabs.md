---
title: "Onglets"
description: "Passez d’une rubrique à une autre sur la même page."
profile: reference
---

# Onglets

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Les onglets montrent une des sections liées en place. Gardez les étiquettes courtes et les sections de groupe qui décrivent le même objet. Pour un processus avec étapes commandées, utilisez [étapes](/fr/components/navigation/step/).

## Exemple

:::example {id="components/tabs/overview" label="Onglets soulignés"}
:::

## Balisage

L'exemple ci-dessus montre le markup minimum. À l'intérieur de `sf-tabs`, `sf-tabs-top-container` contient la liste des onglets `sf-tabs-top`. Son frère `sf-tabs-main-container` détient les panneaux `sf-tabs-main-tab`.

- Appliquez `flex flex-col` à la racine `sf-tabs`. Les modificateurs de racine définissent la variante et la taille.
- `sf-tabs-top-container` utilise l'utilitaire `flex` et dessine la ligne au-dessous des onglets.
- Donnez à `sf-tabs-top` l'utilitaire `flex` et un `aria-label`. Placez les onglets directement à l'intérieur.
- Chaque onglet est un `sf-button` (ou `sf-icon-button`) avec une variante de bouton, schéma et taille, typiquement `sf-button--default sf-button--primary sf-button--size-1`. Mettez l'étiquette dans `sf-button-text-container`. L'onglet variante fournit les couleurs et l'onglet organise sa propre icône et étiquette sans `flex items-cross-center` sur le bouton.
- Les panneaux en `sf-tabs-main-container` correspondent aux onglets dans l'ordre source. Fournissez un `sf-tabs-main-tab` par onglet.
- La ligne d'onglets ne s'enveloppe ni ne défile. Les onglets qui ne conviennent pas se déplacent dans un bouton.Plus (n). L'onglet sélectionné reste visible et l'ordre d'onglet reste le même.

## Variantes

### Apparence

`sf-tabs--underline`, `sf-tabs--pills` • [référence](#classes)

Les onglets existent en deux variantes. La variante soulignée, utilisée par défaut (ou explicitement `sf-tabs--underline`), juxtapose les libellés et souligne le texte de l’onglet sélectionné sur sa largeur exacte. Utilisez-la pour des rubriques de page ou de carte. La variante `sf-tabs--pills` laisse 4 px entre les onglets. La pastille sélectionnée a un fond principal léger (`--sf-primary-container`). Les autres présentent un texte simple, sans bordure, avec un fond au survol. Les pastilles conviennent notamment aux filtres et au choix d’une période.

L'étiquette sélectionnée devient semi-brute sans changer de largeur, donc les onglets voisins restent en place.

:::example {id="components/tabs/appearance" label="Onglets soulignés ou en pastilles"}
:::

### Taille

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [référence](#classes)

Les tailles des onglets suivent l'échelle des boutons. Le modificateur de racine définit la taille de la police, le espacement intérieur et l'espacement des icônes. Donnez à chaque onglet la taille correspondante (`sf-button--size-1/2`, `sf-button--size-1`, ou `sf-button--size-2`). Un onglet taille 1 mesure 40 px de haut, comme un bouton taille 1.

:::example {id="components/tabs/sizes" label="Trois tailles"}
:::

### Orientation

`sf-tabs--vertical` • [référence](#classes)

Par défaut, les onglets forment une ligne au-dessus des panneaux. Utilisez `sf-tabs--vertical` pour les disposer en colonne à côté du panneau, par exemple pour des réglages comportant de nombreuses rubriques. Appliquez `flex flex-row` à la racine et `flex flex-col` à la liste. Les flèches haut et bas permettent alors de changer d’onglet.

:::example {id="components/tabs/orientation" label="Orientation des onglets"}
:::

### Onglets à icône seule

Utilisez `sf-icon-button` pour les onglets icônes uniquement dans une barre d'outils compacte. Donnez à chaque bouton un `aria-label` et cachez son icône avec `aria-hidden="true"`.

:::example {id="components/tabs/icons" label="Onglets à icône seule"}
:::

## États

### Sélectionné

L'onglet et le panneau sélectionnés reçoivent `selected`. D'autres panneaux reçoivent `hidden`. Définissez l'onglet initial avec un `data-active-index` basé sur zéro sur la racine ou `selected` sur un onglet. Sinon, le premier onglet s'ouvre. Le script maintient `data-active-index` en synchronisation et change les onglets des commutateurs d'attributs.

:::example {id="components/tabs/state-selected" label="Deuxième onglet sélectionné"}
:::

### Désactivé

Définissez `disabled` sur le bouton, ajoutez la classe `disabled` ou utilisez `aria-disabled="true"` pour empêcher la sélection. Cliquez sur et touche flèche de navigation sauter l'onglet désactivé.

:::example {id="components/tabs/disabled" label="Onglet désactivé"}
:::

### Focus

Un onglet ciblé utilise le bouton `:focus-visible` anneau. L'exemple utilise la classe `focus-visible`, que le bouton styles comme la pseudo-classe.

:::example {id="components/tabs/state-focus" label="Onglet avec le focus"}
:::

## Utilisation

### Noms précédents

Les noms précédents restent disponibles jusqu'en 2027-01-01. Leur utilisation apparaît dans `SF.deprecations`.

| Précédent | En cours |
|:---|:---|
| `sf-tabs` sans modificateur : boutons remplis | Variante supprimée. Sans modification, les onglets utilisent un soulignement. |
| `sf-tabs--full` | Les onglets sous-représentés partagent la rangée de manière uniforme, chacun au moins aussi large que son étiquette. |
| `sf-tab` avec des pièces `nav > ul > li` et `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` avec les boutons dans `sf-tabs-top` |
| `data-active` sur la racine `sf-tab` | `data-active-index` sur la racine ou `selected` sur un onglet |
| `SF.Tab` | `SF.Tabs.init()` et `SF.Tabs.activate()` |
| Événement `sf:tab-change` | Les onglets de classe n'ont pas d'événement de changement. Observez `data-active-index` ou utilisez `<sf-tabs>` avec son événement `sf-tabs-change`. |

L'ancienne page à tab unique redirige ici.

## Accessibilité

Le script assigne automatiquement des rôles et des relations :

- `sf-tabs-top` reçoit `role="tablist"` et `aria-orientation` (`vertical` pour `sf-tabs--vertical`). Si la liste manque de `aria-label`, il prend l'étiquette de la racine.
- Les onglets reçoivent `role="tab"`, `aria-selected`, `aria-controls` et un nom accessible de l'étiquette. Les panneaux reçoivent `role="tabpanel"`, `aria-labelledby` et `tabindex="0"`.
- Seul l'onglet sélectionné reste dans l'ordre d'onglet.

Les flèches gauche et droite (haut et bas pour des onglets verticaux) sélectionnent et ouvrent l’onglet disponible voisin. La navigation horizontale s’inverse dans une interface de droite à gauche. Début et Fin sélectionnent le premier et le dernier onglet. Entrée et Espace activent le bouton. Donnez à chaque groupe son propre `aria-label`.

## JavaScript

Le script charge automatiquement pour chaque `.sf-tabs`, y compris les instances ajoutées ultérieurement. Il observe des onglets et des panneaux afin que vous puissiez ajouter des paires sans réinitialisation. Il saute les racines rendues par le composant Smart `<sf-tabs>`. Seul le composant Smart expédie l'événement `sf-tabs-change`.

:::example {id="components/tabs/dynamic" label="Ajouter un onglet"}
:::

`SF.Tabs.activate(root, index)` ouvre un onglet par index. `SF.Tabs.init(target)` initialise les racines dans `target` et rafraîchit le balisage modifié. Le composant enregistre la classe `Tabs`. `SF.Loader` est disponible lorsque `window` reçoit `sf-loader-init`. `SF.Loader.ready('Tabs', callback)` appelle `callback` lorsque le script se charge.

:::example {id="components/tabs/activate" label="Activer un onglet depuis le code" preview=sandbox}
:::

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-tabs` |
| Éléments | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Modificateurs | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Tailles | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-tabs`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-tabs-color` | Couleur du texte et de l’icône au repos pour les variantes `underline` et `full`. L’onglet sélectionné a sa propre couleur. | `var(--sf-on-surface-variant)` (variables par variante) |
| `--sf-tabs-indicator-color` | Sous-ligner la couleur pour l'onglet sélectionné dans la variante `underline`. | `var(--sf-primary)` (variables par variante) |
| `--sf-tabs-indicator-width` | Épaisseur du trait sous le libellé sélectionné dans la variante soulignée. La hauteur des onglets reste constante. | `calc(var(--sf-px) * 2)` (variables par variante et taille) |
| `--sf-tabs-border-color` | Couleur du difenêtre sous la ligne d'onglets. Les variantes `pills`, `full` et verticales omettent le difenêtre. | `var(--sf-outline-variant)` (variables par variante) |
| `--sf-tabs-border-width` | Épaisseur du difenêtre sous la rangée des onglets. La rangée `underline` est assise sur le difenêtre. | `var(--sf-px)` (variables par variante) |
| `--sf-tabs-gap` | Spaçage entre les onglets. Les onglets sous-entendus s'assoient à la flush, les pilules utilisent --sf-space-1 et les onglets verticaux utilisent --sf-space-1/4. | `var(--sf-space-0)` (variables par variante et taille) |
| `--sf-tabs-padding-inline` | Espacement intérieur horizontal des onglets soulignés et verticaux. Le libellé n’a pas d’espacement, pour que le trait corresponde à la largeur du texte. La variante soulignée utilise l’espacement des boutons de même taille (--sf-ui-N--space-x, N étant la taille). Sauf répartition égale sur la ligne (fit), le premier onglet n’a pas d’espace au début et le dernier n’en a pas à la fin. La variante verticale utilise --sf-space-1, comme une colonne de menu. | `var(--sf-ui-1--space-x)` (variables par variante et taille) |
| `--sf-tabs-sticky-top` | Décalage supérieur d'une ligne d'onglets collant. Réglez-la à la hauteur de l'en-tête fixe au-dessus de la ligne. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-tabs`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs-top .sf-button` définit `var(--sf-on-surface)`. | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button` définit `var(--sf-ui-1/2--text-space-x)`. | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | Aucune valeur par défaut. Exemple de modificateur : `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button` définit `var(--sf-text-height-1/2)`. | `width`, `inline-size` |
| `--sf-tabs--line-drop` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button` définit `var(--sf-button--padding-bottom)`. | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs-top-container > .sf-tabs-top` définit `1`. | — |
| `--sf-tabs--padding-inline` | Aucune valeur par défaut. Exemple de modificateur : `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button` définit `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))`. | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top` définit `0`. | `gap` |
| `--sf-tabs-top--margin` | Aucune valeur par défaut. Exemple de modificateur : `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top` définit `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0`. | `margin` |
| `--sf-tabs-top-container--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs--pills > .sf-tabs-top-container` définit `transparent`. | `border-color` |
| `--sf-tabs-top-container--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tabs--pills > .sf-tabs-top-container` définit `0`. | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## Voir aussi

- [Étapes](/fr/components/navigation/step/)
- [Composante intelligente des onglets](/fr/smart/navigation/tabs/)
