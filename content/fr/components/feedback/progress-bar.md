---
title: "Barre de progression"
description: "Affichez une barre lorsque la part accomplie d’une opération peut s’exprimer en pourcentage."
profile: reference
---

# Barre de progression

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Une barre de progression montre la quantité d'une opération est terminée sur une échelle de 0 à 100 %. Utilisez un [lanceur](/fr/components/feedback/spinner/) pour une opération sans pourcentage connu ou un [échelle de progrès](/fr/components/feedback/progress-scale/) pour diviser le progrès en étapes.

## Exemple

:::example {id="components/progress-bar/basic" label="Progression avec la valeur à droite"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `sf-progress-bar`, placez la piste `sf-progress-bar-main` contenant le remplissage `sf-progress-bar-progress`.

- Définissez `data-value` sur un nombre de 0 à 100. Le script du composant définit la largeur de remplissage et les attributs d'accessibilité. Sans le script, la barre reste vide.
- Le bloc et la piste occupent la largeur de la ligne complète. Un numéro à droite réduit la largeur de la piste par l'espace exactement nécessaire.
- Quand une position de valeur est définie, le script écrit le pourcentage à `sf-progress-bar-text`. Laisser le nombre hors du balisage.
- Toutes les barres utilisent la même voie neutre remplissage avec des extrémités arrondies à chaque épaisseur.
- Utilisez `data-meter="true"` pour afficher une quantité délimitée (`role="meter"`), comme l'espace de stockage ou le quota utilisé. Le total est toujours connu pour un mètre, donc `data-indeterminate` n'a aucun effet lorsque `data-meter="true"`.
- Définissez le nom de la barre avec `data-label`. Utilisez `data-value-text` pour remplacer le numéro dans l'annonce du lecteur d'écran, par exemple.

## Variantes

### État

L’état règle la couleur de remplissage. Sans attribut d’état, la barre utilise la couleur principale du thème. L’attribut `data-tone` accepte `neutral` (gris, comme sur les pastilles et les badges), `info`, `success`, `warning` et `error`. Le script applique la classe `sf-progress-bar--<status>` correspondante et retire les autres. Pour changer l’état, modifiez l’attribut.

:::example {id="components/progress-bar/status" label="États de la barre de progression"}
:::

### Taille

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [référence des classes](#classes)

Cinq étapes de taille, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2` et `sf-progress-bar--size-3`, modifier l'épaisseur de la piste et la taille de police du numéro. Sans classe de taille le script applique l'étape `1`.

:::example {id="components/progress-bar/sizes" label="Taille des barres de progression"}
:::

### Position de la valeur

Utilisez `data-position` pour placer le texte. Avec `top`, le nom et le numéro apparaissent aux extrémités opposées d'une ligne au-dessus de la barre. Avec `inline-end`, le numéro apparaît après la piste. Avec `none`, seule la barre apparaît. Le texte est toujours en dehors de la piste. Afficher le numéro lorsque la valeur exacte compte.

:::example {id="components/progress-bar/position" label="Position de la valeur"}
:::

## États

### Quantité de travail inconnue

`sf-progress-bar--indeterminate` • [référence des classes](#classes)

Bien que la quantité totale de travail soit inconnue, définissez `data-indeterminate="true"`. Le script applique `sf-progress-bar--indeterminate`, un segment de remplissage se déplace le long de la piste et le nombre reste caché. Une fois le total connu, supprimer l'attribut et définir `data-value`. La même barre remplit maintenant cette valeur. Avec le mouvement réduit activé, le segment reste immobile.

:::example {id="components/progress-bar/indeterminate" label="Quantité de travail inconnue"}
:::

### État en pause

`sf-progress-bar--paused` • [référence des classes](#classes)

Définissez `data-paused="true"` lorsque l’opération est suspendue. Le script applique `sf-progress-bar--paused` et immobilise le segment mobile d’une barre indéterminée. Une barre suspendue prend la couleur d’avertissement, sauf si un état plus grave s’applique (`error` conserve sa couleur d’erreur). Sans `data-value-text` personnalisé, un lecteur d’écran annonce « 35 %, en pause ». Expliquez à proximité la cause de l’arrêt et comment reprendre.

:::example {id="components/progress-bar/paused" label="Opération interrompue"}
:::

## Accessibilité

- Le script définit `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` et `aria-valuenow` sur le bloc et les maintient en synchronisation avec la valeur.
- Nommez la barre avec `data-label` (par exemple « Envoi du rapport ») ou référencez un libellé visible avec `aria-labelledby`. Sans ce nom, un lecteur d’écran annonce seulement un nombre, ce qui rend plusieurs barres difficiles à distinguer.
- Lorsque le pourcentage seul n'est pas clair, définissez `data-value-text`. Le script l'utilise pour `aria-valuetext`.
- Donnez une région qui attend l'opération `aria-busy="true"` jusqu'à ce que l'opération soit terminée.

## JavaScript

Au chargement, le script repère les blocs `.sf-progress-bar` et les affiche d’après leurs attributs. Pour actualiser une barre déjà affichée, appelez `SF.ProgressBar.setState(element, state)`. Les propriétés `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused` et `meter` correspondent aux attributs. `SF.ProgressBar.getState(element)` renvoie les valeurs courantes. Les deux fonctions acceptent le bloc ou l’un de ses descendants.

:::example {id="components/progress-bar/update" label="Modifier la valeur depuis un script"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

Le composant enregistre une classe `ProgressBar` qui construit une barre à partir de paramètres. `SF.Loader` est disponible au moment où l'événement `sf-loader-init` s'enclenche sur `window`. `SF.Loader.ready('ProgressBar', callback)` passe la classe au callback une fois enregistré.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'Chargement du rapport'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

Paramètres: `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused` et `meter`. Les envois de composants ne se produisent pas.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-progress-bar` |
| Éléments | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| Modificateurs | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| Tailles | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-progress-bar`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | Remplir la couleur. Lorsque désactiver, le remplissage utilise la couleur du thème primaire ou la couleur de l'état actuel. | `var(--sf-primary)` (varie par statut) |
| `--sf-progress-bar-track-color` | Trace sous le remplissage. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | Épaisseur de la piste. | `var(--sf-a8)` (varie par taille) |
| `--sf-progress-bar-radius` | Les coins de la piste et remplir. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | Pourcentage visible. | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | Écart entre la piste et le pourcentage. | `var(--sf-space-1/3)` (varie par taille) |
| `--sf-progress-bar-track-size` | La largeur de la piste intrinsèque dans la mise en page en ligne (64 lorsqu'il n'est pas réglé). Le nombre se trouve à côté de la piste. | `var(--sf-d6)` (variable par mise en page en ligne) |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-progress-bar`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar.sf-progress-bar--size-1` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar--size-1` : `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar.sf-progress-bar--size-1` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar.sf-progress-bar--inline` : `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar .sf-progress-bar-main` : `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar .sf-progress-bar-main` : `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar--size-1 .sf-progress-bar-main` : `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar .sf-progress-bar-progress` : `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-bar .sf-progress-bar-progress` : `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## Voir aussi

- [Barre segmentée](/fr/components/feedback/progress-scale/)
- [Indicateur de chargement](/fr/components/feedback/spinner/)
- [Composante intelligente à barres de progrès](/fr/smart/feedback/progress-bar/)
