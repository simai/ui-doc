---
title: "Case à cocher"
description: "Activez une option indépendante ou sélectionnez plusieurs valeurs dans une liste."
profile: reference
---

# Case à cocher

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Utilisez une case à cocher pour commuer une option indépendante ou sélectionnez plusieurs valeurs d'une liste. Pour des choix mutuellement exclusifs, utilisez [boutons radio](/fr/components/forms/radio/). Pour appliquer immédiatement un paramètre, utilisez un [interrupteur](/fr/components/forms/switch/).

## Exemple

:::example {id="components/checkbox/overview" label="Case à cocher avec une étiquette"}
:::

## Balisage

L'exemple ci-dessus montre le marquage minimal. À l'intérieur de `label.sf-checkbox`, placez `sf-checkbox-box` contenant `<input type="checkbox">` et `sf-icon`, suivi de `sf-checkbox-container` contenant l'étiquette.

- Le wrapper `<label class="sf-checkbox">` fournit un nom accessible et une zone cliquable. Le script trouve des cases à cocher en utilisant `label.sf-checkbox`.
- Le `<input type="checkbox">` natif fournit `name`, `value`, `checked` et `disabled`, manipule le focus et participe à la soumission de formulaire. Faites-en un enfant direct de `sf-checkbox-box`. CSS cache l'entrée native uniquement dans cette position. Ailleurs il apparaît comme une case de contrôle du navigateur.
- Le `sf-icon` après l'entrée affiche la marque. Le script écrit `check` pour coché ou `remove` pour mixé. Sans l'icône, l'indicateur est vide.
- Placez le texte dans `sf-checkbox-container`. Mettez l'étiquette `sf-checkbox-label` à l'intérieur de `sf-checkbox-top` ou directement dans le contenant et la description dans `sf-checkbox-description`.

## Variantes

