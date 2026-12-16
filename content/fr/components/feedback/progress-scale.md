---
title: "Barre segmentée"
description: "Affichez la progression sur dix segments, à raison d’un segment par tranche de dix points de pourcentage."
profile: reference
---

# Barre segmentée

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Une échelle de progression divise une opération en dix segments, un pour dix points de pourcentage. Utilisez-la lorsqu'une barre continue serait trop abstraite, comme pour l'achèvement du profil ou les étapes de configuration. Pour une valeur changeante en douceur, utilisez un [barre de progression](/fr/components/feedback/progress-bar/). Avec `data-steps`, l'échelle affiche un niveau dans 2 à 10 segments, comme.

## Exemple

:::example {id="components/progress-scale/basic" label="Échelle à 60 %"}
:::

## Balisage

Commencez par un bloc `sf-progress-scale` vide et ses attributs. Le script construit le `sf-progress-scale-container` avec dix segments `sf-progress-scale-block` et une étiquette `sf-progress-scale-text` montrant le pourcentage.

- Définissez `data-value` de 0 à 100. Le compte de segments remplis est arrondi : 31 % remplit trois segments et le quatrième remplit à 40 %.
- Utilisez `data-meter="true"` pour une quantité limitée (`role="meter"`) plutôt que de progresser sur la tâche.
- Définir la taille avec `data-size` et le statut avec `data-tone`. Le script applique les classes correspondantes `sf-progress-scale--size-*`, `sf-progress-scale--<status>` et `sf-progress-scale--<multiple-of-ten>` et supprime les autres. Laisser ces classes au script.
- Définissez `data-steps` de 2 à 10 pour afficher de nombreux segments (voir [Niveau](#niveau)).
- `data-warning-at` et `data-error-at` fixent des seuils de pourcentage. Le premier applique la couleur d'avertissement et le second la couleur d'erreur, sauf si `data-tone` spécifie un état plus sévère.
- `data-show-text="false"` cache l'étiquette numérique.
- Définissez le nom de l'échelle avec `data-label` et fournissez un libellé alternatif pour les lecteurs d'écran avec `data-value-text`.

## Variantes

### État

L'état définit la couleur de remplissage des segments terminés. Sans attribut d'état, ils utilisent la couleur du thème primaire. `data-tone` accepte `neutral` (gris), `info`, `success`, `warning` et `error`.

:::example {id="components/progress-scale/status" label="États de progression"}
:::

### Niveau

`sf-progress-scale--level` • [référence des classes](#classes)

Réglez `data-steps` entre 2 et 10 pour montrer un niveau plutôt qu’un pourcentage. Avec `data-steps="5"` et `data-value="80"`, quatre segments s’allument, le libellé indique « 4 sur 5 » et le lecteur d’écran annonce la même valeur. Comme pour les pourcentages, le nombre de segments est arrondi à l’entier inférieur. Utilisez `data-value-text` pour une valeur descriptive, par exemple « Bon » pour la robustesse d’un mot de passe. Le script applique `sf-progress-scale--level` automatiquement.

:::example {id="components/progress-scale/level" label="Indicateur de niveau à cinq segments"}
:::

### Taille

Les cinq étapes `data-size` (`1/3`, `1/2`, `1`, `2` et `3`) changent la taille du segment et la taille de la police d'étiquette. Le nombre de segments reste le même. La taille par défaut est `1`.

:::example {id="components/progress-scale/sizes" label="Taille de l'échelle de progression"}
:::

### En ligne avec le texte

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [référence des classes](#classes)

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1` et `sf-progress-scale--line-2` ajustent l'échelle dans une ligne de texte à l'étape de taille correspondante. Le bloc prend la hauteur de ligne et l'étiquette est assis à droite des segments, préservant la hauteur de la table ou des lignes de liste.

:::example {id="components/progress-scale/line" label="Échelle de progression intégrée au texte"}
:::

## Accessibilité

- Le script définit `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` et `aria-valuenow` sur le bloc. Il cache le conteneur segment avec `aria-hidden="true"`.
- Définissez le nom avec `data-label` ou liez une étiquette visible avec `aria-labelledby`. Sans nom, les lecteurs d'écran ne font connaître que le numéro.
- Si un pourcentage n’est pas assez parlant, indiquez par exemple « 3 étapes sur 10 » dans `data-value-text`. Cette valeur devient `aria-valuetext`.

## JavaScript

Le script trouve des blocs `.sf-progress-scale` sur la charge de page et dans le balisage inséré par la suite. Mettre à jour une échelle rendue avec `SF.ProgressScale.setState(element, state)`. Les champs `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` et `errorAt` correspondent aux attributs. `SF.ProgressScale.getState(element)` retourne les valeurs courantes.

:::example {id="components/progress-scale/update" label="Modifier la valeur depuis un script"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

Le composant enregistre la classe `ProgressScale`. `SF.Loader` est disponible à l'heure où `sf-loader-init` s'enclenche sur `window`. `SF.Loader.ready('ProgressScale', callback)` passe la classe au callback une fois enregistré.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'Progression du profil'}});
  document.querySelector('#profile').append(scale.render());
}));
```

Paramètres: `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` et `errorAt`. Les envois de composants ne se produisent pas.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-progress-scale` |
| Éléments | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| Modificateurs | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| Tailles | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-progress-scale`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | Remplissez la couleur des segments terminés. Lorsqu'ils sont désimprimés, ils utilisent la couleur du thème primaire ou la couleur de l'état actuel. | `var(--sf-primary)` (varie par statut) |
| `--sf-progress-scale-track-color` | Les segments non remplis. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | Lacunes entre les dix segments. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | Coin de chaque segment. | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | Pourcentage visible. | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | Écart entre les segments et le pourcentage. | `var(--sf-space-1/4)` (varie par taille) |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-progress-scale`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-scale--size-1/3` : `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-scale--size-1/3` : `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-scale--size-1/3` : `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-scale--size-1/3 .sf-progress-scale-container` : `var(--sf-a4)` | `height` |

## Voir aussi

- [Barre de progression](/fr/components/feedback/progress-bar/)
- [Composante intelligente à l'échelle de progrès](/fr/smart/feedback/progress-scale/)
