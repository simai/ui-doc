---
title: "Champs de texte"
description: "Recueillez une valeur courte sur une ligne, par exemple un nom, une adresse e-mail, un mot de passe ou une recherche."
profile: reference
---

# Champs de texte

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

Un champ texte accepte une valeur courte sur une ligne, comme un nom, une adresse e-mail, un mot de passe ou une requête de recherche. Pour les ruptures de ligne, utilisez un [zone de texte](/fr/components/forms/textarea/). Pour les nombres ajustés par incréments, utilisez un [champ de quantité](/fr/components/forms/quantity/).

## Exemple

:::example {id="components/inputs/overview" label="Champ d’adresse e-mail avec texte d’aide"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `label.sf-input`, placez l'étiquette `sf-input-label`, le framework `sf-input-field` contenant un `<input>` natif et le conseil `sf-input-hint-text-wrap`. Un champ avec un bouton d'aide à côté de l'étiquette utilise un balisage différent. Voir [Champ avec aide d'étiquette](#champ-avec-aide-d-étiquette).

- Utilisez `<label class="sf-input">` avec une classe de taille, une classe d'apparence (`sf-input--bordered` ou `sf-input--filled`) et les utilitaires `flex flex-col`. Le script trouve des champs utilisant `label.sf-input`.
- Placez `sf-input-text` à l'intérieur de `sf-input-label` pour l'étiquette. Le script l'associe au champ utilisant `aria-labelledby`, connecte l'inconnu via `aria-describedby` et assigne le champ `id` si elle en manque.
- `sf-input-field` dessine le framework et tient tout dans la ligne d'entrée, y compris une icône principale, un texte `sf-input-right` ou une icône de conseils.
- Le `<input>` natif détient la valeur, `name`, type, `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength` et `pattern`. Le navigateur valide et le soumet sans code supplémentaire.
- Utilisez un marqueur de place pour un exemple du format. Conservez une étiquette séparée.

## Variantes

### Apparence

`sf-input--bordered`, `sf-input--filled` • [Référence des classes](#classes)

Utilisez `sf-input--bordered` pour une bordure mince contre le fond de page ou `sf-input--filled` pour une surface tonale dans des formes et des panneaux denses. Lorsqu'un champ rempli a le focus, il prend le même fond de surface qu'un champ bordé. Les deux variantes se comportent de la même manière dans tous les états. Utilisez une apparence tout au long d'un formulaire.

:::example {id="components/inputs/variants" label="Champs avec bordure et champs à fond plein"}
:::

### Taille

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [Référence des classes](#classes)

Sur ordinateur, les cinq tailles `sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2` et `sf-input--size-3` mesurent respectivement 28, 32, 40, 48 et 56 px de haut, comme les boutons correspondants. La taille s’applique aussi au libellé, à la valeur, aux icônes et au texte d’aide.

Sur les téléphones tactiles, le texte de champ est au moins 16 px pour empêcher iOS Safari de zoomer sur le focus. La hauteur de ligne et la hauteur de champ suivent toujours le réglage de taille. Cette règle s'applique à tous les champs Framework et à vos propres éléments `input`, `textarea` et `select`.

:::example {id="components/inputs/sizes" label="Tailles des champs de texte"}
:::

### Largeur

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Référence des classes](#classes)

Choisissez la largeur en fonction de la valeur attendue. Utilisez `short` pour une largeur de 20 caractères (date, numéro, code), `medium` pour 28 caractères (nom, téléphone) et `long` pour 44 caractères (chemin, e-mail, adresse). Appliquez la classe à la racine (`.sf-input`). Le champ reste dans les limites de cette largeur et de celle de son conteneur. Les largeurs suivent la taille du texte, la densité et la mise en page sur téléphone : 160, 224 et 352 px pour du texte de 16 px ; 140, 196 et 308 px en mode compact et sur téléphone. Sans classe de largeur, le champ remplit son conteneur. Le composant Smart `sf-input` applique la même classe via `width="short | medium | long"` : le champ a ainsi la bonne largeur dès le premier affichage.

:::example {id="components/inputs/width" label="Largeur du champ par valeur"}
:::

### Type de valeur

Définissez l'attribut natif `type` à `text`, `email`, `password`, `search`, `tel`, ou `url`. Avec `autocomplete` et `inputmode`, il sélectionne le clavier du téléphone et les suggestions de remplissage automatique. L'apparence du champ reste la même.

:::example {id="components/inputs/types" label="Adresse e-mail, mot de passe, recherche et téléphone"}
:::

### Composition

Fournissez un libellé. Un astérisque `sf-input-required` signale visuellement un champ obligatoire et reste masqué aux technologies d’assistance. L’attribut `required` du champ communique cette obligation. Le script le définit en présence de l’astérisque. Placez `sf-icon` avant le champ pour indiquer sa fonction. Dans `sf-input-right`, placez le préfixe (par exemple « +7 » ou « https:// ») dans `sf-input-start`, et le suffixe (une unité ou une devise, par exemple) dans `sf-input-text`. Les deux utilisent la couleur de description. `sf-input-shortcut` affiche un raccourci en fin de champ. Une icône `sf-icon sf-icon-hint` en fin de cadre indique une aide et se place dans `sf-input-hint`. Utilisez `sf-input-hint-text-wrap` pour une explication permanente sous le champ.

Utilisez `sf-input--radius-rounded` pour les extrémités complètement arrondies, en préservant l'icône enset, ou `sf-input--radius-square` pour les coins carrés.

:::example {id="components/inputs/composition" label="Composition"}
:::

### Nombre de caractères

Placez le compteur en fin de ligne sous le champ. Utilisez `sf-input-message` pour la ligne, `sf-input-hint-text-wrap` pour l’aide et `sf-input-count` pour le compteur en chiffres de chasse fixe. Masquez la valeur visible aux lecteurs d’écran (`aria-hidden="true"`). Fournissez-la dans un `sf-input-count-said` visuellement masqué, avec `aria-live="polite"`, juste après le conteneur. Le champ Smart actualise ce texte automatiquement ; avec un balisage personnalisé, votre script s’en charge. En cas de dépassement, appliquez `sf-input--over` et `error` au conteneur : la première classe colore le compteur, la seconde ajoute la bordure d’erreur. Le champ Smart applique les deux automatiquement.

:::example {id="components/inputs/counter" label="Nombre de caractères"}
:::

### Masque de saisie

Définissez `data-mask="true"` sur `label.sf-input` ou son entrée pour activer un masque. Fournissez le motif en `data-mask-pattern`, ou les paramètres complets comme JSON dans `data-mask-options` (`{"mask": "+{7}(000)000-00-00"}`). Les paramètres d'entrée ont priorité sur les paramètres d'enveloppement et `data-mask-options` a priorité sur `data-mask-pattern`.

Interpréter la configuration comme suit :

- `0` correspond à un chiffre, `a` à une lettre et `*` à n'importe quel caractère.
- `{…}` marque une partie fixe incluse dans la valeur. Par exemple, `+{7}` affiche `+7` et la valeur démasquée commence par `7`.
- `\` échappa au caractère suivant. Tout autre caractère est un caractère uniquement affiché exclu de la valeur.
- `[` et `]` sont acceptés et ignorés. Dans un masque paresseux, chaque position est facultative.

`data-mask-lazy="false"` affiche immédiatement le motif complet. `data-mask-placeholder-char` règle le caractère qui matérialise une position vide (`_`). Pour un masque numérique, utilisez `{"mask": "Number"}` avec `scale` (nombre de décimales, 2 par défaut), `radix` (`,` par défaut), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros` et `normalizeZeros`. Le masque groupe les chiffres pendant la saisie, puis applique les limites et complète par des zéros lorsque le champ perd le focus.

Utilisez un `type` approprié et validez sur le client et le serveur même en utilisant un masque.

:::example {id="components/inputs/mask" label="Numéro de téléphone avec masque"}
:::

### Champ avec aide d'étiquette

Placez un [bouton d'aide](/fr/smart/feedback/help-mark/) à côté de l'étiquette pour afficher une explication sur demande. À l'intérieur de `<label>`, le bouton deviendrait le contrôle de l'étiquette et en cliquant sur l'étiquette ouvrirait l'indication au lieu de concentrer l'entrée. Utilisez `<div class="sf-input">` pour l'enveloppeur et `<label for>` avec la classe `sf-input-text` pour l'étiquette. Placez le bouton à côté dans `sf-input-label`.

Le script de champ ne trouve automatiquement que `label.sf-input`. Pour un enveloppeur `div`, appelez `SF.Input.setState(wrapper, {})` après `sf-loader-ready`. Il définit `aria-labelledby`, lie le conseil avec `aria-describedby` et utilise les mêmes associations pour afficher les erreurs. Passez l'enveloppe lui-même. La fonction ne monte pas d'un enfant de `div`. Cette forme de champ ne reçoit pas de masque.

:::example {id="components/inputs/help-mark" label="Champ avec un bouton d'aide à côté de son étiquette"}
:::

### Champ avec boutons d'action

Placez les actions Copier, Actualiser ou Supprimer après le champ sur la même ligne. Reprenez la taille du champ, par exemple des boutons de taille 1 pour un champ `sf-input--size-1`. La ligne `flex flex-wrap items-cross-end gap-1` accepte le retour à la ligne. Le champ doté de `grow basis-60` occupe d’abord une fraction de la largeur puis s’étend dans l’espace libre. Réunissez les boutons dans un groupe `flex gap-1` pour qu’ils passent ensemble à la ligne sous le champ. Utilisez `items-cross-end` pour les aligner sur le bas du champ et non sur son libellé.

:::example {id="components/inputs/with-actions" label="Clé API avec boutons"}
:::

## États

Les états de contrôle des attributs d'entrée natifs. Seule une erreur nécessite une classe sur l'enveloppe. Les poignées du composant survolent et appuyent automatiquement les états.

### Désactivé

L'attribut natif `disabled` dims le framework, le texte et l'étiquette. Le champ ne peut pas recevoir de focus et est omis dans les soumissions de formulaire.

:::example {id="components/inputs/state-disabled" label="Champs désactivés dans les deux apparences"}
:::

### Lecture seule

L’attribut natif `readonly` garde le champ accessible au clavier et permet de sélectionner et copier la valeur. Celle-ci est envoyée avec le formulaire. Dans les deux variantes, un champ en lecture seule n’a pas de fond et reçoit une bordure plus claire (`--sf-outline-variant`) qui le distingue des champs modifiables. Le survol et l’appui ne changent pas son aspect.

:::example {id="components/inputs/state-readonly" label="Lecture seule"}
:::

### Erreur

Appliquez `error` à la fois sur l'enveloppe et l'entrée pour donner le framework et indiquer la couleur d'erreur. Placez le message dans l'insigne avec `data-field-message="error"`. Le script définit `aria-invalid="true"` sur l'entrée et associe le message par `aria-errormessage`.

:::example {id="components/inputs/state-error" label="Champs avec des erreurs dans les deux apparences"}
:::

### Focus

Cliquez ou appuyez sur Tab donne la même indication de focus : un bord de 2 px dessiné dans le champ dans la couleur de focus. Sans anneau extérieur, les conteneurs de défilement ne peuvent pas le cliper et les éléments à proximité restent en place. Un champ concentré rempli prend le même fond de surface qu'un champ bordé. Cliquez sur le champ d'exemple ou appuyez sur Tab pour le mettre au point.

:::example {id="components/inputs/state-focus" label="Champ avec le focus"}
:::

## Accessibilité

- Fournissez une étiquette visible et laissez le script le connecter au champ. Dans un panneau compact sans étiquette visible, placez `aria-label` sur l'entrée.
- Les icônes dans le framework sont décoratives et reçoivent `aria-hidden="true"`. L'étiquette et le conseil transmettent leur signification.
- Décrivez l'erreur dans le texte et dites à l'utilisateur comment corriger la valeur.
- Gardez les boutons hors de `<label>` si l'activation ne doit pas concentrer le champ.
- En mode couleurs forcées, l'anneau de mise à l'accent utilise une couleur système. L'icône principale et le texte suivant suivent l'ordre de balisage et basculent les côtés dans les mises en page de droite à gauche.

## JavaScript

`SF.Input.setState(target, state)` modifie l’état du champ. Passez comme `target` un conteneur `label.sf-input` ou l’un de ses enfants. Pour un conteneur `div`, passez le conteneur lui-même. L’état accepte `value`, `disabled`, `error` (ou `invalid`) et `errorMessage`. `value` permet aussi de modifier un champ doté de `readonly` : la saisie utilisateur est bloquée mais les modifications programmatiques restent possibles. Le script affiche l’erreur dans l’aide et crée celle-ci si nécessaire. Une chaîne vide efface le message ; c’est l’application qui rétablit le texte d’aide initial. Un changement de `value` émet sur le champ un événement `input` qui remonte dans le DOM.

Dans l'exemple, la page valide une adresse et affiche l'erreur dans le champ. Le second bouton change la valeur programmatiquement.

:::example {id="components/inputs/set-state" label="Définir l'état du champ à partir du code" preview=sandbox log="input" log_open=false}
:::

La fonction retourne `false` si l'enveloppe ne contient aucune entrée.

Le composant enregistre la classe `Inputs`. `SF.Loader` est disponible lorsque `sf-loader-init` s'enclenche sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('Inputs', callback)` la transmet au rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'Adresse e-mail professionnelle', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

Les paramètres sont `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` ou `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (ou `invalid`) avec `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon` et `mask` avec `maskPattern` ou `maskOptions`. Par défaut, la classe crée un champ obligatoire avec le libellé `Label` et le texte indicatif `placeholder`. Définissez `label`, `required` et `placeholder` explicitement.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-input` |
| Éléments | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| Modificateurs | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| Tailles | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-input`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-input-background-color` | Fond du champ au repos. Les états de focus, d’erreur et de désactivation ont chacun leur propre fond. | `var(--sf-transparent)`, varie selon l'apparence |
| `--sf-input-border-color` | Bordure du champ au repos. | `var(--sf-outline)`, varie selon l'apparence |
| `--sf-input-color` | Couleur du texte saisie. | `inherit` |
| `--sf-input-radius` | Rayon de coin de champ. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | Remplissage en ligne avant et après le contenu. | `calc(var(--sf-space-1) - var(--sf-px))`, varie selon la taille |
| `--sf-input-padding-block` | Remplissage en champ au-dessus et au-dessous du contenu. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varie selon la taille |
| `--sf-input-invalid-border-color` | Bornière de terrain dans l'état d'erreur pour l'apparence bordée. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-input`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--filled` : `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input.error.sf-input--bordered .sf-input-field` : `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field` : `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input.error.sf-input--bordered .sf-input-field` : `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field` : `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field` : `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field` : `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field` : `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field` : `none` | `box-shadow` |
| `--sf-input-field--line-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field` : `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field` : `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field` : `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field` : `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field` : `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-hint` : `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-hint-text-wrap` : `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--bordered .sf-input-hint-text-wrap` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap` : `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field input` : `transparent` | `background-color` |
| `--sf-input-input--color` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--bordered input` : `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 input` : `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 input` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 input` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field input` : `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field input` : `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-label` : `transparent` | `background-color` |
| `--sf-input-label--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-label` : `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-label` : `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-left` : `transparent` | `background-color` |
| `--sf-input-placeholder--color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field input::-webkit-input-placeholder` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-field input::-webkit-input-placeholder` : `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-required` : `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-required` : `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-required` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-required` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-required` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-right` : `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-right` : `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-right` : `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-text` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-input .sf-input-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text` : `var(--sf-text-height-1/3)` | `line-height` |

## Voir aussi

- [Zone de texte](/fr/components/forms/textarea/)
- [Quantité](/fr/components/forms/quantity/)
- [Composante intelligent de champ texte](/fr/smart/forms/inputs/)
