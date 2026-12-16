---
title: "Indicateur de chargement"
description: "Signalez une opération en cours lorsque sa durée et son pourcentage d’avancement sont inconnus."
profile: reference
---

# Indicateur de chargement

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Un spinner indique qu'une opération est en cours lorsque le pourcentage complet est inconnu. Si le pourcentage est connu, utilisez un [barre de progression](/fr/components/feedback/progress-bar/). Pour un formulaire ou une carte avec une mise en page prévisible, utilisez un [squelette](/fr/components/feedback/skeleton/).

Le spinner est l'indicateur de chargement standard dans SIMAI Framework. À chaque étape de taille, il correspond à une icône de bouton à la même étape et peut le remplacer sans ajustement, comme dans un [bouton de chargement](/fr/components/actions/buttons/#chargement).

## Exemple

:::example {id="components/spinner/basic" label="Indicateur de chargement avec libellé"}
:::

## Balisage

Commencez par un bloc `sf-loader-container` vide et ses attributs. Le script construit le `sf-loader--loading-indicator` avec son arc SVG et l'étiquette `sf-loader--text`.

- Définissez `data-infinite="true"` pour répéter l'animation pendant que le spinner est sur la page. Sans elle, l'animation tourne une fois et s'arrête. Définissez cet attribut lorsque la durée est inconnue.
- `data-label` définit le libellé visible sous l’indicateur. Si `data-label` est absent ou vide, l’indicateur est masqué aux lecteurs d’écran.
- `data-label-hidden="true"` garde l'étiquette disponible uniquement pour les lecteurs d'écran. Voir [Étiquette de lecteur d'écran uniquement](#étiquette-de-lecteur-d-écran-uniquement).
- `data-delay` définit un délai en millisecondes. Voir [Délai d'affichage](#délai-d-affichage).
- Le bloc centre son contenu horizontalement.
- Définir la taille avec la classe `sf-loader--size-…`. L'étape de taille par défaut est `1`.

L’indicateur a une seule apparence : un arc de longueur fixe couvrant environ un tiers du cercle et effectuant un tour par seconde. Les anciennes valeurs `breathing`, `comet` et `dots` de `data-variant`, la partie `sf-loader--circles` et l’attribut `data-sf-spinner` restent disponibles jusqu’au 1ᵉʳ janvier 2027 et affichent le même arc. Omettez-les dans le nouveau balisage. L’écran de démarrage avec le logo SIMAI pendant le chargement d’une page est une fonction distincte.

## Variantes

### Taille

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [référence des classes](#classes)

Les cinq étapes de taille partagée sont `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2` et `sf-loader--size-3`. À chaque étape, le spinner correspond au diamètre et à la largeur de la course de l'icône correspondante `sf-button`. La classe change également la taille de police de label.

| Étape de taille | Diamètre sur écrans étroits | Diamètre sur écrans de plus de 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Correspondez à l'étape de taille du bouton, du champ ou de la ligne de liste adjacente. Utilisez `2` ou `3` lorsqu'une région entière est chargée.

:::example {id="components/spinner/sizes" label="Tailles de l’indicateur de chargement"}
:::

### Couleur

Un indicateur autonome et son libellé utilisent la couleur discrète `on-surface-variant`. Changer la couleur du texte sur un ancêtre ne la modifie pas. Dans un bouton, un bouton à icône, un badge ou une boîte de dialogue, l’indicateur reprend la couleur de cet élément. Pour la remplacer, appliquez à l’indicateur une classe utilitaire telle que `color-primary` ou définissez `--sf-spinner-color`. Sur un fond coloré, appliquez la couleur de texte correspondante, par exemple `color-on-primary`, pour que l’arc reste visible.

:::example {id="components/spinner/color" label="Couleur de l’indicateur de chargement"}
:::

## États

### Délai d'affichage

`data-delay` règle le délai d’apparition entre 0 et 60 000 millisecondes. L’espace reste réservé pendant ce délai, ce qui évite un bref clignotement si l’attente est courte. Un attribut `data-delay` vide donne un délai d’une seconde. Avec `data-delay="0"`, ou en l’absence de l’attribut, l’indicateur apparaît immédiatement. Activez le bouton de l’exemple pour insérer simultanément les deux indicateurs dans le balisage.

:::example {id="components/spinner/delay" label="Délai d'affichage"}
:::

### Étiquette de lecteur d'écran uniquement

Combinez `data-label-hidden="true"` avec `data-label` pour cacher visuellement l'étiquette tout en gardant un spinner nommé disponible pour les lecteurs d'écran.

:::example {id="components/spinner/label-hidden" label="Étiquettes visibles et visuellement cachées"}
:::

## Accessibilité

- Donnez à la région les données `aria-busy="true"` jusqu'à la fin du chargement.
- Un spinner étiqueté est lu comme texte ordinaire. Pour annoncer l'étiquette lorsqu'il apparaît, définissez `data-announce="true"`. Le script ajoute `role="status"` et `aria-live="polite"`.
- Un spinner non marqué est caché aux lecteurs d'écran. Utilisez le texte adjacent ou `aria-busy` pour transmettre l'état de chargement.
- Avec un mouvement réduit activé, l'anneau entier utilise la couleur du spinner à 32% d'opacité. L'arc disparaît et la rotation s'arrête de sorte qu'un arc stationnaire ne peut pas être confondu avec une fraction complète.

## JavaScript

Le script trouve des blocs `.sf-loader-container` sur la charge de page et dans le balisage inséré ultérieurement. Après avoir changé les attributs, redésignez le spinner avec `SF.Spinner.render(element)`.

Le composant enregistre la classe `Spinner`. `SF.Loader` est disponible à l'heure où `sf-loader-init` s'enclenche sur `window`. `SF.Loader.ready('Spinner', callback)` passe la classe au callback une fois enregistré.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Chargement', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

Les paramètres correspondent aux attributs : `label`, `infinite`, `announce`, `labelHidden` et `delay`. Par défaut, un indicateur ainsi construit apparaît après une seconde (`delay: 1000`). Utilisez `delay: 0` pour l’afficher immédiatement. Le libellé de chargement suit la langue de la page, par exemple « Chargement… », et peut être personnalisé. La classe `sf-loader--size-…` règle le diamètre et l’épaisseur du trait ; sa taille par défaut est `1`. Le composant n’émet aucun événement.

## Classes

| Rôle | Classes |
|:---|:---|
| Éléments | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| Modificateurs | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| Tailles | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-loader-container`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-spinner-color` | Couleur de l'arc. Lorsqu'il est débranché, un spinner autonome utilise la couleur de texte de surface subjuguée. À l'intérieur d'un bouton ou d'un autre élément, il prend cette couleur de l'élément. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | Bague sous l'arc, y compris sa couleur et son opacité. L'anneau n'a pas de réglage d'opacité séparé. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | Dimensions de l'indicateur. Par défaut, la taille de l'icône du bouton correspondant. | `var(--sf-text-height-1)` (varie par taille) |
| `--sf-spinner-stroke-width` | Largeur de le contour en unités de la grille d'icônes 24 unités. | `2` |
| `--sf-spinner-gap` | Écart entre l'indicateur et l'étiquette. | `var(--sf-space-1/2)` (varie par taille) |
| `--sf-spinner-text-color` | Étiquette sous l'indicateur. Utilise la couleur de l'indicateur (`currentColor`) : `on-surface-variant` pour un indicateur autonome ou la couleur de la commande de jointure. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-loader`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-loader--look-accent` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `inline` | `display` |
| `--sf-loader--look-comet` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `none` | `display` |
| `--sf-loader--look-dash` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `none` | `display` |
| `--sf-loader--look-motion` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | Désactiver. Les modificateurs le définissent, par exemple `:where([data-sf-spinner]:not([data-sf-spinner=""]))` : `inline` | `display` |
| `--sf-loader-arc-duration` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-loader-container` : `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## Voir aussi

- [Barre de progression](/fr/components/feedback/progress-bar/)
- [Squelette de chargement](/fr/components/feedback/skeleton/)
- [Composante intelligente pour spinner](/fr/smart/feedback/spinner/)
