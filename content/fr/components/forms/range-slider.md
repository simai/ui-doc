---
title: "Curseur de plage"
description: "Choisissez une valeur ou les deux bornes d’un intervalle sur une échelle dont les limites sont connues."
profile: reference
---

# Curseur de plage

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Faites glisser une poignée le long de l'échelle pour sélectionner une valeur ou les endpoints d'une plage. Utilisez un curseur pour des ajustements approximatifs tels que le prix, le volume ou la distance dans les limites connues. Si la précision compte, ajoutez un [champ de quantité](/fr/components/forms/quantity/) ou [champ texte](/fr/components/forms/inputs/) à côté.

## Exemple

:::example {id="components/range-slider/overview" label="Curseur de volume" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : un `<div class="sf-range-slider">` vide avec des paramètres dans les attributs `data-*` et un nom accessible. Le script trouve des curseurs utilisant `.sf-range-slider` et construit la piste, remplit et pouces.

- `data-min` et `data-max` définissent les limites d'échelle (par défaut 0 et 100). Définissez `data-start` à la valeur initiale, ou à deux numéros séparés par des virgules pour deux poignées.
- `data-step` définit l'incrément. Sans cela, la valeur change en continu.
- Indiquer le nom accessible en utilisant `aria-label` ou `aria-labelledby` sur le bloc. Le script transfère le nom aux pouces. Pour deux poignées, définir `data-lower-label` et `data-upper-label`.
- Le script écrit la valeur actuelle à `data-value` sur le bloc.
- Le curseur lit la direction d'écriture à l'initialisation. Dans les mises en page de droite à gauche, le minimum est sur la droite.

## Variantes

### Valeur ou plage unique

Sans `data-multiple`, le curseur a une poignée. Utilisez `data-multiple="true"` avec deux numéros en `data-start` pour les limites inférieures et supérieures. Réglez `data-margin` à la distance minimale entre les poignées.

:::example {id="components/range-slider/multiple" label="Une ou deux poignées"}
:::

### Étiquette de valeur

Placez un libellé visible au-dessus du curseur et la valeur courante à la fin de la même ligne, par exemple « 5 000–20 000 RUB ». `sf-range-slider-group` sert de conteneur au champ. Sa ligne `sf-range-slider-head` contient le libellé `sf-range-slider-name` et la valeur `sf-range-slider-output`, comme dans [smart slider](/fr/smart/forms/range-slider/). L’attribut `data-labelledby` associe les poignées au libellé. Ajoutez les unités avec `data-prefix` et `data-suffix`.

Définissez `data-label` pour contrôler l'étiquette de valeur de la poignée. Avec `none` (la valeur par défaut), la poignée n'a pas d'étiquette. Avec `tooltip`, une pointe d'outils apparaît au-dessus de la poignée uniquement en faisant glisser ou lorsque la poignée a le clavier focalisé. L'option de l'héritage `text` garde une étiquette au-dessous de la poignée. Les étiquettes restent dans l'échelle et fusionnent lorsque deux poignées sont rapprochées.

:::example {id="components/range-slider/labels" label="Étiquette de valeur"}
:::

### Position de l'étiquette

Définissez `data-tooltip-position` pour afficher le infobulles au-dessus de la poignée (`top`, la valeur par défaut) ou au-dessous (`bottom`).

:::example {id="components/range-slider/label-position" label="Position de l'étiquette"}
:::

### Remplissage de la piste

Pour une poignée, le remplissage s'étend du minimum à la poignée. Utilisez `data-connect="upper"` pour remplir de la poignée au maximum pour les réglages tels que... Pour deux poignées, le remplissage s'étend sur la distance entre eux.

:::example {id="components/range-slider/connect" label="Remplissage de la piste"}
:::

### Pas et précision

Indiquez le pas avec `data-step`, éventuellement en notation exponentielle comme `1e-3`. Le pas détermine le nombre de décimales du libellé. `data-precision` modifie uniquement la précision affichée. Les événements et les technologies d’assistance reçoivent la valeur complète. Le format des nombres suit la langue de la page, sauf si `data-locale` la remplace. Utilisez `data-grouping="false"` pour omettre le séparateur de milliers, par exemple pour des années ou des codes.

:::example {id="components/range-slider/precision" label="Pas et précision"}
:::

### Commandes clavier

Par défaut, la poignée peut recevoir le focus. Les flèches la déplacent d’un pas ; Début et Fin l’amènent aux limites. Page précédente, Page suivante et Maj avec une flèche la déplacent de dix pas, ou de `data-page-step`. Utilisez `data-keyboard="false"` pour la retirer de l’ordre de tabulation seulement si l’application offre une autre façon de saisir la même valeur au clavier, par exemple dans un champ voisin.

:::example {id="components/range-slider/keyboard" label="Poignée avec et sans commandes au clavier"}
:::

### Repères de graduation

`data-ticks="true"` ajoute un point à chaque étape lorsque l'échelle a au plus vingt étapes. Ces marqueurs décoratifs sont cachés de la technologie d'assistance.

:::example {id="components/range-slider/ticks" label="Repères de graduation"}
:::

## États

Un attribut sur le bloc contrôle l'état désactivé. Le composant manipule le focus, le glisser et le planer.

### Désactivé

L'attribut `disabled` ou classe `disabled` sur le bloc dims la piste et les poignées. Les pouces reçoivent `aria-disabled="true"` et laissent l'ordre de mise en page. Le script lit cet état à l'initialisation. Pour le modifier plus tard, réinitialisation du curseur en utilisant `SF.RangeSlider.unbind` et `SF.RangeSlider.bind`.

:::example {id="components/range-slider/state-disabled" label="Curseurs désactivés"}
:::

### Lecture seule

Ajoutez l’attribut `readonly`, la classe `readonly` ou `data-readonly="true"` au bloc pour que les poignées puissent recevoir le focus sans que la valeur puisse être modifiée à la souris ou au clavier. Les poignées reçoivent `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="Lecture seule"}
:::

### Focus

Lorsque l'utilisateur presse Tab pour mettre la poignée en place, `:focus-visible` lui donne un contour de mise en place. Parce que le composant génère la poignée, un petit script dans l'exemple ajoute la classe `focus-visible` à lui.

:::example {id="components/range-slider/state-focus" label="Poignée avec le focus"}
:::

## Accessibilité

- Chaque pouce est un `role="slider"` avec `aria-valuemin`, `aria-valuemax`, `aria-valuenow` et `aria-valuetext`, y compris le préfixe et le suffixe. Pour deux poignées, chaque pouce limites comptent pour l'autre pouce et `data-margin`.
- Donnez au curseur un nom accessible avec `aria-label` ou `aria-labelledby` sur le bloc. Pour deux poignées, utilisez `data-lower-label` et `data-upper-label`.
- Les flèches du clavier modifient la valeur d’un pas. Les rôles des flèches gauche et droite s’inversent lorsque le sens d’écriture va de droite à gauche. Les touches Début et Fin placent le curseur à l’une des deux limites.
- Fournir un champ adjacent pour une entrée précise.
- Avec `prefers-reduced-motion`, les poignées se déplacent sans animation. En mode couleurs forcées, la piste et les poignées utilisent les couleurs du système.

## JavaScript

Le curseur émet depuis son bloc des événements qui remontent dans le DOM. `detail` contient `value` (un nombre ou un tableau de deux nombres), `values` (toujours un tableau), `handle` (l’indice de la poignée) et `component` (le bloc).

| Événement | Quand il s'enflamme |
| :--- | :--- |
| `sf-range-slider-start` | La poignée commence à se déplacer. |
| `sf-range-slider-update` | La valeur change pendant le déplacement de la poignée. |
| `sf-range-slider-end` | Le mouvement se termine. |
| `sf-range-slider-set`, `sf-range-slider-change` | La valeur est définie. |
| `change` | L'utilisateur définit la valeur. `setValue` n'envoie pas cet événement. |

Dans l'exemple, la page filtre les projets par budget lorsque l'utilisateur libère la poignée.

:::example {id="components/range-slider/change" label="Filtre par budget" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

Utilisez `SF.RangeSlider` pour contrôler le curseur à partir du code.

| Fonction | Comportement |
| :--- | :--- |
| `SF.RangeSlider.getValue(root)` | Retourne la valeur comme un nombre ou un tableau à deux nombres. |
| `SF.RangeSlider.setValue(root, value)` | Définit la valeur à partir d'un nombre, d'un tableau ou d'une chaîne comme `"20,80"`. |
| `SF.RangeSlider.bind(root)` | Réinitialisation du curseur, par exemple après `unbind` et le retourne. |
| `SF.RangeSlider.unbind(root)` | Déconnecte le curseur et élimine son affichage. |

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-range-slider` |
| Éléments | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| Tailles | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-range-slider`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-range-slider-track-color` | Remplir en dehors de la partie sélectionnée de la piste. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | Remplir la partie sélectionnée de la piste. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | Couleur du disque de la poignée au repos. Une poignée désactivée a sa propre couleur. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | Centre d’une poignée évidée. Laissez cette variable sans valeur pour obtenir un cercle plein, ou définissez une couleur pour le centre. | `transparent` |
| `--sf-range-slider-value-color` | Couleur de la valeur affichée comme texte ou dans un outil. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-range-slider`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-range-slider--hit` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider .sf-range-slider-touch-area` : `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider-group--size-1/2` : `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider-group--size-1/2` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider-group--size-1/2` : `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider-group--size-1/2` : `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider-group--size-1/2` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | désactiver; les modificateurs le définissent, par exemple `.sf-range-slider-group--size-1/2` : `var(--sf-text-size-1/2)` | `font-size` |

## Voir aussi

- [Composant intelligent du curseur de gamme](/fr/smart/forms/range-slider/)
