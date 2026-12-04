---
title: "Boutons radio"
description: "Choisissez exactement une option parmi un ensemble de choix mutuellement exclusifs."
profile: reference
---

# Boutons radio

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

Utilisez les boutons radio pour sélectionner une option d'un groupe lorsque tous les choix doivent être visibles. Utilisez [cases à cocher](/fr/components/forms/checkbox/) pour les options indépendantes et une liste déroulante pour une longue liste.

## Exemple

:::example {id="components/radio/overview" label="Groupe de boutons radio"}
:::

## Balisage

L'exemple ci-dessus montre le marquage minimal. À l'intérieur de `label.sf-radio-button`, placez `sf-radio-button-box` contenant `<input type="radio">` et `sf-radio-button-mark`, suivi de `sf-radio-button-container` contenant l'étiquette.

- L'enveloppeur `<label class="sf-radio-button">` avec une classe de taille fournit un nom accessible et une zone cliquant. Le script trouve des boutons radio en utilisant `label.sf-radio-button`.
- Le `<input type="radio">` natif fournit `name`, `value`, `checked` et `disabled`, manipule le focus et participe à la soumission de formulaire. Donnez tous les boutons dans un groupe le même `name`. Placez l'entrée directement dans `sf-radio-button-box`. CSS cache l'entrée native uniquement dans cette position.
- `sf-radio-button-mark` dessine le point dans le bouton sélectionné. Cet élément décoratif reçoit `aria-hidden="true"`.
- Placez le texte dans `sf-radio-button-container`. Mettez l'étiquette `sf-radio-button-text` à l'intérieur de `sf-radio-button-top` ou directement dans le contenant et la description dans `sf-radio-button-description`.
- Un bouton radio basé sur la classe occupe une ligne de texte. Son conteneur définit l'espacement des rangées. Pour un groupe avec espacement standard (40 à la taille `1`, 60 avec une description, ou 32 dans une région compacte), utilisez le [choix d'entrée](/fr/smart/forms/input-choice/) `sf-input-choice` avec `appearance="list"`, ou utilisez des boutons radio intelligents.

## Variantes

### Taille

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [Référence des classes](#classes)

Les trois tailles `sf-radio-button--size-1/2`, `sf-radio-button--size-1` et `sf-radio-button--size-2` correspondent à celles des champs, des cases à cocher et des interrupteurs. L’indicateur, le libellé et la description changent de taille ensemble. Choisissez la même taille que pour les champs et les boutons du formulaire.

:::example {id="components/radio/sizes" label="Taille des boutons radio"}
:::

### Composition

L'étiquette requise donne au bouton un nom accessible. Ajoutez une description avec `sf-radio-button-description`. Pour une indication, placez un [bouton d'aide](/fr/smart/feedback/help-mark/) (`sf-help-mark`) à côté de l'étiquette dans `sf-radio-button-top`. Ce bouton séparé ouvre l'indication sans changer la sélection. Le script associe l'étiquette et la description à l'entrée.

:::example {id="components/radio/composition" label="Étiquette, description et icône"}
:::

### Position de l'indicateur

L'ordre des pièces à l'intérieur de `<label>` détermine la position de l'indicateur. Placez-le au début dans des formes typiques ou à la fin dans des rangées de réglage. Pour un indicateur final, mettez en premier `sf-radio-button-container` et ajoutez `content-main-between` à l'enveloppe.

:::example {id="components/radio/position" label="Position de l'indicateur"}
:::

## États

L'entrée native contrôle tous les états. Seule une erreur nécessite une classe sur l'enveloppe. Le script synchronise les classes `active` et `disabled` avec l'entrée. Les poignées du composant planent automatiquement.

### Sélectionné

L'attribut natif `checked` colorie l'anneau avec la couleur principale et affiche un point. En sélectionnant un bouton, il est possible de supprimer tous les autres boutons avec le même `name`.

:::example {id="components/radio/state-checked" label="Non sélectionné et sélectionné"}
:::

### Désactivé

L'attribut natif `disabled` dims l'indicateur et le texte, indépendamment de la sélection. Le bouton ne peut pas recevoir de focus et est omis dans les soumissions de formulaire.

:::example {id="components/radio/state-disabled" label="Boutons radio désactivés"}
:::

### Erreur

Appliquez `error` sur l'enveloppeur pour donner à l'indicateur une bordure d'erreur. Mettez le message d'erreur dans la description. Le script le connecte à l'entrée, qui reçoit `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="Bouton radio avec erreur"}
:::

### Focus

