---
title: "Zone de texte"
description: "Entrez un commentaire, une description ou un autre texte couvrant plusieurs lignes."
profile: reference
---

# Zone de texte

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

Une zone de texte accepte un commentaire, une description ou un autre texte libre avec des ruptures de ligne. Pour une courte valeur sur une ligne, utilisez un [champ texte](/fr/components/forms/inputs/).

## Exemple

:::example {id="components/textarea/overview" label="Champ de commentaire avec texte d’aide"}
:::

## Balisage

L'exemple ci-dessus montre le marquage minimum. À l'intérieur de `label.sf-textarea`, placez l'étiquette `sf-textarea-label`, le `<textarea>` natif et le conseil `sf-textarea-hint-text-wrap`.

- Utilisez `<label class="sf-textarea">` avec une classe de taille, une classe d'apparence (`sf-textarea--bordered` ou `sf-textarea--filled`) et les utilitaires `flex flex-col`. Le script trouve des champs utilisant `label.sf-textarea`.
- Placez `sf-textarea-text` à l'intérieur de `sf-textarea-label` pour l'étiquette. Le script l'associe au champ utilisant `aria-labelledby`, connecte l'inconnu via `aria-describedby` et assigne le champ `id` si elle en manque.
- Le `<textarea>` natif détient la valeur, `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck` et `wrap`. Le navigateur valide et le soumet sans code supplémentaire. Définissez le nombre de lignes visibles avec `rows`.
- Le conseil est facultatif. Gardez une étiquette séparée car le marqueur de place disparaît comme le type d'utilisateur.

## Variantes

### Apparence

