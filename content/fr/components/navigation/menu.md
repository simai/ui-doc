---
title: "Menu"
description: "Parcourez les rubriques depuis une barre latérale ou un en-tête et accédez aux niveaux imbriqués par des sous-menus."
profile: reference
---

# Menu

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Un menu mène aux rubriques d’un site, à une zone particulière ou à un espace utilisateur. Il permet de déplier des groupes de rubriques imbriquées. Le même composant convient à une barre latérale verticale, un en-tête horizontal ou une arborescence de documentation. Pour des actions sur l’objet sélectionné, utilisez [menu contextuel](/fr/components/navigation/context-menu/). [composant Smart du menu](/fr/smart/navigation/menu/) construit les menus à partir des données et suit la page courante et l’état des branches. Le script des classes ignore le balisage généré par le composant Smart.

## Exemple

:::example {id="components/menu/overview" label="Menu vertical"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : une liste `<ul class="sf-menu">` dans une `<nav>` avec une `aria-label`, contenant des éléments `<li class="sf-menu-item">`.

- Un article régulier contient un lien `<a class="sf-menu-element">`.
- Une branche contient un `<ul class="sf-menu">` niché et un texte d'étiquette directement dans le `<li>`. Le script transforme l'étiquette en un bouton de commutation `sf-menu-element` avec un chevron, ajoute `aria-expanded` et `aria-controls` et cache le sous-menu effondré. Chaque sous-menu a un `id` unique référencé par son commutation `aria-controls`.
- Lors de l'initialisation, un lien avec des sous-sections (`<a class="sf-menu-element" href>` et une liste nichée) devient un lien et un bouton chevron séparé. Le lien se dirige vers la page et le bouton élargit la branche.
- Le script enveloppe l'étiquette dans `sf-menu-element-wrap` et `sf-menu-element-text` et attribue son niveau de `sf-menu-element--level-1` à `--level-4`. Vous pouvez omettre ces classes de la source.
- Les attributs d'article incluent `icon="name"` pour une icône principale, `trailing-icon="name"` pour remplacer la branche chevron et `text="Texte"` pour fournir une étiquette quand aucun n'apparaît dans le balisage.
- Le Loader charge le menu par la classe `sf-menu` avec des icônes et des boutons à icône. Configurez l'état dans le balisage. Le composant ne présente aucune méthode ou événement public.

## Variantes

### Apparence

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [référence](#classes)

Le menu par défaut est vertical et convient à une barre latérale, un catalogue ou une page de réglages. Les lignes utilisent le style de navigation (`sf-menu--navigation`, ci-dessous) : sans bordure, espacées de 4 px, avec la page courante mise en évidence. L’ancien style (bordure de 1 px autour de chaque ligne, intervalles de 8 px et absence d’indication de la page courante) reste disponible sous `sf-menu--framed` jusqu’au 1ᵉʳ janvier 2027. Loader consigne son utilisation dans `SF.deprecations`. Appliquez `sf-menu--horizontal` uniquement à la liste racine pour disposer en ligne les rubriques de premier niveau dans un en-tête. Utilisez `sf-menu--documentation-tree` pour une arborescence de documentation compacte, sans bordure et avec un retrait par niveau.

:::example {id="components/menu/layouts" label="Menus verticaux et horizontaux"}
:::

### Navigation de l’en-tête

`sf-menu--navigation`, `sf-menu--horizontal` • [référence](#classes)

Appliquez `sf-menu--navigation` à la liste racine pour les rubriques du site dans l’en-tête. Les lignes n’ont ni bordure ni fond au repos. Le survol utilise `--sf-surface-state-select` (même fond à 8 % que dans les autres listes et menus), et l’appui utilise `--sf-surface-state-active`. Le sous-menu ouvert permet d’identifier sa branche sans fond particulier. La page courante (`aria-current="page"` ou `"true"` sur l’élément ou son lien) se distingue par le fond de navigation `--sf-primary-container-active` (20 % de la couleur principale en thème clair, 32 % en thème sombre), par `--sf-on-primary-container` pour le texte et l’icône et par un libellé de graisse moyenne. Le survol conserve cette mise en évidence. La hauteur, les espacements et la police correspondent à ceux d’une ligne de menu ordinaire. Cela fonctionne avec ou sans `sf-menu--horizontal`. En mode de couleurs forcées, la page courante se distingue par une bordure.

La ligne de section reste sur une ligne. Si elle ne correspond pas à un écran étroit, utilisez un enveloppeur de défilement horizontal (`overflow-x-auto`), comme dans l'exemple, ou déplacez les sections dans le menu d'en-tête.

:::example {id="components/menu/navigation" label="Sections du site dans l'en-tête"}
:::

### Sous-menus horizontaux

Le premier sous-menu s’ouvre vers le bas, les suivants sur le côté. Chaque panneau présente ses éléments à la verticale. Au premier niveau, le chevron pointe vers le bas lorsque le menu est fermé et vers le haut lorsqu’il est ouvert. Aux niveaux suivants, il indique toujours ›, même si le panneau s’ouvre de l’autre côté faute de place. Le panneau se décale pour rester à l’écran. Ses angles ont un rayon de 8 px (`--sf-radius--surface`). Il s’ouvre à 4 px sous sa ligne ou à côté du panneau parent. Le texte commence à 16 px du bord du panneau (12 px en mode compact et sur téléphone). À la souris, le sous-menu s’ouvre après 300 ms de survol et se ferme 500 ms après la sortie du pointeur de la ligne et du panneau. À l’initialisation, un élément `a.sf-menu-element[href]` contenant un menu imbriqué se scinde en lien de navigation et en bouton d’ouverture. Chaque sous-menu possède son propre identifiant (`<menu>--submenu-1-2`, d’après sa position depuis la racine) et chaque attribut `aria-controls` désigne le panneau correspondant. Ouvrir une rubrique de premier niveau ferme sa voisine. Cliquer hors du menu ferme la branche ouverte. Les côtés logiques inversent le sens d’ouverture lorsque l’écriture va de droite à gauche. Les éléments du menu horizontal restent sur une ligne. Sur les écrans étroits, présentez-les à la verticale dans un volet latéral.

:::example {id="components/menu/horizontal" label="Menu horizontal"}
:::

### Niveaux d’imbrication

Chaque sous-menu est une liste `sf-menu` nichée. Le script distingue quatre niveaux et styles de niveaux plus profonds comme le niveau quatre. Divisez les structures plus profondes en menus ou pages séparés.

:::example {id="components/menu/nesting" label="Quatre niveaux de menu"}
:::

### Icônes

`icon` ajoute une icône avant l'étiquette de l'élément ou de la branche. `trailing-icon` remplace le chevron de la branche par une icône personnalisée.

:::example {id="components/menu/icons" label="Icônes"}
:::

### Densité

À densité compacte (`data-sf-density="compact"` sur une région ou `<html>`), les lignes rétrécissent de 40 px à 32 px et utilisent du texte 14/20. La densité compacte change les métriques des lignes. Pour afficher une colonne uniquement sur icône, utilisez `sf-menu--rail` (ci-dessous).

:::example {id="components/menu/density" label="Densité régulière et compacte"}
:::

### Compteurs et traits verticaux

`sf-menu--rail` • [référence](#classes)

Placez un `.sf-badge` avec `data-count` à l'intérieur de `sf-menu-element-wrap`, après `sf-menu-element-text`. Le compteur se trouve à la fin de la rangée, montre `99+` au-dessus du seuil et se cache à `0`. Son annonce devient partie du nom de lien, tel que.Inbox, 3 non lu.

Appliquez `sf-menu--rail` à la liste des racines pour une colonne étroite de sections de niveau supérieur. Seule l'icône ou l'avatar est visible. Le texte caché reste partie du nom du lien accessible. Le compteur se déplace vers l'icône du coin supérieur, comme une taille `1` [insigne ancré](/fr/components/feedback/badges/#badge-ancré), avec un anneau. Les branches ferroviaires restent effondrées. Le compact [menu d'administration](/fr/sets/admin/admin-menu/) déplace également un compteur d'éléments sur son icône.

:::example {id="components/menu/compact" label="Compteurs et traits verticaux"}
:::

### Groupes de sections

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [classes](#classes)

Un groupe place une rubrique au-dessus de ses propres éléments de haut niveau, comme dans une navigation du site ou la barre latérale des paramètres. Utilisez cette balise :

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">Site</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

Le texte du titre s’aligne sur les libellés des lignes. Dans une colonne, il reprend leur hauteur, leur corps et leur graisse avec une couleur plus discrète (`--sf-on-surface-variant`). Un petit espace sépare les groupes. Pour un groupe repliable, utilisez `<button class="sf-menu-group-heading">` avec `aria-expanded` : le survol ajoute un fond léger et le focus un contour standard. Un indicateur d’état facultatif `.sf-dot` se place en fin de ligne avant le compteur. Son texte destiné aux lecteurs d’écran figure à côté dans un `.sf-menu-element-status` visuellement masqué.

Le script de menu basé sur la classe traite un élément avec une liste nichée comme une branche. Pour générer et effondrer des groupes à partir de données, utilisez le [composant Smart du menu](/fr/smart/navigation/menu/#groupes-de-rubriques). Ces classes fournissent leur style.

:::example {id="components/menu/groups" label="Groupes de classes"}
:::

## États

### Élément actif

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [référence](#classes)

Donnez le lien de page actuel `aria-current="page"`. Dans `sf-menu--documentation-tree` et `sf-menu--navigation`, l'élément reçoit le surbrillance de navigation (`--sf-primary-container-active`) et une étiquette de poids moyen. Menus verticaux et horizontaux sans ces modificateurs utilisent l'attribut pour les lecteurs d'écran sans surbrillance visuelle.

Une branche repliée contenant la page courante reçoit un libellé de graisse moyenne. Le menu repère cette page dans le balisage de la branche ou, en l’absence de liste, grâce à `sf-menu-element--holds-current`. Avec `sf-menu--bordered` sur la liste racine (fine bordure `--sf-outline-variant` et angles arrondis de la surface), un trait `--sf-primary` de 2 px longe la bordure sur toute la hauteur de la ligne. Le chevron reste neutre et signale le niveau imbriqué. Dans une barre de navigation étroite, l’élément courant est mis en évidence. Un élément dont la page courante est masquée porte le même trait sur le bord de début de colonne.

Dans un menu horizontal, la rubrique de premier niveau qui représente ou contient la page courante affiche un libellé de graisse moyenne et un trait de 2 px sous l’élément entier, comme un onglet au bord de l’en-tête. Appliquez `sf-menu--indicator-fill` à la liste racine pour utiliser un fond de navigation à la place, par exemple sur un en-tête sans bordure inférieure. Une branche ouverte utilise un fond de sélection neutre. Dans les sous-menus, les lignes du chemin courant reçoivent un libellé de graisse moyenne et un trait sur le bord de début du panneau.

Une colonne de navigation ou de documentation du site supporte jusqu'à quatre niveaux.

Dans l'exemple du milieu, la page actuelle,.Pomps,. se trouve à l'intérieur de la branche effondrée. La ligne à la bordure de la colonne marque son emplacement.

:::example {id="components/menu/state-current" label="Élément actif"}
:::

### Branches dépliées et branches désactivées

Ajoutez `open` à une branche pour étendre son sous-menu en charge. Le script le commuta ensuite. Un attribut ou classe `disabled` empêche l'expansion et affaiblit l'étiquette. Omettre les liens non disponibles de la navigation lorsque possible.

:::example {id="components/menu/states" label="Branches dépliées et branches désactivées"}
:::

## Accessibilité

- Enroulez le menu dans `<nav>` avec un `aria-label` ou `aria-labelledby`. Maintenez la liste native et reliez la sémantique et omettez `role="menu"`.
- Une branche commutant est un bouton avec `aria-expanded` et `aria-controls`. Le script les tient à jour.
- Marquez la page actuelle avec `aria-current="page"`.

| Clé | Résultat |
|:---|:---|
| `Enter` ou `Space` sur une branche | Ouvra ou ferme le sous-menu |
| `Escape` dans un menu horizontal | Ferme la branche actuelle et renvoie le focus à son bouton |
| `Tab` | Déplacement par les liens et les branches en ordre |

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-menu` |
| Éléments | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| Modificateurs | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-menu`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-menu-background-color` | Contexte derrière la liste entière. Transparent par défaut. | `transparent` |
| `--sf-menu-gap` | Espace entre les lignes de liste. L'arbre de documentation utilise un espace plus petit. | `var(--sf-space-1/3)` (variables par variante) |
| `--sf-menu-item-color` | Couleur du texte et de l’icône de la ligne au repos. Les lignes désactivées ont une couleur distincte. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | Fond de la ligne au repos. Les branches survolées et les branches dépliées ont chacune leur propre fond. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | Couleur de la fine bordure de ligne au repos. Les branches survolées et les branches dépliées ont chacune leur propre couleur. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | Le rayon de la rangée. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | Couleur du sous-menu horizontal remplissage et du contour du compteur à l'intérieur du panneau. | `var(--sf-surface-popup)` (varie par orientation) |
| `--sf-menu-submenu-border-color` | Couleur de bordure du panneau du sous-menu horizontal. | `var(--sf-outline-variant)` (varie par orientation) |
| `--sf-menu-submenu-radius` | Rayon de coin du panneau du sous-menu horizontal. | `var(--sf-radius--surface)` (varie par orientation) |
| `--sf-menu-sticky-top` | Décalage supérieur pour un menu collant (`sticky`). Réglez-le à la hauteur de l'en-tête fixe au-dessus. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### Implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-menu`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-menu--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu` définit `var(--sf-px)`. | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))` définit `var(--sf-menu-gap, var(--sf-space-1/4))`. | `gap` |
| `--sf-menu--inset` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu` définit `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))`. | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu` définit `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))`. | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)` définit `var(--sf-menu--border-width, var(--sf-px))`. | `inset-inline-start` |
| `--sf-menu--radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu` définit `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))`. | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)` définit `var(--sf-space-1/2)`. | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element > button.sf-icon-button` définit `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))`. | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element > button.sf-icon-button` définit `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))`. | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element > button.sf-icon-button` définit `var(--sf-ui-1--control-height)`. | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button` définit `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))`. | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-item:has(> .sf-menu-element--level-1)` définit `var(--sf-space-1)`. | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-item:has(> .sf-menu-element--level-2)` définit `var(--sf-space-1)`. | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-item:has(> .sf-menu-element--level-3)` définit `var(--sf-space-1)`. | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--documentation-tree .sf-menu-element` définit `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)`. | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--documentation-tree .sf-menu-element` définit `var(--sf-space-1/2)`. | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element` définit `var(--sf-menu-item-background-color, var(--sf-transparent))`. | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element` définit `var(--sf-menu-item-border-color, var(--sf-surface-container))`. | `border-color` |
| `--sf-menu-element--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element` définit `var(--sf-px)`. | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element` définit `var(--sf-menu-item-color, var(--sf-on-surface))`. | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-menu-element--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head` définit `var(--sf-font-weight-medium)`. | `font-weight` |
| `--sf-menu-element--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element` définit `var(--sf-space-1/3)`. | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small` définit `var(--sf-text-height-1/2)`. | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link` définit `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)`. | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--documentation-tree .sf-menu-element` définit `calc(var(--sf-px) * 0)`. | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element` définit `var(--sf-space-1/2)`. | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element--level-1` définit `var(--sf-menu--row-padding, var(--sf-space-1))`. | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--documentation-tree .sf-menu-element` définit `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)`. | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu.sf-menu--documentation-tree .sf-menu-element` définit `calc(var(--sf-px) * 0)`. | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-element` définit `var(--sf-menu-item-radius, var(--sf-radius--ui))`. | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu-group-heading` définit `var(--sf-px)`. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu .sf-menu-item` définit `transparent`. | `background-color` |
| `--sf-menu-item--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu .sf-menu-item` définit `var(--sf-space-1/3)`. | `gap` |
| `--sf-menu-path--block-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element` définit `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))`. | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element` définit `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))`. | `top`, `inset-block` |

## Voir aussi

- [Menu contextuel](/fr/components/navigation/context-menu/)
- [Fil d’Ariane](/fr/components/navigation/breadcrumbs/)
- [Composant intelligent de menu](/fr/smart/navigation/menu/)
- [Composant intelligent du menu d'administration](/fr/sets/admin/admin-menu/)
