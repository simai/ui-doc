---
title: "Interrupteur"
description: "Activez ou désactivez immédiatement un réglage sans soumettre de formulaire."
profile: reference
---

# Interrupteur

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Un commutateur applique son réglage dès que l'utilisateur l'active. Si la valeur est envoyée avec un formulaire après confirmation, utilisez un [case à cocher](/fr/components/forms/checkbox/).

## Exemple

:::example {id="components/switch/overview" label="Interrupteur avec une étiquette"}
:::

## Balisage

L'exemple ci-dessus montre le marquage minimum. À l'intérieur de `label.sf-switch`, placez `sf-switch-toggler` contenant `<input type="checkbox">` et `sf-switch-inner`, suivi de `sf-switch-container-wrap` contenant l'étiquette et la description.

- Le wrapper `<label class="sf-switch">` avec une classe de taille fournit un nom accessible et une zone cliquant. Le script trouve des commutateurs en utilisant `label.sf-switch`.
- Le `<input type="checkbox" role="switch">` natif à l'intérieur de `sf-switch-toggler` fournit `name`, `value`, `checked` et `disabled`, manipule le focus et participe à la soumission des formulaires. CSS le rend transparent et l'étire à travers la piste.
- `sf-switch-inner` est la poignée. Cet élément décoratif reçoit `aria-hidden="true"`.
- Placez le texte dans `sf-switch-container-wrap`. Mettez l'étiquette `sf-switch-text` à l'intérieur de `sf-switch-container` et `sf-switch-top` et utilisez `sf-switch-description` pour la description.
- Un commutateur de classe occupe une ligne de texte. Son conteneur définit l'espacement des rangées dans une liste de paramètres. Pour l'espacement standard (40 à la taille `1`, 60 avec une description, ou 32 dans une région compacte), empilez [interrupteurs intelligents](/fr/smart/forms/switch/) (`sf-switch`) dans une colonne sans espace.

:::example {id="components/switch/settings-list" label="Liste des paramètres"}
:::

## Variantes

