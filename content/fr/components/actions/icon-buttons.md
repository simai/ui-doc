---
title: "Boutons à icône"
description: "Lancez une action compacte représentée par une seule icône."
profile: reference
---

# Boutons à icône

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

Un bouton à icône exécute une action sans étiquette visible, comme l'édition, la suppression ou l'ouverture des paramètres. Utilisez-la lorsque l'espace est limité et que l'icône est familière. Si l'action est ambiguë, utilisez un [bouton](/fr/components/actions/buttons/) avec une étiquette texte.

## Exemple

:::example {id="components/icon-buttons/overview" label="Bouton à icône"}
:::

## Balisage

L'exemple utilise un `<button type="button">` natif avec la classe de bloc `sf-icon-button` et des classes pour le contenu (`sf-icon-button--icon`), l'apparence (`sf-icon-button--default`), le schéma de couleur (`sf-icon-button--primary`) et la taille (`sf-icon-button--size-1`). Placez une icône `<i class="sf-icon" aria-hidden="true">` à l'intérieur.

- Alimentation `aria-label`. Il fournit le bouton. Nom accessible uniquement.
- Les couleurs de l'apparence et du schéma ne s'appliquent qu'à la classe de contenu `sf-icon-button--icon` ou `sf-icon-button--close`.
- L'icône étalonne avec le bouton. Il n'a pas besoin de sa propre classe de taille.

## Variantes

Choisissez une valeur pour chaque aspect indépendant du bouton : apparence, schéma, contenu, taille, rayon et position du segment.

