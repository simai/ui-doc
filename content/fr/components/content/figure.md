---
title: "Figure"
description: "Affichez une image, une vidéo ou une illustration avec une légende et choisissez comment le média occupe son cadre."
profile: reference
---

# Figure

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Une illustration affiche une image, une vidéo ou un dessin aux proportions choisies et peut recevoir une légende en dessous. Utilisez-la lorsqu’une image a besoin d’une légende ou lorsque les éléments d’un article ou d’une galerie doivent partager le même format. Le composant utilise les éléments natifs `figure` et `figcaption` et ne possède pas de script JavaScript propre.

## Exemple

:::example {id="components/figure/overview" label="Illustration au format 16:9 avec légende"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<figure class="sf-figure">` contenant un cadre `<div class="sf-figure-media">` avec l'image et un `<figcaption class="sf-figure-caption">` optionnel.

- `.sf-figure` crée une colonne avec un petit écart entre le média et la légende ci-dessous.
- `.sf-figure-media` est le framework média. Il clips son contenu aux coins arrondis de la surface. Un `img` niché, `video`, `svg`, `canvas`, `iframe` ou `picture` remplit sa largeur.
- `.sf-figure-caption` est une légende optionnelle dans le texte de petite page utilisant le rôle `--sf-on-surface-variant`. Ajoutez un crédit photo sur la même ligne après. ·.. par exemple.

Définissez `width` et `height` afin que la page réserve de l'espace pour l'image. Utilisez un `alt` vide pour les images décoratives.

Le bloc de contenu `content.figure` utilise ce composant (`props.ratio` : `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9` ; `props.fit` : `cover` ou `contain`). `content.media` l'utilise également pour les images. Voir [Blocs de contenu](/fr/guide/layouts/content-and-data/content-types/).

## Variantes

### Rapport largeur/hauteur et ajustement

`sf-figure--ratio-1x1`, `sf-figure--contain` • [Référence](#classes)

Sans proportions explicites, le cadre reprend celles du média. Fixez-les avec `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9` ou `-21x9`. Le média remplit le cadre et ses bords sont rognés. Avec `sf-figure--contain`, l’image reste entièrement visible et le reste du cadre conserve son fond (`--sf-surface-container`). Ce mode convient à un logo ou à un schéma qu’il faut afficher en entier.

:::example {id="components/figure/ratios" label="Même image dans cinq formats"}
:::

:::example {id="components/figure/contain" label="Remplir le cadre ou afficher l’image entière"}
:::

### Légende en surimpression

`sf-figure--caption-over`, `sf-figure--caption-plate` • [Référence](#classes)

Par défaut, la légende figure sous l’image. Pour la superposer, `sf-figure--caption-over` place un texte blanc le long du bord inférieur, sur un dégradé sombre qui s’estompe vers le haut. `sf-figure--caption-plate` ajoute une bande sombre unie derrière une longue légende ou sur une photo chargée. Les deux variantes maintiennent un contraste de 4,5:1 sur les photos claires et sombres dans les deux thèmes. Si la légende dépasse la hauteur de l’image, le cadre s’agrandit pour la contenir.

:::example {id="components/figure/caption-over" label="Légende en surimpression"}
:::

### Légende avec crédit

:::example {id="components/figure/author" label="Légende avec crédit photo"}
:::

### Sans image

`sf-figure--expressive` • [Référence](#classes)

Un cadre média vide affiche un fond uniforme `--sf-surface-container` comme espace réservé. Au niveau décoratif (`sf-figure--expressive` sur la figure ou `data-sf-style="expressive"` sur la racine de la page ou son conteneur), cet espace devient une couverture avec un dégradé diagonal entre deux tons voisins. La teinte provient de `sf-hue-<name>` sur la figure ou l’un de ses ancêtres ; à défaut, la couleur principale s’applique. Le niveau par défaut, `data-sf-style="strict"`, conserve le fond uni.

:::example {id="components/figure/placeholder" label="Espace réservé et couverture sans image"}
:::

### Tuile

`sf-figure--tile`, `sf-figure--ratio-auto` • [Référence](#classes)

Utilisez `sf-figure--tile` pour une vignette d’image dans une galerie, une liste de fichiers à envoyer ou un aperçu de conversation. Par défaut, les vignettes sont carrées (1:1), sauf si une classe indique un autre format. Utilisez `sf-figure--ratio-auto` pour conserver les proportions propres à chaque image. La vignette réserve sa forme, son fond et son rayon dès le premier affichage, ce qui évite tout déplacement pendant le chargement. `sf-figure-grid` crée autant de colonnes que le permet la dimension minimale des vignettes. Par défaut, elle vaut 160 px avec au moins deux colonnes ; `sf-figure-grid--s` utilise 96 px et trois colonnes, `sf-figure-grid--l` utilise 240 px et une colonne. L’écart est de 8 px.

:::example {id="components/figure/tiles" label="Vignettes en grille"}
:::

## Accessibilité

Le balisage natif `figure` et `figcaption` associe la légende à l'image. En mode couleurs forcées, la bordure du cadre utilise `CanvasText`.
## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-figure` |
| Éléments | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| Modificateurs | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-figure`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-figure-background-color` | Remplissage de blocs de médias, visible autour d'une image ou d'une vidéo contenue. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | Couleur de bordure du cadre médiatique. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | La largeur de la bordure du cadre média. Aucune bordure n'apparaît jusqu'à ce qu'une largeur soit définie. | `var(--sf-0)` |
| `--sf-figure-radius` | Le rayon de la monture média. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | Couleur de la légende. | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | Écart entre le milieu et la légende : 8 à toutes les largeurs, ou 4 en densité compacte. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-figure`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-figure--on` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))` : `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-figure.sf-figure--caption-over > .sf-figure-caption` : `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-figure--ratio-1x1` : `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-figure-grid` : `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-figure-grid` : `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-figure-grid` : `var(--sf-f0)` | `grid-template-columns` |