### Taille

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [Référence des classes](#classes)

Les trois tailles `sf-switch--size-1/2`, `sf-switch--size-1` et `sf-switch--size-2` correspondent à celles des champs de formulaire, des cases à cocher et des boutons radio. À chaque taille, la piste a la même hauteur que la ligne du libellé. Reprenez la taille des autres champs et boutons du formulaire.

:::example {id="components/switch/sizes" label="Tailles des interrupteurs"}
:::

### Longueur de la piste

`sf-switch--short` • [Référence des classes](#classes)

La piste par défaut est deux fois plus longue qu'elle est grande. Pour les listes de paramètres denses, `sf-switch--short` raccourcit la piste à 1,5 fois sa hauteur.

:::example {id="components/switch/track" label="Pistes standard et courtes"}
:::

### Icône sur la poignée

`sf-switch-icon--off`, `sf-switch-icon--on` • [Référence des classes](#classes)

Placez l'icône dans `sf-switch-inner`. Aucun modificateur n'est requis. Un seul `sf-icon` est visible dans les deux positions. Pour échanger les icônes lorsque le changement d'état, donnez-leur les classes `sf-switch-icon--off` et `sf-switch-icon--on`. Les icônes sont décoratives. L'étiquette nomme le paramètre.

:::example {id="components/switch/icons" label="Icône sur la poignée"}
:::

### Composition

Le libellé obligatoire fournit le nom accessible de l’interrupteur. Utilisez `sf-switch-description` pour sa description. Pour ajouter une aide, placez [bouton d'aide](/fr/smart/feedback/help-mark/) (`sf-help-mark`) à côté du libellé dans `sf-switch-top`. Ce bouton distinct ouvre l’aide sans modifier le réglage. Le script associe le libellé et la description au champ. Pour changer de description avec l’état de l’interrupteur, définissez `data-sf-switch-on-text` et `data-sf-switch-off-text` sur le conteneur : le script choisit le texte correspondant.

:::example {id="components/switch/composition" label="Composition"}
:::

### Position

L'ordre des pièces à l'intérieur de `<label>` détermine la position de l'interrupteur. Placez-le au début dans des formes typiques ou à la fin dans des rangées de réglages. Pour une position finale, mettez `sf-switch-container-wrap` en premier et ajoutez `content-main-between` à l'enveloppe.

:::example {id="components/switch/position" label="Position"}
:::

## États

L'entrée native contrôle l'état. Le script maintient les classes `active` et `disabled` en synchronisation avec elle. Avec `active`, la poignée se déplace et les icônes changent. Les poignées du composant survolent et appuyent automatiquement les états.

### - Oui.

L'attribut `checked` natif remplit la piste avec la couleur primaire et déplace la poignée vers la fin logique.

:::example {id="components/switch/state-checked" label="Désactivé et activé"}
:::

### Désactivé

L'attribut natif `disabled` dims la piste, la poignée et le texte dans les deux positions. Le commutateur ne peut pas recevoir de focus et est omis dans les soumissions de formulaire.

:::example {id="components/switch/state-disabled" label="Interrupteurs désactivés"}
:::

### Focus

Lorsque l'utilisateur presse Tab pour mettre le commutateur en place, `:focus-visible` donne à la piste un anneau de mise en place. L'exemple applique la classe `focus-visible` à l'entrée, que le composant style de la même manière que `:focus-visible`.

:::example {id="components/switch/state-focus" label="Interrupteur avec le focus"}
:::

## Accessibilité

- Définissez `role="switch"` sur l'entrée de manière à ce que les lecteurs d'écran l'identifient comme un commutateur et annoncent son état comme étant activé ou désactivé.
- Nommez le paramètre dans l'étiquette, par exemple.Notifications.Indiquez l'étiquette dans le même `<label>` que l'entrée.
- Un commutateur applique immédiatement son réglage. Utilisez une case à cocher si le changement nécessite une confirmation ou une soumission de formulaire.
- L'espace commutateur est activé. Le composant fournit une focus visible. En mode couleurs forcées, la piste et la poignée utilisent les couleurs du système.
- La poignée et les icônes sont masquées aux technologies d’assistance. Le champ indique l’état.
- Avec `prefers-reduced-motion`, la poignée se déplace sans animation. Dans les mises en page de droite à gauche, il se déplace dans la direction opposée.

## JavaScript

`SF.Switch.setState(input, state)` met à jour l'état de commutation natif et retrace l'enveloppe.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

La fonction accepte uniquement `<input type="checkbox">` et les champs `checked` et `disabled`. Il retourne `false` pour un autre élément. Il ne dépose pas `change`. Le script gère le formulaire se réinitialise automatiquement.

Le composant enregistre la classe `Switch`, qui construit un commutateur à partir de ses paramètres. `SF.Loader` est disponible lorsque `sf-loader-init` tire sur `window`. Une fois la classe enregistrée, `SF.Loader.ready('Switch', callback)` la transmet au rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Enregistrement automatique', on: 'Activé', off: 'Désactivé', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

Les paramètres sont `title` (ou `label`), `description`, `help` (nom de l’icône d’aide), `size` (`1/2`, `1` ou `2`), `name`, `value`, `checked`, `disabled`, ainsi que `on` et `off` (descriptions des deux positions). Le composant applique `attrs` au champ et la classe indiquée par `attrs.class` au conteneur.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-switch` |
| Éléments | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| Modificateurs | `sf-switch--short` |
| Tailles | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-switch`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-switch-background-color` | Remplir la piste lorsque vous êtes désactivé. Les états activés, pressés et désactivés utilisent leurs propres remplissages. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | Bordure de la piste au repos. Le survol et la désactivation ont chacun leur propre bordure. | `var(--sf-outline)` |
| `--sf-switch-border-width` | Épaisseur de la bordure de la piste. La position de la poignée est calculée depuis le bord extérieur ; elle reste donc fixe. | `var(--sf-px)` |
| `--sf-switch-radius` | Le rayon de la piste. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | Couleur de l'étiquette. L'état désactivé utilise sa propre couleur. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | Gap entre la piste et son label. Toutes les tailles utilisent --sf-space-1/2 pour l'espacement en ligne (12 par défaut, 8 dans les mises en page compactes et sur les téléphones). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-switch`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-switch--size-1/2` : `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | désactiver; les modificateurs le définissent, par exemple `.sf-switch.sf-switch--size-1/2` : `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-container` : `transparent` | `background-color` |
| `--sf-switch-container--color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-container` : `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-switch.sf-switch--size-1/2 .sf-switch-container` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-container` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-container` : `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-switch.sf-switch--size-1/2 .sf-switch-container` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-container-wrap` : `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-container-wrap` : `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-description` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-description` : `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-switch.sf-switch--size-1/2 .sf-switch-description` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-description` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-switch.sf-switch--size-1/2 .sf-switch-description` : `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-inner` : `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-inner` : `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | désactiver; les modificateurs le définissent, par exemple `[dir=rtl] .sf-switch .sf-switch-inner` : `-1` | `transform` |
| `--sf-switch-inner--height` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-inner` : `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-inner` : `0px` | `transform` |
| `--sf-switch-inner--width` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-inner` : `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler` : `none` | `box-shadow` |
| `--sf-switch-toggler--height` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-toggler` : `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-switch .sf-switch-top` : `transparent` | `background-color` |
| `--sf-switch-top--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-switch.sf-switch--size-1/2 .sf-switch-top` : `var(--sf-space-1/4)` | `gap` |

## Voir aussi

- [Case à cocher](/fr/components/forms/checkbox/)
- [Commutation du composant Smart](/fr/smart/forms/switch/)
