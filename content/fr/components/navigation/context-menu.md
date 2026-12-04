---
title: "Menu contextuel"
description: "Afficher une courte liste d'actions à côté de l'objet sélectionné."
profile: reference
---

# Menu contextuel

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

Un menu contextuel montre une courte liste d'actions pour une ligne de table sélectionnée, un fichier ou une carte dans un panneau surélevé. Sa largeur s'adapte à l'élément le plus long. Pour sélectionner une valeur de formulaire, utilisez un [Déroulement](/fr/components/navigation/dropdown/).

## Exemple

:::example {id="components/context-menu/overview" label="Menu Action"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. Nichez le panneau `sf-context-menu-content` à l'intérieur d'un enveloppeur `relative` dans `sf-context-menu`.

- La racine `sf-context-menu` fournit l'ombre.
- Inclure l'enveloppe intermédiaire avec l'utilitaire `relative`. Le CSS l'utilise pour limiter la taille du panneau.
- Appliquez `flex flex-col` sur `sf-context-menu-content`. Le panneau fournit le fond, le rayon de coin et le défilement lorsque les éléments dépassent la hauteur disponible.
- Placez les lignes `sf-context-menu-item` (boutons ou liens) directement dans `sf-context-menu-content`. Voir [Lignes](#lignes) pour leur balisage. Le menu présente également les enfants `sf-button` directement comme des lignes, comme dans l'exemple ci-dessus. Les étiquettes d'article restent sur une ligne.
- Ce composant fournit le style. Le code d'appel ou le composant Smart `<sf-menu-context>` ouvre et positionne le menu à côté de l'objet, manipule Escape et restaure le focus.

## Variantes

### Lignes

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [référence](#classes)

Chaque `sf-context-menu-item` commence par une colonne `sf-context-menu-item-lead` pour `sf-context-menu-item-icon`. Placez `sf-context-menu-item-label` dans `sf-context-menu-item-text`. Terminez la ligne par une valeur (`sf-context-menu-item-value`) ou un raccourci clavier ([touches clavier](/fr/components/content/kbd/), `sf-context-menu-item-shortcut`). Utilisez `sf-context-menu-heading` pour les titres de groupe, `sf-context-menu-separator` entre les groupes et `sf-context-menu-item--danger` pour une action destructrice. Les icônes et le texte commencent à 16 px du bord du panneau (12 px en mode compact et sur téléphone). La surbrillance de la ligne commence à 4 px du bord. Le composant Smart `<sf-menu-context>` produit le même balisage.

:::example {id="components/context-menu/rows" label="Lignes de menu avec groupes et raccourcis clavier"}
:::

### Densité

Les lignes de menu correspondent à la hauteur de contrôle de leur taille : 32 px à densité régulière et 28 px à densité compacte (`data-sf-density="compact"` sur une région ou `<html>`). Chaque cible tactile mesure au moins 44 px de haut.

:::example {id="components/context-menu/density" label="Densité régulière et compacte"}
:::

### Taille des éléments

Définissez la taille sur les boutons : `sf-button--size-1/2`, `sf-button--size-1`, ou `sf-button--size-2`. Le menu aligne les étiquettes sur le texte dans un champ de la même taille lorsqu'il est placé en dessous. Utilisez la même taille pour tous les éléments dans un menu.

:::example {id="components/context-menu/sizes" label="Éléments de menu en trois tailles"}
:::

### Recherche

`sf-context-menu-content--search` • [référence](#classes)

Pour ajouter une recherche au menu, appliquez `sf-context-menu-content--search` au panneau. Placez `sf-context-menu-search` avec `sf-context-menu-search-input` en haut, puis `sf-context-menu-list` avec les entrées et le message « Aucun résultat ». Seule la liste défile : sa barre de défilement commence sous le champ fixe. Les deux tailles de menu réservent 8 px (`--sf-space-1/3`) autour du champ, comme l’espacement intérieur du panneau. La liste conserve les espacements latéraux et inférieur du panneau pour garder le même alignement que dans un menu sans recherche. Dans l’exemple, `h-f6` fixe la hauteur du conteneur. Lorsqu’un menu est rattaché à un bouton, sa hauteur est limitée par la fenêtre.

:::example {id="components/context-menu/search" label="Menu de sélection d’une ville avec recherche"}
:::

## États

### Ligne sélectionnée

`sf-context-menu-item--chosen` • [référence](#classes)

Dans une liste à choix unique, `sf-context-menu-item--chosen` marque la ligne sélectionnée par un fond léger `--sf-primary-container` (niveau 12 en thème clair, 24 en thème sombre). Les états sélectionné et courant utilisent le même rôle. Au survol, le niveau suivant s’applique. Aucun espace n’est réservé à une coche finale ; `sf-context-menu-item-value` atteint donc l’espacement intérieur droit du panneau. Dans une liste à choix multiples, placez `sf-context-menu-item-check` à gauche dans `sf-context-menu-item-lead`. Réservez cette colonne sur toutes les lignes pour aligner les libellés.

:::example {id="components/context-menu/chosen" label="Ligne sélectionnée"}
:::

## Accessibilité

- Le balisage statique `sf-context-menu` n'attribue aucun rôle. Appliquez `role="menu"` uniquement si vous implémentez le modèle d'interaction de clavier de menu complet.
- Pour une liste d'action plane, utilisez `<sf-menu-context>` avec un `aria-label`. Il assigne `menuitem` pour diriger les boutons et liens, garde un élément dans l'ordre d'onglet et déplace focus avec Up, Down, Home et End.
- Le bouton déclencheur signale l'état du menu avec `aria-expanded`. Retournez-y à la focus lorsque le menu se ferme.
- Le remplissage `sf-context-menu-item--chosen` ne fournit qu'un signal visuel. Une ligne sélectionnée nécessite `aria-checked="true"` et le rôle `menuitemradio`. Utilisez `menuitemcheckbox` pour une ligne de case à cocher. `<sf-menu-context>` fournit ces rôles et les contrôles de clavier.
- Gardez l'action primaire disponible en dehors du menu contextuel.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-context-menu` |
| Éléments | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| Modificateurs | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| Tailles | `sf-context-menu--size-1` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-context-menu`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-context-menu-background-color` | Remplir le menu, y compris le pied de page fixe. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | Couleur du libellé de ligne au repos. Les lignes actives, désactivées et celles qui déclenchent une action destructive ont leurs propres couleurs. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | Couleur de la bordure de menu mince. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | Largeur de la bordure du menu. | `var(--sf-px)` |
| `--sf-context-menu-radius` | Le rayon du menu et son ombre. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | Écart entre les bords latéraux et le surlignement de la ligne. Aligne également le texte de l'en-tête de recherche et définit les écarts de chaque côté de la poignée de la barre de défilement. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | Gap au-dessus du point surlignement de la première ligne et au-dessous du dernier. L'en-tête de recherche ajoute ce espacement intérieur au-dessus et au-dessous d'un champ de hauteur de la ligne. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | Rayon de virage de la ligne en vol, sélectionné ou courant. Par défaut, le rayon de contrôle. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | Espace entre les rangées. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | Largeur fixe du panneau dans les menus forés (`submenu="drill"`), y compris les panneaux de réglage. Les mots et les valeurs longs n'étendent pas le panneau. Par défaut, `--sf-popup-menu-max-width`, la largeur maximale du menu pour la densité actuelle. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### Implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-context-menu`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-context-menu--block-space` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-space-1/3)`. | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu[data-sf-sheet]` définit `var(--sf-shadow-modal)`. | `box-shadow` |
| `--sf-context-menu--field-space-x` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-ui-1/2--space-x)`. | — |
| `--sf-context-menu--inner-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-ui-1/3--control-height)`. | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-text-height-1/3)`. | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-ui-1/3--space-x)`. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-text-size-1/3)`. | `font-size` |
| `--sf-context-menu--inset-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu--row-padding)`. | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu--row-padding)`. | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu--row-padding)`. | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu--row-padding)`. | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu--row-padding)`. | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu--row-padding)`. | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))`. | — |
| `--sf-context-menu--label-inset-2` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))`. | — |
| `--sf-context-menu--line` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-text-height-1/2)`. | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-ui-1/2--control-height)`. | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-space-1/2)`. | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-row-radius, var(--sf-radius--ui))`. | `border-radius` |
| `--sf-context-menu--row-step` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `max(var(--sf-context-menu--row-height), var(--sf-d1))`. | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])` définit `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))`. | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-ui-1/2--space-y)`. | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-context-menu--thumb` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-scroll-thumb-width)`. | `--sf-context-menu--track` |
| `--sf-context-menu--track` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu--panel .sf-context-menu-body` définit `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))`. | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu-choice-option.sf-context-menu-item` définit `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))`. | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-background-color, var(--sf-surface-popup))`. | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-radius, var(--sf-radius--surface))`. | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))`. | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))`. | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-padding-block, var(--sf-space-1/4))`. | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))`. | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))`. | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu .sf-context-menu-content` définit `var(--sf-context-menu-padding-block, var(--sf-space-1/4))`. | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content` définit `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))`. | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])` définit `currentColor`. | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content` définit `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))`. | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu-item-switch:dir(rtl)` définit `-1`. | `transform` |
| `--sf-context-menu-switch--seat` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu-item-switch` définit `var(--sf-a2)`. | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu-item-switch` définit `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))`. | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | Aucune valeur par défaut. Exemple de modificateur : `.sf-context-menu-item-switch` définit `var(--sf-context-menu--line)`. | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## Voir aussi

- [Liste déroulante](/fr/components/navigation/dropdown/)
- [Boutons](/fr/components/actions/buttons/)
- [Composante intelligente du menu de contexte](/fr/smart/navigation/context-menu/)
