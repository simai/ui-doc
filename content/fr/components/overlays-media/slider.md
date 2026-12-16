---
title: "Diaporama"
description: "Affichez une suite de diapositives une par une, avec des flèches, des points de pagination et des miniatures."
profile: reference
---

# Diaporama

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

Un curseur de contenu affiche des images, des cartes ou d'autres éléments d'égale importance un à la fois. Les utilisateurs naviguent avec des flèches et des points. Utilisez-les lorsque les utilisateurs peuvent parcourir les éléments individuellement. Gardez une liste ou une grille lorsque les utilisateurs ont besoin de voir les éléments ensemble.

Utilisez le curseur de classe pour le balisage statique et les modèles de serveur. Le [smart slider](/fr/smart/content/slider/) (`<sf-slider>`) rend le même balisage et ajoute une galerie de miniatures. Le carrousel, `sf-carousel`, est le curseur [ancien nom](/fr/components/overlays-media/carousel/). Utilisez le [moteur de glissement](/fr/components/tools/swiper/) directement pour une piste personnalisée qui ne nécessite ni flèches de curseur ni points.

## Exemple

:::example {id="components/slider/overview" label="Diaporama avec flèches"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. Nest `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`. En plus de la piste principale, placez `sf-slider-controls` avec `sf-slider-arrows` et `sf-slider-dots`.

- Le script de composants trouve chaque `.sf-slider` et l'initialise à l'aide du [moteur de glissement](/fr/components/tools/swiper/) du composant `swiper`. Le moteur nécessite les classes `swiper`, `swiper-wrapper` et `swiper-slide`.
- Les flèches sont des boutons d'icône (`sf-icon-button`) avec les classes `sf-slider-button-prev` et `sf-slider-button-next`. Donnez chacun son propre `aria-label`.
- Ajoutez un conteneur `sf-slider-dots ... sf-slider-pagination` vide. Le script insère un bouton `sf-slider-dots-dot` par diapositive.
- Faites glisser la piste à la souris, au doigt ou au stylet. Relâchez après avoir parcouru plus de 15 % de la largeur d’une diapositive, ou balayez rapidement, pour passer à la diapositive voisine. Sinon, la piste revient à sa position initiale. Un mouvement vertical fait défiler la page. Relâcher la piste n’active pas le lien sous le pointeur. Les champs des diapositives conservent leurs commandes au clavier. `data-swiper-allow-touch-move="false"` désactive tout glissement et `data-swiper-simulate-touch="false"` désactive seulement le glissement à la souris.
- Le script fait des diapositives cachées `inert`, de sorte que leurs liens et boutons ne peuvent pas recevoir la focus.
- Chaque `sf-slider-thumbnail` dans la bande `sf-slider-thumbnails` est un bouton nommé à partir du texte de l'image `alt`. La vignette actuelle a `aria-current`. La bande a un stop Tab. Les touches flèche, la maison et le commutateur Fin slides. La [smart slider](/fr/smart/content/slider/) peut rendre une galerie de vignettes complète.
- Utilisez `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, ou `21/9`) pour maintenir la piste d'image à un rapport d'aspect fixe.
- Avec `data-autoplay`, les diapositives défilent automatiquement uniquement si un bouton de pause `sf-slider-rotation` est visible. Le défilement automatique s’interrompt tant que le focus reste dans le diaporama et reste désactivé si l’utilisateur préfère réduire les animations. Définissez les libellés du bouton avec `data-pause-label` et `data-play-label`.

## Variantes

### Placement de la navigation

`sf-slider--content` • [Référence des classes](#classes)

Par défaut, les flèches et les points se superposent aux diapositives, ce qui convient aux images et autres médias. Pour des cartes contenant du texte et des actions, utilisez `sf-slider--content` : les commandes se placent sur une ligne sous les diapositives, qui conservent leur hauteur naturelle. Une partie de la carte suivante reste visible. Par défaut, la zone affiche 1,15 carte, puis 2,2 au point de rupture `sm`, sauf si `data-slides-per-view` fixe un nombre différent.

:::example {id="components/slider/content" label="Placement de la navigation"}
:::

### Flèches

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [Référence des classes](#classes)

Sur des cartes posées sur le fond de page, `sf-slider-arrows` affiche des flèches discrètes sans fond propre. `sf-slider-arrows--plate` place chaque flèche sur une petite surface en relief avec ombre pour la faire ressortir sur une image. `sf-slider-arrows--light` affiche des flèches sombres dans des cercles clairs pour les deux thèmes. Les effets de survol et d’appui se dessinent sur ce fond clair. `sf-slider-arrows--dark` utilise des cercles sombres.

:::example {id="components/slider/arrows" label="Flèches"}
:::

### Points de navigation et compteur

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [Référence des classes](#classes)

Les points mesurent 8 px à toutes les tailles. Le point actif s’allonge en un trait de 24 × 8 px dans la couleur principale. Utilisez `sf-slider-dots--plate` pour afficher les points sur un fond superposé à une image ou `sf-slider-dots--bare` pour les placer au début d’une ligne sous les cartes. Tous les points partagent un seul arrêt de tabulation. Les flèches, Début et Fin permettent de changer de diapositive. À partir de huit diapositives, un compteur tel que « 2 / 12 » (`sf-slider-dots--count`) remplace les points.

:::example {id="components/slider/dots" label="Points sur fond ou sous les cartes"}
:::

### Placement dans l'image

`data-indicator="inside"` • [Diaporama](/fr/smart/content/slider/)

Pour un diaporama d’images ou de bandeaux, définissez `data-indicator="inside"` sur le bloc afin de placer les points (`sf-slider-dots--bare`) et le bouton de pause dans la partie inférieure de l’image. La distance au bord inférieur est `--sf-slider-dots-offset-block` (`--sf-space-2` par défaut). Les commandes partagent une ligne sans fond ni voile. Un compteur tel que « 2 / 12 » se place dans l’angle de fin de ligne. Sans cet attribut, l’indicateur reste sous l’image. Les diaporamas de cartes (`sf-slider--content`) et les diaporamas avec miniatures conservent toujours l’indicateur sous l’image.

Le diaporama choisit automatiquement la couleur des points. À chaque changement de diapositive, chargement d’image ou redimensionnement, il échantillonne la bande d’image située derrière eux et choisit la couleur la plus lisible : `--sf-on-surface-media` pour la couleur claire ou `--sf-surface-media-active` pour la sombre. S’il ne peut pas échantillonner l’image (image distante sans CORS, vidéo ou image d’arrière-plan), ou si la bande est trop hétérogène, il utilise des points clairs entourés d’un liseré sombre de 1 px. Pour désactiver l’échantillonnage, définissez `data-indicator-ink="light"`, `"dark"` ou `"outline"`. La variable `--sf-slider-indicator-ink` est prioritaire sur tous ces réglages.

Le [smart content slider](/fr/smart/content/slider/) utilise `indicator="inside"` et `indicator-ink` pour les mêmes paramètres, comme le montre l'exemple.

:::example {id="components/slider/inside" label="Points sur l'image"}
:::

### Lecture en boucle

Par défaut, le curseur s'arrête aux premières et dernières diapositives. Définissez `data-loop="true"` pour enrouler lorsque la séquence n'a pas de début ou de fin significatif.

:::example {id="components/slider/loop" label="Diaporamas avec ou sans lecture en boucle"}
:::

### Lecture automatique, rapport largeur/hauteur et compteur

Un curseur avec `data-autoplay` avance automatiquement uniquement avec un bouton de pause `sf-slider-rotation` à l'intérieur de `sf-slider-rotation-place`. Sur une image, le bouton est assis sur une plaque dans le coin supérieur. Avec `data-ratio="16/9"`, chaque diapositive remplit un cadre 16:9. À huit diapositives ou plus, un compteur tel que.2 / 12. remplace les points.

:::example {id="components/slider/autoplay" label="Huit diapositives au format 16:9 avec bouton de pause"}
:::

## États

Le script définit les états de flèche et de point en fonction de la position de la piste. Le composant applique automatiquement les styles hover.

### Aux extrémités

Sur la première diapositive, la flèche précédente reçoit `swiper-button-disabled` et apparaît muette. La même chose s'applique à la flèche suivante sur la dernière diapositive. Avec `data-loop="true"`, la piste n'a pas de limites. Le point actuel reçoit la classe `active`.

:::example {id="components/slider/state-boundary" label="Diaporama sur la première diapositive"}
:::

### Focus

L'affichage de l'anneau `:focus-visible` est affiché par onglet sur une flèche ou un point. L'exemple utilise la classe `focus-visible` pour afficher cet état.

:::example {id="components/slider/state-focus" label="Flèche et point de pagination avec le focus"}
:::

## Accessibilité

- Attribuez aux flèches des valeurs `aria-label` explicites, par exemple « Diapositive précédente » et « Diapositive suivante ». Les points de navigation reçoivent un nom dans la langue de la page, comme « Aller à la diapositive 1 ». Le point actif porte `aria-current="true"`.
- Le curseur est une région nommée (`role="region"`) avec la description de rôle.Alimentation `aria-label` ou `aria-labelledby` dans le balisage de page. Sinon, le curseur utilise `data-label`, tombant à.
- Chaque diapositive est un groupe avec la description de rôle.slide. et un nom de position tel que.2 de 5.. Personnalisez-les avec `data-slide-label` (`{n}`, `{count}`) et `data-slide-roledescription`.
- L'ordre de glissement dans le balisage détermine l'ordre de lecture. Garder les informations essentielles disponibles en dehors du curseur ainsi.
- Les diapositives visibles restent dans l'ordre Tab. Les diapositives cachées sont sautées.
- Avec `prefers-reduced-motion`, les diapositives se succèdent sans animation et la lecture automatique est désactivée.
- Activer la lecture automatique (`data-autoplay="true"`) uniquement avec un bouton de pause visible. Le script met en pause la lecture automatique alors que la focus est à l'intérieur du curseur ou que l'onglet du navigateur est caché. Le bouton change son icône et son nom accessible entre.

## JavaScript

Définissez les attributs suivants `data-*` sur `sf-slider` ou `sf-slider-main`.

| Attribut | Propriété contrôlée |
|:---|:---|
| `data-loop` | Enroulez-vous aux extrémités de la piste |
| `data-slides-per-view` | Nombre de diapositives visibles à la fois (par défaut 1) |
| `data-speed` | Durée de transition en millisecondes. Par défaut, `--sf-slider--duration`. |
| `data-autoplay`, `data-autoplay-delay` | Reproduire automatiquement et retarder entre les diapositives (par défaut 3000 millisecondes) |
| `data-swiper-keyboard="true"` | Utilisez les touches fléchées pour changer de diapositives pendant que le focus est à l'intérieur de la piste |
| `data-swiper-initial-slide` | Indice zéro de la diapositive initiale |
| `data-swiper-options` | Options de moteur comme objet JSON, comme `breakpoints` |

Utilisez `SF.Slider` pour contrôler le curseur à partir du code. Ici, `root` est l'élément `sf-slider`.

| Fonction | Comportement |
|:---|:---|
| `SF.Slider.bind(root)` | Liez le curseur et retournez l'instance Swiper |
| `SF.Slider.refresh(root)` | Recalculer le curseur après le changement des diapositives |
| `SF.Slider.unbind(root)` | Délivrer le curseur |

`bind` renvoie `null` pendant le chargement du moteur Swiper. Une fois le moteur prêt, le script initialise automatiquement le diaporama. L’instance émet `slideChange`, `transitionEnd`, `autoplayStart` et `autoplayStop` et fournit les méthodes `slideTo(index)`, `slideNext()` et `slidePrev()`. Dans l’exemple, la page attend l’instance puis indique le numéro de la diapositive courante lors de `slideChange`.

:::example {id="components/slider/slide-change" label="Numéro de diapositive" preview=sandbox}
:::

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-slider` |
| Éléments | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| Modificateurs | `sf-slider--content` |

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-slider`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-slider-gap` | Écart entre les diapositives, les boutons de navigation et les miniatures. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | Insert des flèches de l'image des bords en ligne (`--sf-space-2` comme de component.slider 2.0.0). | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | Distance entre le bord inférieur de l’image et l’indicateur ou le bouton de pause placés dans l’image (`data-indicator="inside"`, component.slider 2.2.0). Sous l’image, l’espacement provient de `--sf-slider-gap`. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | Longueur de la face de la poignée. | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | - Rayon de coin de miniature. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | Surpasser la couleur de l'indicateur à l'intérieur d'une image (`data-indicator="inside"`). Si le curseur ne fonctionne pas, il échantillonne l'image et sélectionne `--sf-on-surface-media` ou `--sf-surface-media-active` (component.slider 2.1.0). | `var(--sf-on-surface-media)`, selon l'indicateur-encre et l'image échantillonnée |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-slider`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-ratio="16/9"]` définit `16 / 9`. | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-arrows--light` définit `var(--sf-ui-blur-medium)`. | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-arrows--light` définit `var(--sf-shadow-raised)`. | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark` définit `var(--sf-ui-blur-medium)`. | `backdrop-filter` |
| `--sf-slider-dots--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light` définit `var(--sf-primary)`. | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots--framed` définit `var(--sf-radius-3)`. | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots--framed` définit `var(--sf-radius-3)`. | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots--framed` définit `var(--sf-radius-3)`. | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots--framed` définit `var(--sf-radius-3)`. | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark` définit `var(--sf-shadow-raised)`. | `box-shadow` |
| `--sf-slider-dots--fill-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare` définit `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))`. | `background-color` |
| `--sf-slider-dots--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots` définit `var(--sf-space-1/3)`. | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light` définit `var(--sf-ui-1--space-y)`. | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light` définit `var(--sf-ui-1--space-y)`. | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light` définit `var(--sf-ui-1--space-y)`. | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light` définit `var(--sf-ui-1--space-y)`. | `padding-top` |
| `--sf-slider-dots-dot--active-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)` définit `var(--sf-primary)`. | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots` définit `var(--sf-c2)`. | `width` |
| `--sf-slider-dots-dot--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots .sf-slider-dots-dot` définit `transparent`. | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots .sf-slider-dots-dot` définit `var(--sf-radius-circle)`. | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots .sf-slider-dots-dot` définit `var(--sf-radius-circle)`. | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots .sf-slider-dots-dot` définit `var(--sf-radius-circle)`. | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots .sf-slider-dots-dot` définit `var(--sf-radius-circle)`. | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots` définit `var(--sf-on-surface)`. | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots` définit `var(--sf-a8)`. | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots` définit `var(--sf-ui-1/3--control-height)`. | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider-dots` définit `var(--sf-a8)`. | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))` définit `var(--sf-opacity-80)`. | `opacity` |
| `--sf-slider-indicator--ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))` définit `var(--sf-slider-indicator--ink-light)`. | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))` définit `var(--sf-surface-media-active)`. | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))` définit `var(--sf-on-surface-media)`. | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | Aucune valeur par défaut. Exemple de modificateur : `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))` définit `var(--sf-slider-indicator--ink-dark)`. | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## Voir aussi

- [Moteur de défilement des diapositives](/fr/components/tools/swiper/)
- [Correcteur intelligent](/fr/smart/content/slider/)