Lorsque l'utilisateur presse Tab pour mettre le bouton radio en place, `:focus-visible` donne à l'indicateur un anneau de mise en place. L'exemple applique la classe `focus-visible` à l'entrée, que le composant style de la même manière que `:focus-visible`.

:::example {id="components/radio/state-focus" label="Bouton radio avec le focus"}
:::

## Accessibilité

- Enroulez le groupe dans un `<fieldset>` avec un `<legend>`. La légende indique la question partagée, comme dans l'exemple ci-dessus.
- Placez l'étiquette visible dans le même `<label>` que l'entrée.
- L'onglet déplace le focus dans le groupe vers le bouton sélectionné. Les touches flèches changent la sélection au sein du groupe. C'est le comportement du navigateur natif pour les entrées partageant un `name`.
- Décrivez les erreurs dans le texte afin que les utilisateurs puissent les identifier indépendamment de la couleur.
- Un indicateur au début de la ligne suit le bord de départ logique et les miroirs dans les mises en page de droite à gauche. En mode couleurs forcées, l'indicateur utilise les couleurs du système.

## JavaScript

`SF.Radio.setState(input, state)` met à jour le bouton radio natif `checked` et `disabled` propriétés et re dessine l'ensemble du groupe.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

La fonction accepte uniquement `<input type="radio">` et renvoie `false` pour un autre élément. Il ne délivre pas `change`. Le script gère le formulaire se réinitialise automatiquement.

Le composant enregistre la classe `Radio`. `SF.Loader` est disponible lorsque `sf-loader-init` s'enclenche sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('Radio', callback)` la transmet au rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Coursier', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

Les paramètres sont `title`, `description`, `help` (nom de l’icône d’aide), `size` (`1/2`, `1` ou `2`), `name`, `value`, `checked` et `disabled`. Avec `type: 'font'`, la classe construit tout un groupe de vignettes d’exemple. `count` indique leur nombre, `text` l’exemple, `value` et `description` les tableaux de valeurs et de descriptions, et `checked` le numéro de la vignette sélectionnée. Le composant applique `attrs` au champ et la classe de `attrs.class` au conteneur.

## Classes

**`sf-radio-button`**

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-radio-button` |
| Éléments | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| Tailles | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| Rôle | Classes |
| :--- | :--- |

**`sf-radio-group`**

| Rôle | Classes |
| :--- | :--- |

**`sf-radio-text`**

| Rôle | Classes |
| :--- | :--- |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-radio-button`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-radio-button-background-color` | Remplir l'anneau. Focus a son propre rajout. | `transparent` |
| `--sf-radio-button-border-color` | Couleur de l’anneau hors sélection. La sélection, le survol, l’erreur et la désactivation ont chacun leur propre couleur. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | Épaisseur de l'anneau. | `var(--sf-px)` |
| `--sf-radio-button-color` | Couleur du libellé au repos. L’état désactivé a sa propre couleur. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | Largeur et hauteur de l'anneau. | `var(--sf-text-height-1)`, varie selon la taille |
| `--sf-radio-button-gap` | Écart entre le cercle et son étiquette. Toutes les tailles utilisent --sf-space-1/2 pour l'espacement en ligne (12 par défaut, 8 dans les mises en page compactes et sur les téléphones). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | Bordure de l’anneau et fond du point à l’état sélectionné. L’état désactivé a ses propres couleurs. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | Sonnerie de bouton radio dans l'état d'erreur. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### Détails d’implémentation

Les variables restantes sont internes. Les modificateurs les définissent et les parties des composants les lisent. Leurs noms et leur comportement peuvent changer dans n'importe quelle version, donc évitez de les définir dans le code de projet. Les valeurs par défaut proviennent des règles de base des blocs (`.sf-radio-button`, `.sf-radio-wrap`, `.sf-radio-group`, `.sf-radio-text`).

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-radio-button--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-wrap--type-font:hover` : `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button--size-1/2` : `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box` : `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-box` : `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box` : `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box` : `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-container` : `transparent` | `background-color` |
| `--sf-radio-button-description--color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-description` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-description` : `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-description` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark` : `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-mark` : `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark` : `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark` : `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-text` : `transparent` | `background-color` |
| `--sf-radio-button-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-text` : `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button .sf-radio-button-top` : `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top` : `var(--sf-space-1/4)` | `gap` |

## Voir aussi

- [Contrôle par segment](/fr/smart/actions/segmented/) pour choisir un style de type ou d'autres options courtes utilisant des tuiles.
- [Case à cocher](/fr/components/forms/checkbox/)
- [Interrupteur](/fr/components/forms/switch/)
- [Composant intelligent à bouton radio](/fr/smart/forms/radio/)