### Taille

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [Référence des classes](#classes)

Les trois tailles, `sf-checkbox--size-1/2`, `sf-checkbox--size-1` et `sf-checkbox--size-2`, correspondent aux champs de forme, boutons radio et commutateurs. L'indicateur, l'étiquette et la description échelle ensemble. Associez les autres champs et boutons dans le formulaire. Dans une liste, utilisez la taille de la liste.

:::example {id="components/checkbox/sizes" label="Tailles des boîtes de contrôle"}
:::

### Composition

Fournissez un libellé pour donner un nom accessible à la case à cocher. Utilisez `sf-checkbox-description` pour une description. Pour proposer une aide, placez [bouton d'aide](/fr/smart/feedback/help-mark/) (`sf-help-mark`) à côté du libellé dans `sf-checkbox-top`. Ce bouton distinct ouvre l’aide sans modifier la case. Un simple `sf-icon` dans le libellé ne peut pas ouvrir d’aide. Le script associe le libellé et la description au champ avec `aria-labelledby` et `aria-describedby` tout en conservant les valeurs de `id` déjà attribuées.

:::example {id="components/checkbox/composition" label="Étiquette, description et icône"}
:::

### Position de l'indicateur

L'ordre des deux parties à l'intérieur de `<label>` détermine la position de l'indicateur. Placez-le au début de la ligne dans des formes typiques ou à la fin d'une ligne de réglage lorsque cette mise en page est cohérente tout au long de l'interface.

:::example {id="components/checkbox/position" label="Position de l'indicateur"}
:::

## États

L'entrée native contrôle tous les états. Seule une erreur nécessite une classe sur l'enveloppe. Les poignées du composant survolent et appuyent automatiquement les états.

### Coché

L'attribut `checked` natif remplit l'indicateur avec la couleur primaire et affiche une marque de contrôle.

:::example {id="components/checkbox/state-checked" label="Non vérifié et vérifié" preview=sandbox}
:::

### Mélangé

Utilisez l'état mixte lorsque seules quelques options enfant sont sélectionnées. L'indicateur affiche un tiret. Cet état n'a pas d'attribut HTML natif ou de troisième valeur soumise. Définissez `input.indeterminate = true`, ou fournissez `data-indeterminate` pour que le script copie sur la propriété une fois lors de l'initialisation. Utilisez JavaScript pour les modifications ultérieures.

:::example {id="components/checkbox/state-indeterminate" label="Mélangé"}
:::

### Désactivé

L'attribut natif `disabled` dims l'indicateur et le texte dans chaque état, y compris le mélange. La case à cocher ne peut pas recevoir de focus et est omis dans les formulaires soumis.

:::example {id="components/checkbox/state-disabled" label="Cases de contrôle désactivées"}
:::

### Erreur

Appliquez `error` sur l'enveloppeur pour donner à l'indicateur une bordure d'erreur. Mettez le message d'erreur dans la description. Le script le connecte à l'entrée, qui reçoit `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="Case à cocher avec une erreur"}
:::

### Focus

Lorsque l'utilisateur presse Tab pour mettre la case à l'épreuve, `:focus-visible` donne à l'indicateur un anneau de mise à l'épreuve. L'exemple applique la classe `focus-visible` à l'entrée, que le composant style de la même manière que `:focus-visible`.

:::example {id="components/checkbox/state-focus" label="Case à cocher ciblée"}
:::

## Accessibilité

- Placez l'étiquette visible dans le même `<label>` que l'entrée.
- Enroulez les cases de contrôle dans un `<fieldset>` avec un `<legend>`. La légende indique la question partagée et explique que plusieurs sélections sont autorisées. Chaque case de contrôle présente sa propre valeur.
- Décrivez les erreurs dans le texte afin que les utilisateurs puissent les identifier indépendamment de la couleur.
- Présélectionner les options uniquement lorsqu'il y a une raison spécifique à la tâche.
- L'espace commuta la case à cocher. Le composant fournit un indicateur de focus visible.
- Un indicateur au début de la ligne suit le bord de départ logique et les miroirs dans les mises en page de droite à gauche.

:::example {id="components/checkbox/group" label="Groupe de la case à cocher"}
:::

Une case à cocher basée sur la classe occupe une ligne de texte. Son conteneur définit l'espacement des rangées. Pour un groupe avec espacement standard (40 à la taille `1`, 60 avec une description, ou 32 dans une région compacte), utilisez le [choix d'entrée](/fr/smart/forms/input-choice/) `sf-input-choice` avec `appearance="list"`, ou utilisez des cases à cocher intelligentes.

## JavaScript

`SF.Checkbox.setState(input, state)` modifie l'état de la case de contrôle native et retrace l'indicateur.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

La fonction accepte uniquement `<input type="checkbox">` et les champs `checked`, `indeterminate` et `disabled`. Il retourne `false` pour un autre élément. Il ne dépose pas `change`. Après avoir modifié la valeur, l'application dépêche l'événement approprié et met à jour son modèle de données.

Le composant enregistre la classe `Checkbox`, qui construit une case à partir de ses paramètres. `SF.Loader` est disponible lorsque `sf-loader-init` prend feu sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('Checkbox', callback)` la transmet au callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'Recevoir les actualités', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

Les paramètres incluent `title`, `description`, `help` (nom de l'icône du rebord), `size` (`1/2`, `1`, ou `2`), `name`, `value`, `checked`, `disabled` et `indeterminate`. Le composant applique `attrs` à l'entrée et à la classe de `attrs.class` à l'enveloppeur.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-checkbox` |
| Éléments | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| Tailles | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-checkbox`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-checkbox-background-color` | Remplir la case non cochée. Coché, les états d'erreur et les états désactivés utilisent leurs propres remplissages. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | Bordure de la case non cochée. Les États cochés, les États qui ont fait un hover, les États qui ont fait une erreur ou qui ont été désactivés utilisent leurs propres bordures. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | Largeur de bordure sur les quatre côtés de la boîte. | `var(--sf-px)` |
| `--sf-checkbox-radius` | Le rayon de la boîte. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | Largeur et hauteur de la boîte. | `var(--sf-text-height-1)`, varie selon la taille |
| `--sf-checkbox-gap` | Lacune entre la boîte et son étiquette. Toutes les tailles utilisent --sf-space-1/2 pour l'espacement en ligne (12 par défaut, 8 formats compacts et sur téléphones). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | Remplir et border la boîte lorsque cochée, indéterminée ou pressée. Les états d'erreur et les états désactivés ont leurs propres styles. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | Bordure de la boîte dans l'état d'erreur. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-checkbox`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox--size-1/2` : `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-box` : `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box` : `none` | `box-shadow` |
| `--sf-checkbox-box--height` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box` : `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box` : `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-container` : `transparent` | `background-color` |
| `--sf-checkbox-description--color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-description` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-description` : `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-description` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-label` : `transparent` | `background-color` |
| `--sf-checkbox-label--color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-label` : `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-label` : `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-label` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-top` : `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-checkbox .sf-checkbox-top` : `var(--sf-space-1/4)` | `gap` |

## Voir aussi

- [Boutons radio](/fr/components/forms/radio/)
- [Interrupteur](/fr/components/forms/switch/)
- [Composant intelligent de la case de contrôle](/fr/smart/forms/checkbox/)