`sf-textarea--bordered`, `sf-textarea--filled` • [Référence des classes](#classes)

Utilisez `sf-textarea--bordered` pour une bordure mince contre le fond de page ou `sf-textarea--filled` pour une surface tonale dans des formes denses à l'intérieur des cartes. Lorsqu'un champ rempli a le focus, il prend le même fond de surface qu'un champ bordé. Les deux variantes se comportent de la même manière dans tous les états. Utilisez une apparence tout au long d'un formulaire.

:::example {id="components/textarea/variants" label="Champs avec bordure et champs à fond plein"}
:::

### Sans bordure

`sf-textarea--flush` • [Référence des classes](#classes)

Utilisez `sf-textarea--flush` dans un contrôle composite comme une zone de rédaction de message : le parent fournit alors la bordure, le fond, l’ombre et l’indicateur de focus. Le champ n’a en propre ni bordure, ni fond, ni ombre, ni arrondis, ni espacement intérieur horizontal, ni poignée de redimensionnement, ni contour de focus, y compris au survol et à l’appui. Son espacement vertical correspond à celui d’un champ à bordure, épaisseur de bordure comprise. Le texte s’aligne sur les champs et boutons de même taille ; sur une seule ligne, la zone a la même hauteur. La hauteur automatique (`data-auto-grow`, `data-min-rows`, `data-max-rows`) fonctionne comme dans les autres variantes.

Afficher le focus sur le contrôle composite en utilisant un contour avec `:has(:focus-visible)`, comme dans l'exemple. Le champ lui-même dessine aucun indicateur de focus. Donnez au champ un nom accessible par une étiquette visible ou `aria-label`. Le parent contrôle le espacement intérieur autour du texte. `--sf-textarea-padding-block` et `--sf-textarea-padding-inline` ajustent toujours le propre espacement intérieur.

:::example {id="components/textarea/flush" label="Sans bordure"}
:::

### Taille

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [Référence des classes](#classes)

Les cinq tailles `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2` et `sf-textarea--size-3` correspondent à celles des champs de texte et des boutons. Sur une ligne, la zone a la hauteur du champ de même taille (28, 32, 40, 48 ou 56 px sur ordinateur). La taille ajuste ensemble le libellé, le texte, l’aide et l’espacement intérieur. Reprenez la taille des autres champs et boutons du formulaire.

Sur les téléphones tactiles, le texte de champ est au moins 16 px pour empêcher iOS Safari de zoomer sur le focus. La hauteur de ligne et la hauteur de champ suivent toujours le réglage de taille. Cette règle s'applique à tous les champs Framework et à vos propres éléments `input`, `textarea` et `select`.

:::example {id="components/textarea/sizes" label="Tailles des zones de texte"}
:::

### Largeur

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Référence des classes](#classes)

Choisissez la largeur en fonction de la valeur attendue. Utilisez `short` pour une largeur de 20 caractères (date, numéro, code), `medium` pour 28 caractères (nom, téléphone) et `long` pour 44 caractères (chemin, e-mail, adresse). Appliquez la classe à la racine (`.sf-textarea`). Le champ reste dans les limites de cette largeur et de celle de son conteneur. Les largeurs suivent la taille du texte, la densité et la mise en page sur téléphone : 160, 224 et 352 px pour du texte de 16 px ; 140, 196 et 308 px en mode compact et sur téléphone. Sans classe de largeur, le champ remplit son conteneur. Le composant Smart `sf-input-textarea` applique la même classe via `width="short | medium | long"` : le champ a ainsi la bonne largeur dès le premier affichage.

:::example {id="components/textarea/width" label="Largeurs de la zone de texte"}
:::

### Composition

Un libellé est obligatoire. L’astérisque `sf-textarea-required` indique visuellement que le champ est obligatoire et reste masqué aux technologies d’assistance. Réglez `required` sur `<textarea>` pour communiquer cette obligation. Si le libellé contient l’astérisque, le script définit `required` automatiquement. Utilisez `sf-textarea-hint-text-wrap` pour une aide permanente sous le champ.

:::example {id="components/textarea/composition" label="Composition"}
:::

### Redimensionnement

`sf-textarea--resize` • [Référence des classes](#classes)

Le champ n'a pas de poignée redimensionnée par défaut. Dans les formulaires, il croît avec le texte (voir.Hauteur automatique ). Utilisez `sf-textarea--resize` uniquement lorsqu'un champ à hauteur fixe a besoin d'une poignée redimensionnée verticale. Les écrans tactiles ne montrent jamais la poignée parce que la cible de coin est trop petite pour un doigt.

:::example {id="components/textarea/resize" label="Modes de redimensionnement"}
:::

### Hauteur automatique

`sf-textarea--auto-grow` • [Référence des classes](#classes)

Définissez `data-auto-grow` sur `<textarea>`, ou appliquez `sf-textarea--auto-grow` à la racine, pour adapter la hauteur du champ au contenu. Utilisez `data-min-rows` (1 par défaut) et `data-max-rows` (aucun maximum par défaut) pour fixer ses limites. À la hauteur maximale, la zone défile intérieurement. Elle rétrécit si l’on retire du texte. Une ligne correspond à la hauteur d’un champ de même taille ; chaque ligne supplémentaire ajoute une hauteur de ligne. Le redimensionnement manuel est désactivé et `Enter` insère un saut de ligne. Côté script, utilisez `autoGrow`, `minRows` et `maxRows`.

:::example {id="components/textarea/auto-grow" label="Hauteur automatique"}
:::

### Nombre de caractères

`sf-textarea--over` • [Référence des classes](#classes)

Placez le compteur en fin de ligne sous le champ. Utilisez `sf-textarea-message` pour la ligne, `sf-textarea-hint-text-wrap` pour l’aide et `sf-textarea-count` pour le compteur en chiffres de chasse fixe. Masquez le compteur visible aux lecteurs d’écran et fournissez sa valeur dans un `sf-textarea-count-said` visuellement masqué, avec `aria-live="polite"`, juste après le conteneur. Au-delà de la limite, appliquez `sf-textarea--over` et `error` au conteneur : la première classe colore le compteur et la seconde ajoute la bordure d’erreur. Le champ Smart affiche le compteur dès 80 % de la limite et applique les deux classes en cas de dépassement.

:::example {id="components/textarea/counter" label="Nombre de caractères"}
:::

### Code

`sf-textarea--code` • [Référence des classes](#classes)

`sf-textarea--code` affiche le texte dans une police de code monoespace sans enveloppement. Les lignes longues défilent horizontalement dans le champ. Pour désactiver la vérification orthographique, donnez à `<textarea>` l'attribut `spellcheck="false"`.

:::example {id="components/textarea/code" label="Champ de code"}
:::

### Masque de saisie

Utilisez un masque uniquement pour un format multiligne spécifique. Définissez `data-mask="true"` et `data-mask-pattern` sur `<textarea>` pour l'activer. Dans le modèle, `0` représente un chiffre. Le masque insère d'autres caractères, y compris la rupture de ligne `&#10;`. Laissez le texte libre démasqué.

:::example {id="components/textarea/mask" label="Champ masqué à deux lignes"}
:::

## États

Les états de contrôle des attributs `<textarea>` natifs. Seule une erreur nécessite une classe sur l'enveloppe. Les poignées du composant planent automatiquement.

### Désactivé

L'attribut natif `disabled` dims le champ et son texte. Le champ ne peut pas recevoir de focus et est omis dans les soumissions de formulaire.

:::example {id="components/textarea/state-disabled" label="Champs désactivés dans les deux apparences"}
:::

### Lecture seule

L’attribut natif `readonly` permet au champ de recevoir le focus et à l’utilisateur de sélectionner et de copier le texte. La valeur est envoyée avec le formulaire. Les deux variantes suppriment le fond et utilisent une bordure plus claire (`--sf-outline-variant`). Le survol ne modifie pas leur apparence.

:::example {id="components/textarea/state-readonly" label="Lecture seule"}
:::

### Erreur

Définissez `error` sur l'enveloppe et `<textarea>` pour donner la bordure et indiquer la couleur d'erreur. Mettez le message d'erreur dans l'indication avec `data-field-message="error"`. Le script marque le champ avec `aria-invalid="true"` et connecte le message en utilisant `aria-errormessage`.

:::example {id="components/textarea/state-error" label="Champs avec des erreurs dans les deux apparences"}
:::

### Focus

Cliquez ou appuyez sur Tab donne la même indication de focus : un bord de 2 px dessiné dans le champ dans la couleur de focus, sans anneau extérieur. Un champ concentré rempli prend le même fond de surface qu'un champ bordé. Cliquez sur le champ d'exemple ou appuyez sur Tab pour le mettre au point.

:::example {id="components/textarea/state-focus" label="Champ avec le focus"}
:::

## Accessibilité

- Fournissez une étiquette visible et laissez le script le connecter au champ. S'il n'y a pas d'étiquette visible, mettez `aria-label` sur `<textarea>`.
- Le script associe des conseils et des messages d'erreur au champ en utilisant `aria-describedby`. Expliquez comment corriger la valeur dans le message d'erreur.
- Écrivez la limite de caractères dans le conseil. Avec `maxlength` seul, le navigateur tronque silencieusement l'entrée.
- Décrivez les erreurs dans le texte afin que les utilisateurs puissent les identifier indépendamment de la couleur. En mode couleurs forcées, l'anneau de mise à l'accent utilise une couleur système.
- Entrez Insérer une rupture de ligne sans soumettre le formulaire.

## JavaScript

`SF.Textarea.setState(target, state)` modifie l’état du champ. Passez le conteneur ou l’un de ses enfants comme `target`. L’état comprend `value`, `disabled`, `error` (ou `invalid`) et `errorMessage`. Le script écrit les erreurs dans l’aide et crée celle-ci au besoin. Une chaîne vide efface le message ; l’application rétablit le texte d’aide initial. Si `value` change, le champ reçoit un événement `input`.

Dans l'exemple, la page vérifie la longueur des commentaires sur la soumission et efface l'erreur une fois que le commentaire est assez long.

:::example {id="components/textarea/set-state" label="Définir une erreur à partir du code" preview=sandbox}
:::

La fonction retourne `false` si l'enveloppe ne contient pas de `<textarea>`.

Le composant enregistre la classe `Textarea`. `SF.Loader` est disponible lorsque `sf-loader-init` s'enclenche sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('Textarea', callback)` la transmet au rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'Commentaire', name: 'comment', required: false, placeholder: '', hint: '500 caractères maximum', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

Les paramètres sont `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` ou `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (ou `invalid`) avec `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap` et `mask` avec `maskPattern` ou `maskOptions`. Sans paramètres, le champ est facultatif et ne possède ni libellé ni texte indicatif. Définissez `label` et fournissez `required` et `placeholder` si nécessaire.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-textarea` |
| Éléments | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| Modificateurs | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| Tailles | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-textarea`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-textarea-background-color` | Fond du champ au repos. Le survol, le focus, la lecture seule, l’erreur et la désactivation ont chacun leur propre fond. | `var(--sf-transparent)`, varie selon l'apparence |
| `--sf-textarea-border-color` | Bordure du champ au repos. | `var(--sf-outline)`, varie selon l'apparence |
| `--sf-textarea-color` | Couleur du texte saisie. L'état désactivé utilise sa propre couleur. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | Rayon de coin de champ. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | Remplissage en ligne avant et après le texte. | `calc(var(--sf-space-1) - var(--sf-px))`, varie selon la taille |
| `--sf-textarea-padding-block` | Espacement intérieur au-dessus et au-dessous du texte. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varie selon la taille |
| `--sf-textarea-invalid-border-color` | Bornière de terrain dans l'état d'erreur pour l'apparence bordée. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-textarea`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea` : `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--filled` : `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--auto-grow textarea[rows]` : `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])` : `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-hint-text-wrap` : `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap` : `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-label` : `transparent` | `background-color` |
| `--sf-textarea-label--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-label` : `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea::-webkit-input-placeholder` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea::-webkit-input-placeholder` : `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-required` : `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-required` : `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 .sf-textarea-required` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-required` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 .sf-textarea-required` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-text` : `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 .sf-textarea-text` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea .sf-textarea-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 .sf-textarea-text` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--bordered textarea` : `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea` : `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--bordered textarea` : `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea` : `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea` : `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea` : `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea` : `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea textarea:not(:disabled):not(.disabled):focus` : `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--bordered textarea` : `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea` : `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea` : `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea` : `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 textarea` : `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 textarea` : `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 textarea` : `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-textarea.sf-textarea--size-1 textarea` : `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## Voir aussi

- [Champs de texte](/fr/components/forms/inputs/)
- [Composante intelligent de la zone textuelle](/fr/smart/forms/textarea/)
