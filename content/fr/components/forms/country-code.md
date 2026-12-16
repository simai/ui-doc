---
title: "Indicatif téléphonique"
description: "Saisissez un numéro de téléphone avec l’indicatif, le drapeau et le masque de saisie du pays sélectionné."
profile: reference
---

# Indicatif téléphonique

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Le champ de code d'appel de pays accepte un numéro de téléphone avec son code d'appel international. Un drapeau identifie le pays, une liste permet à l'utilisateur de le modifier et un masque optionnel formate le numéro pour ce pays. Si votre formulaire accepte des numéros d'un seul pays connu, un [champ texte](/fr/components/forms/inputs/) masqué est suffisant.

## Exemple

:::example {id="components/country-code/overview" label="Numéro de téléphone avec sélection de pays"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `label.sf-country-code`, placez l'étiquette `sf-country-code-label`, le framework `sf-country-code-field` contenant le bouton de pays `sf-country-code-left` et `<input type="tel">` et le conseil `sf-country-code-hint`.

- Utilisez `<label class="sf-country-code">` avec une classe de taille et les utilitaires `flex flex-col`. Mettez les attributs de configuration `data-*` sur cette enveloppe. Le script trouve les champs utilisant `.sf-country-code`.
- Utilisez `sf-country-code-left` avec un `sf-country-code-flag-icon` vide et une flèche `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>` pour le sélecteur de pays. Le script dessine le drapeau et donne au bouton le rôle `button` et un nom accessible.
- Le `<input type="tel">` natif détient le numéro de téléphone, y compris son code d'appel, ainsi que `name` et `required`. Il participe à `FormData`, validation et réinitialise les formulaires. Le script maintient le code d'appel en place comme l'utilisateur tape.
- Le script construit la liste `sf-country-code-list` à partir d'un répertoire de 243 pays. Les noms utilisent la langue définie par `data-locale` ou la langue de la page.
- Définissez le pays initial avec `data-iso2` en utilisant un code ISO 3166-1 tel que `RU`. Définissez `data-max-items` au nombre de pays à afficher depuis le répertoire.

## Variantes

### Choix du pays

`sf-country-code--fixed-dial-code` • [Référence des classes](#classes)

Avec `data-multi-country="true"` (le défaut), en cliquant sur le drapeau ouvre la liste des pays. `data-multi-country="false"` corrige le pays en utilisant `data-iso2` ou `data-dial-code`. Le script supprime la flèche, ajoute `sf-country-code--fixed-dial-code` à l'enveloppe et rend le drapeau non interactif. Utilisez un pays fixe lorsque le formulaire accepte des numéros de ce pays seulement.

:::example {id="components/country-code/modes" label="Choix du pays"}
:::

Si le code entré ne correspond à aucun pays, le script ajoute `sf-country-code--unknown` à l'enveloppe. Un cadre vide remplace le drapeau et le bouton pays identifie le code comme inconnu.

### Taille

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [Référence des classes](#classes)

Les cinq tailles, de `sf-country-code--size-1/3` à `sf-country-code--size-3`, correspondent aux champs de texte. Le champ est aussi grand qu'un bouton de la même taille. Tailles échellent l'étiquette, le framework, le drapeau et la liste ensemble.

:::example {id="components/country-code/sizes" label="Tailles des champs de codes d'appel de pays"}
:::

### Masque de saisie

Sans masque, le numéro reste tel qu'il est entré. `data-use-mask="true"` le formate en utilisant le masque du pays sélectionné. Changer de pays change le masque et conserve la partie entrée du numéro. `data-mask-style="brackets"` met le transporteur ou le code régional entre parenthèses. Pour utiliser un masque personnalisé pour chaque pays, définir `data-mask-pattern` avec `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="Masque de terrain et masque propre à un pays"}
:::

### Liste de pays personnalisée

Pour limiter le choix, insérez dans le conteneur une liste personnalisée : `sf-country-code-list` contient `sf-country-code-items` avec des éléments `sf-country-code-item`. Donnez à chaque élément `data-iso2`, `data-code` et, si nécessaire, un masque `data-mask-pattern`. Son texte visible sert de nom accessible. Dans un masque, `0` représente un chiffre. Utilisez aussi des zéros pour les chiffres de l’indicatif, comme dans le répertoire. Chaque zéro reçoit le chiffre suivant de la valeur. La liste limite les choix mais ne valide pas le numéro. Vérifiez également les pays autorisés sur le serveur.

:::example {id="components/country-code/countries" label="Liste des deux pays"}
:::

## États

L'entrée native contrôle les états désactivés et de focus. La classe de enveloppe `error` indique une erreur. Le script ajoute `open` lorsque la liste est ouverte. Les poignées du composant se glissent automatiquement.

### Ouvrir la liste

Cliquez sur le drapeau ou appuyez sur Entrée, Espace ou une touche fléchée sur le bouton pays pour ouvrir la liste. L'enveloppe reçoit `open`. Sélectionnez un pays, appuyez sur Échapper, cliquez sur hors du champ, ou déplacez le focus loin pour le fermer. Dans l'exemple, un script ouvre la liste en cliquant sur le bouton pays.

:::example {id="components/country-code/state-open" label="Liste de pays ouverte"}
:::

### Désactivé

L'attribut `disabled` natif dims le framework, le drapeau et le texte. Le script ajoute `disabled` à l'enveloppe et désactive le bouton pays.

:::example {id="components/country-code/state-disabled" label="Champ désactivé"}
:::

### Erreur

La classe de wrapper `error` donne au cadre et à la ligne `sf-country-code-hint` sous elle la couleur d'erreur. Le conseil devient le message d'erreur. Associez-le à l'entrée utilisant `aria-describedby` et définissez `aria-invalid="true"` sur l'entrée.

:::example {id="components/country-code/state-error" label="Numéro non valide"}
:::

### Focus

Cliquez ou appuyez sur Tab donne la même indication de focus qu'un champ texte : une bordure de 2 px dessinée dans le champ dans la couleur de focus. Le bouton pays et liste des éléments ont leurs propres bordures de focus clavier. Cliquez sur le champ exemple ou appuyez sur Tab pour le focuser.

:::example {id="components/country-code/state-focus" label="Champ avec le focus"}
:::

## Accessibilité

- Le bouton de pays est un `role="button"` avec `aria-haspopup="listbox"`, `aria-expanded` et un nom accessible identifiant le pays sélectionné, tel que.Pays : Canada.. La liste est un `role="listbox"` et chaque article est un `role="option"` avec `aria-selected`.
- Les touches flèches, la maison et la fin de déplacer focus dans la liste. Saisissez des lettres pour trouver un pays par nom. Entrez ou l'espace le sélectionne. Escape ferme la liste et retourne focus sur le bouton.
- Donnez au champ une étiquette visible. Le script relie l'étiquette et l'indication à l'entrée.
- Un champ obligatoire contenant uniquement le code d'appel de pays est incomplet. Le script définit un message de validation jusqu'à ce que le nombre comprenne des chiffres après le code d'appel.
- L'astérisque et la flèche sont cachés de la technologie d'assistance.

## JavaScript

Sélectionner un pays change la valeur du champ et expédie des évènements `input` et `change` sur l'entrée. Réinitialiser le formulaire restaure le nombre initial et le pays et ferme la liste sans événements supplémentaires.

:::example {id="components/country-code/form" label="Sous une forme" preview=sandbox log="input change" log_console=true log_open=false}
:::

Utilisez `SF.CountryCode.setState(target, state)` pour mettre à jour le champ. Passez l'enveloppe ou l'un de ses enfants comme `target`. Les champs d'État incluent `value`, `disabled`, `open` et `iso2` ou `dialCode` pour sélectionner un pays. Changer `value` ou les expéditions de pays `input` et `change`.

:::example {id="components/country-code/set-state" label="Définir le pays à partir du code" preview=sandbox log="change" log_open=true}
:::

Le composant enregistre la classe `CountryCode`. `SF.Loader` est disponible lorsque `sf-loader-init` s'enclenche sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('CountryCode', callback)` la transmet au rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Téléphone', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

Les paramètres sont `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` ou `brackets`), `showCode`, `maxItems`, `countries` (liste personnalisée avec `iso2`, `dialCode`, `maskPattern` et `label`) et `flagBase`. Par défaut, la classe emploie `Label` comme libellé et un exemple de saisie au format +7. Définissez-les tous les deux explicitement.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-country-code` |
| Éléments | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| Modificateurs | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| Tailles | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-country-code`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-country-code-background-color` | Fond du champ au repos. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | Bordure du champ au repos. Les états de survol, de focus, d’erreur et de désactivation ont chacun leur propre bordure. | `var(--sf-outline)` |
| `--sf-country-code-radius` | Rayon de coin de champ. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | Couleur du numéro de téléphone au repos. L’état désactivé a sa propre couleur. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | Remplissez la liste des pays ouverts. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-country-code`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field` : `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-field` : `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-field` : `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-field` : `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-field` : `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-flag` : `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-flag` : `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-flag` : `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-flag` : `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-flag-icon` : `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon` : `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon` : `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon` : `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon` : `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-hint` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-hint` : `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-hint` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field input` : `transparent` | `background-color` |
| `--sf-country-code-input--color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code input` : `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 input` : `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 input` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 input` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 input` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 input` : `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 input` : `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-item` : `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-item` : `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-item` : `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-item` : `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-label` : `transparent` | `background-color` |
| `--sf-country-code-label--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-label` : `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-left` : `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.open .sf-country-code-list` : `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.open .sf-country-code-list` : `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.open .sf-country-code-list` : `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.open .sf-country-code-list` : `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.open .sf-country-code-list` : `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.open .sf-country-code-list` : `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder` : `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-required` : `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-required` : `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-required` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-required` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-required` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1/2` : `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-text` : `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-text` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code .sf-country-code-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-country-code.sf-country-code--size-1 .sf-country-code-text` : `var(--sf-text-height-1/2)` | `line-height` |

## Voir aussi

- [Champs de texte](/fr/components/forms/inputs/)
- [Drapeau](/fr/components/content/flag/)
- [Composante intelligente de code d'appel de pays](/fr/smart/forms/country-code/)
