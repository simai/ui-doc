---
title: "Quantité"
description: "Saisissez directement un nombre ou ajustez-le par pas à l’aide des boutons."
profile: reference
---

# Quantité

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

Un champ de quantité permet de saisir un nombre ou de le régler avec les boutons moins et plus. Il convient aux quantités bornées, par exemple des articles, des places ou des participants. Pour du texte libre, utilisez [champ texte](/fr/components/forms/inputs/). Pour une simple saisie numérique avec unité et sans boutons, utilisez `sf-quantity--steppers-none` avec une ligne `sf-quantity-row` et `sf-quantity-unit` après le nombre. [champ de quantité intelligent](/fr/smart/forms/quantity/) construit cette variante avec `steppers="none"`. Dans le mode de ligne de panier `removable`, le bouton moins devient une corbeille à la limite inférieure et la page propose d’annuler la suppression.

## Exemple

:::example {id="components/quantity/overview" label="Champ de quantité des sièges" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `label.sf-quantity`, placez l'étiquette `sf-quantity-label` et `sf-quantity-wrap` contenant le bouton décrément, `<input>` natif et le bouton incrément.

- Utilisez `<label class="sf-quantity">` avec une classe de taille et les utilitaires `flex flex-col`. Le script trouve des champs utilisant `.sf-quantity`.
- Placez `sf-quantity-text` dans `sf-quantity-label` pour l'étiquette. L'astérisque `sf-quantity-required` marque un champ requis. Le script associe l'étiquette à l'entrée en utilisant `aria-labelledby`.
- Sur les deux boutons `sf-quantity-count`, les premiers décréments et le second augmentent la valeur. Utilisez des boutons d'icône neutres et à faible accentuation : `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant` avec `type="button"` et un `aria-label` individuel. Un arrière-plan apparaît uniquement sur le plan plan. `sf-quantity` taille les boutons une étape en dessous du champ, indépendamment de la classe de taille dans le balisage.
- `<input type="text">` avec `inputmode="numeric"` ou `"decimal"` détient la valeur et `name`. Définir les limites et l'incrément avec `min`, `max` et `step`. Le champ utilise le type `text` afin qu'il puisse afficher les numéros dans la page.

## Variantes

### Taille

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [Référence des classes](#classes)

Les cinq tailles correspondent aux champs de texte : 28, 32, 40, 48 et 56 px sur le bureau. Chaque hauteur correspond à un champ de texte de la même taille. Tailles échellent l'étiquette, le champ et les boutons ensemble.

:::example {id="components/quantity/sizes" label="Tailles des champs de quantité"}
:::

### Largeur

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Référence des classes](#classes)

Choisissez la largeur en fonction de la valeur attendue. Utilisez `short` pour une largeur de 20 caractères (date, numéro, code), `medium` pour 28 caractères (nom, téléphone) et `long` pour 44 caractères (chemin, e-mail, adresse). Appliquez la classe à la racine (`.sf-quantity`). Le champ reste dans les limites de cette largeur et de celle de son conteneur. Les largeurs suivent la taille du texte, la densité et la mise en page sur téléphone : 160, 224 et 352 px pour du texte de 16 px ; 140, 196 et 308 px en mode compact et sur téléphone. Sans classe de largeur, le champ remplit son conteneur. Le composant Smart `sf-input-quantity` applique la même classe via `width="short | medium | long"` : le champ a ainsi la bonne largeur dès le premier affichage.

:::example {id="components/quantity/width" label="Largeur du champ de la quantité"}
:::

### Apparence

`sf-quantity--filled` • [Référence des classes](#classes)

Par défaut, le champ a une bordure fine. Dans une fiche dense ou un panneau, `sf-quantity--filled` lui donne un fond teinté et un trait inférieur au lieu de la bordure périphérique, comme `sf-input--filled`. Le fond fonce d’un cran au survol. Pendant la saisie, le champ affiche sa bordure habituelle. Les états d’erreur et désactivé ont leurs propres fonds. Conservez le même style dans le formulaire.

:::example {id="components/quantity/variants" label="Champs avec bordure et champs à fond plein"}
:::

### Limites et échelon

Définissez `min`, `max` et `step` sur l'entrée pour spécifier les limites et l'étape du bouton. Chaque bouton devient désactivé à sa limite correspondante. Lorsque le focus quitte le champ, une valeur saisie manuellement est claquée à la plage sans arrondir à une étape. Un champ vide reste vide. Par défaut, `step` détermine le nombre de décimales.

:::example {id="components/quantity/bounds" label="Étapes entières et fractionnelles"}
:::

### Format du numéro

Le champ formate le numéro dans la page. Définissez une autre locale avec `data-locale` au format `Intl.NumberFormat`. Utilisez `data-precision` pour les décimales et `data-grouping="false"` pour désactiver le regroupement numérique.

:::example {id="components/quantity/formatting" label="Formats numériques selon la langue"}
:::

### Mode de saisie

Par défaut, le champ retire les caractères qui ne peuvent former un nombre. `data-input-mode="strict"` empêche leur saisie ou leur collage. `data-allow-negative="true"` autorise le signe moins. `data-allow-decimal="true"` autorise la partie décimale ; si ce paramètre est omis, les décimales restent permises lorsque la précision est supérieure à zéro. `data-mask="true"` active le masque numérique du Framework : il maintient la valeur entre `min` et `max`, avec le nombre de décimales indiqué et sans séparateur de milliers.

:::example {id="components/quantity/input-modes" label="Saisie stricte et masque numérique"}
:::

## États

Les états de contrôle des attributs d'entrée natifs. Seule une erreur nécessite une classe sur l'enveloppe. Le script active ou désactive chaque bouton en fonction de l'état et de la valeur d'entrée. Les poignées du composant se glissent automatiquement.

### À une limite

Chez `min`, le bouton décrément est désactivé. Chez `max`, le bouton incrément est désactivé.

:::example {id="components/quantity/state-boundary" label="À une limite"}
:::

### Lecture seule

L'attribut `readonly` natif maintient la valeur focalisable et disponible pour copier tout en désactivant les deux boutons.

:::example {id="components/quantity/state-readonly" label="Champ en lecture seule"}
:::

### Désactivé

L'attribut natif `disabled` dims l'ensemble du champ et désactive les deux boutons. La valeur est omise des soumissions de formulaire.

:::example {id="components/quantity/state-disabled" label="Champ désactivé"}
:::

### Erreur

La classe `error` sur le conteneur ajoute une bordure d’erreur. Les boutons moins et plus conservent leurs couleurs. Affichez le message sous le champ dans `sf-quantity-hint-text-wrap` avec `data-field-message="error"`. Cette ligne prend la couleur d’erreur. Le script marque le champ avec `aria-invalid="true"` et lui associe le message par `aria-describedby` et `aria-errormessage`. Hors état d’erreur, la même ligne peut fournir une aide permanente.

:::example {id="components/quantity/state-error" label="Champ avec une erreur"}
:::

### Focus

Le framework ou le bouton de champ ciblé reçoit un contour de focus, que l'utilisateur clique ou presse Tab. Cliquez sur le champ d'exemple ou appuyez sur Tab pour le concentrer.

:::example {id="components/quantity/state-focus" label="Champ avec le focus"}
:::

## Accessibilité

- Donnez au champ une étiquette visible. Donnez à chaque bouton son propre `aria-label` décrivant ce qu'il change, comme.
- Les boutons et entrées sont dans l'ordre de mise en page. Les utilisateurs peuvent taper la valeur ou activer un bouton avec Espace ou Entrée.
- Un lecteur d’écran annonce comme indisponible un bouton désactivé parce qu’une limite est atteinte. Précisez les limites dans le libellé ou le texte d’aide.
- Décrivez les erreurs dans le texte afin que les utilisateurs puissent les identifier indépendamment de la couleur. L'application doit également valider la valeur sur le serveur.
- En mode couleurs forcées, l'anneau de mise à l'accent utilise une couleur système.

## JavaScript

Activer un bouton change la valeur d'une étape et expédie un évènement bouillonnant `change` sur l'entrée. La typisation produit des évènements standard `input` et `change`. Le réinitialisation d'un formulaire restaure la valeur initiale de l'entrée à moins qu'un gestionnaire de réinitialisation n'annuler l'événement.

:::example {id="components/quantity/reset" label="Réinitialiser le formulaire"}
:::

Dans l'exemple, la page recalcule le total de l'ordre sur `change`.

:::example {id="components/quantity/total" label="Montant de la commande selon la quantité" preview=sandbox log="change" log_open=false}
:::

Le composant enregistre la classe `Quantity`. `SF.Loader` est disponible lorsque `sf-loader-init` s'enclenche sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('Quantity', callback)` la transmet au rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'Nombre de places', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'Diminuer le nombre de places', incrementLabel: 'Augmenter le nombre de places'},
  });
  document.querySelector('#order').append(field.render());
}));
```

Les paramètres sont `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` ou `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon` et `incrementIcon`. Par défaut, le champ est facultatif et sans libellé. Indiquez `label` et, si la valeur est obligatoire, `required`. Les boutons sont nommés « Diminuer la valeur » et « Augmenter la valeur » dans la langue de la page. Utilisez `decrementLabel` et `incrementLabel` pour préciser quelle valeur change.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-quantity` |
| Éléments | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| Modificateurs | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| Tailles | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-quantity`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-quantity-background-color` | Fond du champ au repos. L’état d’erreur a son propre fond. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | Bordure du champ au repos. Les états de survol, de pression, d’erreur et de désactivation ont chacun leur propre bordure. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | Largeur de la bordure de terrain de tous les côtés. | `var(--sf-px)` |
| `--sf-quantity-radius` | Rayon de coin de champ. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | Couleur du nombre. L'état désactivé utilise sa propre couleur. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | Espacement intérieur avant le bouton moins et après le bouton plus. Par défaut, il correspond à l’espace libre vertical : les boutons sont ainsi à égale distance des bords. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`, varie selon la taille |
| `--sf-quantity-padding-block` | Remplissage en champ au-dessus et au-dessous du contenu. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varie selon la taille |
| `--sf-quantity-gap` | Lacune entre les boutons et le nombre dans le composant basé sur la classe. Dans la quantité de sf-intput, l'écart est 0, en plaçant les boutons directement à côté du nombre. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | Rayon du coin des boutons moins et plus. | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | Bornière de champ dans l'état d'erreur. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-quantity`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-quantity--inset` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3` : `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3` : `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1` : `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--filled` : `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap` : `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-hint-text-wrap` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap input` : `transparent` | `background-color` |
| `--sf-quantity-input--color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity input` : `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 input` : `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 input` : `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-label` : `transparent` | `background-color` |
| `--sf-quantity-label--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-label` : `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder` : `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-required` : `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-required` : `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-required` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-required` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-required` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-text` : `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-text` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-text` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap` : `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity .sf-quantity-wrap` : `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap` : `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap` : `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## Voir aussi

- [Champs de texte](/fr/components/forms/inputs/)
- [Boutons à icône](/fr/components/actions/icon-buttons/)