### Apparence

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [Référence des classes](#classes)

Comme pour un [bouton](/fr/components/actions/buttons/), l'apparence met l'accent. Utilisez `default` pour l'action primaire, `tonal` pour une action secondaire importante et `outline` pour une action secondaire. Le style le plus léger, `ghost`, montre un fond uniquement sur le hover.

:::example {id="components/icon-buttons/variants" label="Styles des boutons à icône"}
:::

### Sans décoration

`sf-icon-button--plain` • [Référence des classes](#classes)

Utilisez un bouton sans fond pour une icône intégrée à un autre élément : afficher un mot de passe, effacer un champ, ouvrir une aide près d’un titre ou copier un bloc de code. Le fond reste transparent dans tous les états. L’icône est discrète au repos (`--sf-on-surface-variant`), prend la couleur normale au survol (`--sf-on-surface`), puis la couleur principale et un glyphe plein à l’appui ou à l’activation de la bascule (`--sf-primary`). Le contour de focus et la zone cliquable sont identiques à ceux des autres boutons à icône de même taille. Ce style reste neutre et ignore les classes de palette. Pour une action dangereuse ou colorée, utilisez `ghost` ou `outline`. Dans les panneaux et les barres d’outils, choisissez un style avec fond. Sur le composant Smart, définissez `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="Boutons à icône sans fond"}
:::

### Bouton à bascule

`sf-icon-button--toggle` • [Référence des classes](#classes)

Utilisez ce bouton à bascule discret dans une rangée de contrôles, par exemple pour changer de vue, afficher un panneau ou ajouter un favori. L’état est indiqué par le fond ; l’icône reste en contour. À l’arrêt, le bouton n’a ni fond ni bordure et utilise `--sf-on-surface-icon`. Au survol, le fond prend la couleur du conteneur de surface. À l’état actif (`aria-pressed="true"` ou `sf-icon-button--pressed`), le bouton reçoit un fond léger `--sf-primary-container` et une bordure intérieure `--sf-primary` de 1 px, sans changer de dimensions. La bordure permet de reconnaître l’état indépendamment de la couleur. Le style reste neutre et ignore les classes de palette et d’état. Sur le composant Smart [sf-button-icon](/fr/smart/actions/icon-buttons/), utilisez `appearance="toggle"`.

:::example {id="components/icon-buttons/toggle" label="Boutons à bascule"}
:::

### Jeu de couleurs

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [Référence des classes](#classes)

Utilisez `primary` pour une action accentuée, `on-surface` pour une action neutre et `on-surface-variant` pour une action neutre plus discrète. Réservez `danger` aux actions destructrices ou irréversibles telles que Supprimer. Le bouton lance la procédure : demandez confirmation dans [dialogue modal](/fr/smart/overlays/modal/), puis exécutez l’action une fois l’accord donné. Pendant l’opération, utilisez `loading` à la place de `disabled` pour permettre à la boîte de dialogue de rendre le focus au bouton (voir [Désactivé](#désactivé)).

:::example {id="components/icon-buttons/schemes" label="Combinaisons de styles et de palettes"}
:::

Ajoutez `sf-icon-button--on-surface-variant` à côté de `sf-icon-button--on-surface` pour garder le remplissage neutre et la bordure mais utilisez `--sf-on-surface-variant` pour l'icône. En hover, il s'assombrit jusqu'à `on-surface`. Avec le style `default`, l'icône maintient sa couleur `on-surface` contre le remplissage sombre.

| Contexte | Apparence et régime |
|:---|:---|
| Panneau ou barre d'outils de l'éditeur | `ghost` + `on-surface` |
| En-tête de la ligne ou de la boîte de dialogue de la table | `ghost` + `on-surface-variant` |
| Icône dans un champ, à côté d'un titre ou dans un bloc de code | `plain` |
| Ajouter une action dans un en-tête de liste | `default` + `primary` |
| Supprimer un enregistrement | `ghost` ou `outline` + `danger`, suivie d'une confirmation |

### Contenu

`sf-icon-button--icon`, `sf-icon-button--close` • [Référence des classes](#classes)

Utilisez `sf-icon-button--icon` pour une icône de la police `sf-icon`. Utilisez `sf-icon-button--close` pour un [glyphe fermé](/fr/components/actions/close/) construit avec `sf-close`. La classe applique la couleur du schéma au glyphe.

:::example {id="components/icon-buttons/content" label="Icône et croix de fermeture"}
:::

### Taille

Tailles `1/3`, `1/2`, `1`, `2` et `3` échelle le bouton. S'associer à la taille des champs et boutons adjacents dans la même rangée.

:::example {id="components/icon-buttons/sizes" label="Tailles des boutons à icône"}
:::

### Rayon

Le bouton utilise le rayon de commande sémantique (`radius-ui`). Utilisez `radius-square` pour les coins carrés ou `radius-rounded` pour un bouton circulaire. Les boutons d'icône ne partagent pas la variable `--sf-button-radius` utilisée par les boutons étiquetés. Définissez la classe de rayon sur chaque bouton à icône.

:::example {id="components/icon-buttons/radius" label="Rayon des angles du bouton à icône"}
:::

### Segments

Regroupez les boutons voisins avec `segment-start`, `segment-middle` et `segment-end`. Les angles intérieurs deviennent droits et chaque bordure commune n’est tracée qu’une fois. Cette disposition convient aux bascules indépendantes telles que Gras, Italique et Souligné. Donnez au groupe `role="group"` et un nom accessible. En général, [groupe de boutons](/fr/components/actions/button-group/) applique automatiquement les classes de segment. Pour un choix exclusif, tel que l’alignement ou la vue d’une liste, utilisez [Contrôle segmenté](/fr/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="Segments"}
:::

## États

Le bouton répond au saut et appuyez automatiquement.

### Enfoncé

Combinez `active` et `aria-pressed="true"` pour maintenir une bascule enfoncée. Cet état persistant est disponible sur les boutons neutres `outline` ou `ghost` utilisant `on-surface` ou `on-surface-variant`, ainsi que sur les boutons sans fond. Le bouton enfoncé a un fond principal léger et un glyphe plein (`sf-icon--filled`), afin que l’état reste reconnaissable sans se fier uniquement à la couleur. Pour les boutons pleins, teintés, de danger ou principaux, `aria-pressed` ne produit aucun changement visuel et le Framework signale dans la console qu’il ne s’agit pas d’une bascule. Gardez le même nom accessible : l’attribut `aria-pressed` communique l’état.

:::example {id="components/icon-buttons/state-active" label="Enfoncé"}
:::

### Désactivé

L’attribut natif `disabled` atténue tous les styles et empêche aussi bien le focus que l’activation. La classe `disabled` supprime seulement les effets de survol, d’appui et de focus. Pendant une opération, définissez `loading`, `aria-busy="true"` et `aria-disabled="true"` et indiquez le résultat en toutes lettres. Avec `loading`, un indicateur de chargement remplace l’icône et le bouton ignore le pointeur. Il conserve le focus et `Enter` peut encore l’activer ; le gestionnaire doit donc ignorer l’activation tant que `aria-busy` est défini. L’attribut natif `disabled` déplacerait le focus vers `body`, si bien qu’à sa fermeture la boîte de confirmation n’aurait plus de bouton auquel le rendre.

:::example {id="components/icon-buttons/state-disabled" label="Boutons à icône désactivés"}
:::

### Focus

L'onglet sur un bouton montre un anneau `:focus-visible`. Cliquer avec une souris ne le fait pas. L'exemple utilise la classe `focus-visible`, qui est gérée par CSS de la même manière que `:focus-visible`.

:::example {id="components/icon-buttons/state-focus" label="Boutons à icône avec le focus"}
:::

### Chargement

Associez `loading sf-icon-button-state-loading` pour remplacer l’icône par [lanceur](/fr/components/feedback/spinner/) de même taille et bloquer les interactions au pointeur. Le constructeur affiche automatiquement l’indicateur de chargement. Dans un balisage personnalisé, remplacez l’icône par le bloc de l’indicateur. `aria-label` conserve le nom accessible du bouton et `aria-busy="true"` signale l’opération en cours. Avec l’attribut natif `disabled`, l’indicateur utilise la couleur du bouton désactivé. Définissez `--sf-loader--color` pour la remplacer. [lanceur](/fr/components/feedback/spinner/) affiche un arc, ou un anneau complet à 32 % d’opacité si les animations sont réduites.

:::example {id="components/icon-buttons/state-loading" label="Chargement"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="Rafraîchir">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

Voir [Chargement](/fr/components/actions/buttons/#chargement) pour le chargement et les boutons de ralenti côte à côte à chaque taille.

## Accessibilité

- Nommez l'action et son objet dans `aria-label`, comme.Supprimer la rangée.
- Donnez l'icône décorative `aria-hidden="true"`.
- Gardez `aria-label` même si vous fournissez un infobulles `title`. Les utilisateurs de clavier et de touche ne peuvent pas voir ce infobulles.
- Utilisez `aria-pressed` pour une commutation et fournir un signal d'état indépendant de la couleur.
- Utilisez `disabled` natif pour désactiver le bouton.
- L'espacement logique et les bords des segments se reflètent dans les mises en page de droite à gauche.

## JavaScript

Le balisage `sf-icon-button` fonctionne sans JavaScript. Le composant enregistre la classe `IconButtons` qui construit le bouton à partir de `icon`, `size`, `type` (styles possibles : `default`, `tonal`, `outline`, `ghost` ou `plain`), `scheme`, `height` (`low`, `high` ou `highest`), `radius`, `disabled` et `loading` (remplace l’icône par un indicateur de chargement et définit `aria-busy` et `disabled`). Les attributs de `attrs` sont appliqués au bouton. Celui-ci n’émet aucun événement. `SF.Loader` devient disponible lorsque `window` émet `sf-loader-init`. Une fois la classe enregistrée, `SF.Loader.ready('IconButtons', callback)` la transmet à la fonction de rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'Modifier la ligne'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## Classes

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-icon-button` |
| Éléments | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| Modificateurs | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| Tailles | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-icon-button`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-icon-button-background-color` | Fond au repos. Les états de survol, de pression, de focus et de désactivation ont chacun leur propre fond. | `var(--sf-primary)`, varie selon le style et le schéma |
| `--sf-icon-button-color` | Couleur de l’icône et du symbole de fermeture au repos. L’état désactivé a sa propre couleur. | `var(--sf-on-primary)`, varie selon le style et le schéma |
| `--sf-icon-button-border-color` | Couleur de bordure au repos. La bordure est visible si son épaisseur est supérieure à zéro. | `transparent`, varie selon le style |
| `--sf-icon-button-border-width` | Largeur de la bordure de tous les côtés (`var(--sf-px)` pour `outline` et `surface`). | `0`, varie selon le style |
| `--sf-icon-button-radius` | Rayon des angles. | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | Padding avant et après l'icône. | `var(--sf-ui-1--space-y-tightness-default)`, varie selon la taille et l'espacement |
| `--sf-icon-button-padding-block` | Remplissage au-dessus et au-dessous de l'icône. | `var(--sf-ui-1--space-y-tightness-default)`, varie selon la taille et l'espacement |
| `--sf-icon-button-pressed-background-color` | Remplir pour une commutation à son état (`pressed`, `aria-pressed="true"`). Hover, presse et les styles désactivés ont priorité. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | Couleur d'icône d'une commutation dans son état. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-icon-button`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.radius-default` définit `var(--sf-radius--ui)`. | — |
| `--sf-icon-button--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon` définit `var(--sf-icon-button-background-color, var(--sf-primary))`. | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.segment-middle` définit `var(--sf-radius-square)`. | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.segment-start` définit `var(--sf-radius-square)`. | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon` définit `var(--sf-icon-button-border-color, var(--sf-outline))`. | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button--outline:where(:not(.sf-icon-button--close))` définit `solid`. | `border-style` |
| `--sf-icon-button--border-top-left-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.segment-middle` définit `var(--sf-radius-square)`. | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.segment-start` définit `var(--sf-radius-square)`. | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button--outline:where(:not(.sf-icon-button--close))` définit `var(--sf-icon-button-border-width, var(--sf-px))`. | `border-width` |
| `--sf-icon-button--box-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)` définit `inset 0 0 0 var(--sf-px) var(--sf-primary)`. | `box-shadow` |
| `--sf-icon-button--focus-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))` définit `var(--sf-on-primary)`. | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button:not(:disabled):not(.disabled).focus-visible` définit `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)`. | `box-shadow` |
| `--sf-icon-button--join-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary` définit `var(--sf-icon-button-color, var(--sf-on-primary))`. | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon` définit `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)`. | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button--size-1` définit `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`. | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button--size-1` définit `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))`. | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button--size-1` définit `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))`. | `padding-inline-start` |
| `--sf-icon-button--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button--size-1` définit `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`. | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## Voir aussi

- [Boutons](/fr/components/actions/buttons/)
- [Bouton de fermeture](/fr/components/actions/close/)
- [Groupe de boutons](/fr/components/actions/button-group/)
- [Composant intelligent pour boutons d'icône](/fr/smart/actions/icon-buttons/)
