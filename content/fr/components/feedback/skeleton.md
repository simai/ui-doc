---
title: "Squelette de chargement"
description: "Réservez la place d’un contenu pendant son chargement en reprenant sa forme définitive."
profile: reference
---

# Squelette de chargement

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Un squelette réserve de l'espace pour le contenu et imite sa forme, comme des lignes de texte, un avatar ou une image. Le remplacement de celui-ci maintient la mise en page stable. Pour une opération courte sans mise en page prévisible, utilisez un [lanceur](/fr/components/feedback/spinner/). Quand aucune donnée n'est disponible, utilisez un [Désignateur de place](/fr/components/feedback/placeholder/).

## Exemple

:::example {id="components/skeleton/basic" label="Chargement d'un profil"}
:::

## Balisage

L'exemple ci-dessus montre le markup minimum : un conteneur `sf-skeleton` avec des formes `sf-skeleton-text` à l'intérieur.

- `sf-skeleton` s'est formée verticalement sans vides et porte la classe d'animation. Sans classe d'animation, les formes restent immobiles.
- `sf-skeleton-text` dessine une forme. Réglez sa hauteur avec `sf-skeleton-text--size-*` et sa largeur avec les utilitaires de largeur (`w-full`, `w-1/2`) ou dimensions Framework.
- Appliquer des classes de forme sur la forme elle-même: `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded` ou `sf-skeleton-icon`.
- Masquer le conteneur des lecteurs d'écran avec `aria-hidden="true"` et marquer la région en attente de contenu avec `aria-busy="true"`.

## Variantes

### Forme

Sans classe de forme, le composant représente une ligne de texte avec les angles arrondis des boutons et des champs (`--sf-radius--ui`). Utilisez `sf-skeleton-circle` pour un avatar ou une icône, `sf-skeleton-square` pour un bouton ou une miniature avec l’arrondi des contrôles, et `sf-skeleton-rounded` pour une carte ou une image avec le rayon des cartes (`--sf-radius--surface`). Sans largeur ni hauteur explicite, la forme est carrée et suit son niveau de taille. À la taille `1`, sa hauteur correspond à celle d’un bouton. `sf-skeleton-icon` donne la même largeur et la même hauteur pour représenter une icône carrée ou, avec `sf-skeleton-circle`, un avatar rond.

:::example {id="components/skeleton/overview" label="Formes de l’écran de chargement"}
:::

### Taille

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [référence des classes](#classes)

Les classes `sf-skeleton-text--size-1/7` à `sf-skeleton-text--size-7` définissent la hauteur de la forme selon l’échelle typographique du Framework. Pour du texte, choisissez la taille de police prévue. La hauteur de chaque barre correspond à celle d’une capitale (0,727 fois la taille de police, arrondie au nombre pair de pixels le plus proche) : 8, 10, 12, 14 et 18 px pour du texte de 12, 14, 16, 20 et 24 px. La barre est centrée dans la hauteur de ligne correspondante. Les barres successives réservent l’espace exact qu’occuperont les lignes de texte ; la mise en page reste ainsi stable au chargement des données. Les cercles, les carrés, les icônes et les formes de hauteur explicite occupent exactement la hauteur indiquée. `--sf-skeleton-text--height` définit la taille de police qui sert à dimensionner la barre, l’icône et les formes sans dimensions explicites. Réglez séparément la hauteur de ligne avec `--sf-skeleton-text--line`. Les niveaux `1/7`, `1/6` et `1/5` sont plus fins que la plus petite taille de texte. Utilisez-les pour un séparateur ou un trait sous un titre.

:::example {id="components/skeleton/sizes" label="Tailles des formes"}
:::

### Motion

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [référence des classes](#classes)

La classe conteneur contrôle le mouvement pour chaque forme. `sf-skeleton--animation-pulse` varie doucement l'opacité, `sf-skeleton--animation-wave` balaie un point culminant sur chaque forme et `sf-skeleton--animation-none` les maintient immobiles. La préférence de mouvement réduit du système désactive à la fois les animations d'impulsions et d'ondes.

:::example {id="components/skeleton/motion" label="Animation de l’écran de chargement"}
:::

## Accessibilité

- Masquer les formes des lecteurs d'écran avec `aria-hidden="true"` et les garder hors de l'ordre de focus.
- Définissez `aria-busy="true"` sur la région pendant que son contenu se charge, puis `aria-busy="false"` après remplacement. Si le chargement prend beaucoup de temps, annoncez-le en utilisant le texte `sr-only` ou une région `role="status"`.
- En cas d'échec, remplacer le squelette par un message clair et une action pour récupérer.
- En mode couleurs forcées, les formes utilisent la couleur du texte du système et le surlignement est désactivé.

## JavaScript

Le composant enregistre une classe `Skeleton` qui construit le conteneur et forme à partir de paramètres. `SF.Loader` est disponible à l'heure où `sf-loader-init` s'enclenche sur `window`. `SF.Loader.ready('Skeleton', callback)` passe la classe au callback une fois enregistré.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

Les paramètres sont `count` (1 à 20 formes), `size` (niveau de hauteur), `width` et `height` (valeurs séparées par des virgules, une par forme, en pourcentages ou dans les dimensions du Framework comme `d2`), `animation` (`pulse` par défaut, ou `wave` ou `none`) et `variant` (`text`, `circle`, `square` ou `rounded`). Définissez `type: 'icon'` pour obtenir un carré. Le conteneur reçoit automatiquement `aria-hidden="true"`. Le composant n’émet aucun événement.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-skeleton` |
| Éléments | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| Modificateurs | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-skeleton`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-skeleton-background-color` | Barres et formes de porte-places. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | Surlignez qui balaye le long d'un bar dans l'animation de vagues. | `var(--sf-surface-container-active)` (varie par animation) |
| `--sf-skeleton-radius` | Les cercles restent en rond. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | Écart entre les barres répétées. Les lignes de texte empilent sans cet écart. | `0` |
| `--sf-skeleton-animation-duration` | Durée d'une impulsion ou d'une vague. | `calc(var(--sf-duration-slow) * 3)` (varie par animation) |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-skeleton`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | Désactiver. Les modificateurs le définissent, par exemple `.sf-skeleton-text` : `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | Désactiver. Les modificateurs le définissent, par exemple `.sf-skeleton-text--size-1` : `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-skeleton-text--size-1` : `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | Désactiver. Les modificateurs le définissent, par exemple `.sf-skeleton-text--size-1` : `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | Désactiver. Les modificateurs le définissent, par exemple `.sf-skeleton-text--size-1` : `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## Voir aussi

- [Indicateur de chargement](/fr/components/feedback/spinner/)
- [Espace réservé](/fr/components/feedback/placeholder/)
- [Composant intelligent pour squelette](/fr/smart/feedback/skeleton/)
