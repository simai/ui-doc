---
title: "Avatars"
description: "Représentez une personne, une organisation ou un objet par une photo, des initiales ou une icône."
profile: reference
---

# Avatars

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

Un avatar aide les utilisateurs à reconnaître une personne, une organisation ou un objet système par sa photo, ses initiales ou son icône. Il représente une identité. Enroulez-la dans un lien ou un bouton pour la rendre interactive.

## Exemple

:::example {id="components/avatars/overview" label="Avatars à côté des noms"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : un élément avec la classe de bloc `sf-avatar`, une variante de contenu et une classe de taille (`sf-avatar--size-1`).

- Utilisez l'un des trois types de contenus : une photo `<img class="sf-avatar-image">`, des initiales avec `sf-avatar--text`, ou une icône `sf-icon` avec `sf-avatar--placeholder`.
- Les composants définissent la taille, la forme et les couleurs. Utilisez les utilitaires `flex items-cross-center content-main-center` pour centrer le contenu.
- Si un nom visible accompagne l'avatar, cacher l'avatar de la technologie d'assistance (`aria-hidden="true"` sur l'avatar et `alt=""` sur la photo).
- Faites de l'avatar un lien ou un bouton uniquement lorsqu'il navigue ou effectue une action, comme l'ouverture d'un profil : `<a class="sf-avatar">` ou `<button class="sf-avatar">`.

## Variantes

### Contenu

`sf-avatar--text`, `sf-avatar--placeholder` • [Référence](#classes)

Une photo rend une personne plus facile à reconnaître. Utilisez les initiales (`sf-avatar--text`) lorsque vous connaissez le nom mais n'avez pas de photo. Utilisez une icône (`sf-avatar--placeholder`) pour un objet invité ou inconnu. Initiales et icônes utilisent un remplissage neutre.

:::example {id="components/avatars/content" label="Photo, initiales et icône"}
:::

### Taille

L'échelle `1/4`, `1/3`, `1/2`, `1`, `2` et `3` aligne les avatars avec des contrôles de la même taille. Choisissez une taille basée sur la densité: `1/2` ou `1` pour une liste ou une table et `2` ou `3` pour une carte de profil.

:::example {id="components/avatars/sizes" label="Tailles des avatars"}
:::

### Adapter l’avatar à la hauteur de ligne

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [Référence](#classes)

Utilisez `sf-avatar--line-1/2`, `sf-avatar--line-1`, ou `sf-avatar--line-2` au lieu d'une classe de taille pour correspondre à la hauteur de ligne du texte de la même taille. Cela fonctionne à l'intérieur d'une phrase, d'un commentaire ou d'une cellule de table.

:::example {id="components/avatars/line" label="Avatar à la hauteur de ligne de texte"}
:::

### Forme

`sf-avatar--square` • [Référence](#classes)

Utilisez un cercle pour une personne. Utilisez `sf-avatar--square` pour arrondir les coins avec le rayon de contrôle pour les organisations, applications et autres objets où une photo de profil circulaire serait trompeuse.

:::example {id="components/avatars/shapes" label="Avatars ronds et carrés"}
:::

### État

`sf-online-indicator--online`, `sf-online-indicator--offline` • [Référence](#classes)

L’indicateur `sf-online-indicator` dans l’angle signale la disponibilité : `sf-online-indicator--online` pour une personne en ligne et `sf-online-indicator--offline` pour une personne hors ligne. Le badge `sf-avatar-badge sf-avatar-badge--company` indique l’organisation associée. Adaptez la taille de l’indicateur et du badge (`--size-1/4` à `--size-3`) à celle de l’avatar. Pour les positionner, appliquez `relative` à l’avatar et `absolute bottom-0 inline-end-0` à l’indicateur. L’indicateur n’exprime l’état que par sa couleur, et l’avatar est masqué aux technologies d’assistance. Ajoutez donc un texte visible, par exemple « Anna Bell — en ligne ».

:::example {id="components/avatars/status" label="État"}
:::

### Compteur et pastille

Placez le compteur d’éléments non lus ou la pastille de nouveauté directement dans l’avatar. Utilisez `<span class="sf-badge sf-badge--anchored" data-count="3"></span>`, ou le même élément avec `data-dot`, comme enfant direct de `sf-avatar`. Le Framework le positionne automatiquement. Le centre du badge se place en haut, du côté de fin de ligne (à droite pour une écriture de gauche à droite, à gauche dans l’autre sens). Sur un avatar rond, il se trouve sur la circonférence à 45°. Sur un avatar carré `sf-avatar--square`, il se place au point équivalent de l’angle arrondi. L’indicateur d’état reste en bas du même côté pour que les deux soient visibles.

:::example {id="components/avatars/badge-sizes" label="Compteur et pastille"}
:::

La taille de l'insigne dépend de la taille de l'avatar.

| Taille de l'avatar | Compter | Point | Anneau |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | Affiché comme un point | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | Affiché comme un point | 8px | 2px |
| `sf-avatar--size-1` | 16px haut | 10px | 2px |
| `sf-avatar--size-2` | 20px haut | 12px | 2px |
| `sf-avatar--size-3` | Haut de 24px | 14px | 2px |

Les valeurs supposent une taille de police de 16 px à la racine. Les petits avatars (`1/4`, `1/3`, `1/2`) affichent une pastille, car les chiffres y seraient difficiles à lire. Le nom accessible et l’infobulle conservent le nombre. Un chiffre tient dans un cercle. Deux ou trois chiffres élargissent le badge horizontalement. Les valeurs supérieures à `data-cap` (par défaut `99`) s’affichent sous la forme `99+`.

:::example {id="components/avatars/badge-kinds" label="Seuil et point"}
:::

Les chiffres et la pastille sont masqués aux technologies d’assistance. Le script du badge ajoute une expression traduite à `aria-label` de l’avatar : par exemple « Anna Bell, 3 éléments non lus » ou « Anna Bell, nouveau ». Le compteur suit les règles de pluriel de la langue de la page pour des valeurs comme 1, 3, 5, 21, 101 et 120. Le nom contient toujours le nombre exact : même si le badge affiche `99+`, le nom peut indiquer « Anna Bell, 120 éléments non lus ». À `0`, le badge disparaît et le nom d’origine est rétabli. Pour personnaliser les libellés, utilisez `data-label`. Voir [Insigne sur une ancre](/fr/components/feedback/badges/#badge-ancré).

Un anneau de la couleur de la surface environnante sépare le badge de l’avatar. Sur les surfaces en relief du Framework (listes déroulantes, menus contextuels, sous-menus, panneaux de navigation administrative, volets, fenêtres contextuelles, boîtes de dialogue et notifications), il adopte automatiquement la couleur de la surface dans les deux thèmes. Pour une surface personnalisée, définissez `--sf-badge-ring-color`.

### Libellé

Utilisez `sf-avatar-label-group` pour placer un nom (`sf-avatar-label-group-title`) et une deuxième ligne (`sf-avatar-label-group-text`) à côté de l'avatar à l'intérieur de `sf-avatar-label-group-container`. Mettez la taille du groupe `sf-avatar-label-group--size-*` à la taille de l'avatar pour coordonner le texte et l'espacement.

:::example {id="components/avatars/label" label="Avatar étiqueté"}
:::

### Groupe

`sf-avatar-group--size-xs` • [Référence](#classes)

Utilisez `sf-avatar-group` pour une pile de participants. Les avatars se chevauchent à l'intérieur de `sf-avatar-group-avatars`. Définissez le chevauchement avec `sf-avatar-group--size-xs`, `--size-sm`, ou `--size-md`. Ajoutez un enveloppeur `sf-add-button` autour d'un bouton à icône de contour pour terminer le groupe avec une action Ajouter.

:::example {id="components/avatars/group" label="Groupes d’avatars"}
:::

### Carte

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [Référence](#classes)

Utilisez `sf-avatar-card` pour afficher une grande photo avec un nom (`sf-avatar-card-title`) et une ligne de texte (`sf-avatar-card-row`) en dessous. Utilisez `sf-avatar-card--square` pour une image 1:1 et `sf-avatar-card--portrait` pour 9:16. Utilitaires définissent la surface de la carte et le espacement intérieur.

:::example {id="components/avatars/cards" label="Carte"}
:::

### Couleur des initiales

Pour les initiales uniquement, utilisez `.sf-avatar--text.sf-hue-<name>` avec l’une des seize teintes [palette statique](/fr/guide/colour/palettes/#palette-statique). Dans les deux thèmes, les rôles `--sf-hue-container` et `--sf-on-hue-container` de la teinte donnent un fond discret et un texte lisible. Les images et les espaces réservés conservent leur aspect, et `--sf-avatar-background-color` et `--sf-avatar-color` restent prioritaires. Pour choisir côté serveur la couleur correspondant à un nom, voir [avatar intelligent](/fr/smart/content/avatar/#couleur-des-initiales).

:::example {id="components/avatars/tones" label="Huit couleurs pour les initiales"}
:::

## États

### Focus

Le lien avatar `a.sf-avatar` et le bouton avatar `button.sf-avatar` montrent une fine bordure d'accent sur le hover et un anneau de mise en valeur sur `:focus-visible` lorsque les utilisateurs onglet à eux. L'exemple utilise `focus-visible`, que le CSS manipule comme `:focus-visible`.

:::example {id="components/avatars/state-focus" label="Lien d’avatar avec le focus"}
:::

## Accessibilité

- Donnez une photo descriptive significative `alt`. Si le nom apparaît à côté, utilisez `alt=""`.
- Masquer les initiales, les icônes, les indicateurs et les badges de la technologie d'assistance lorsque le texte adjacent transmet déjà leur signification.
- Convoyez l'état dans le texte ainsi que par la couleur de l'indicateur. Par exemple, écrivez.online à côté de l'avatar ou l'incluez dans le nom accessible du lien.
- Donnez à un avatar un nom accessible avec `aria-label` ou un texte visible, tel que.
- Utilisez `role="group"` avec un nom de groupe et un compte, tels que.Participants: 3... Donnez à chaque avatar `role="img"` et le nom de participant dans `aria-label`, comme le fait le composant Smart.
- L'indicateur, le badge et la pile de groupe utilisent le positionnement logique et le miroir dans les mises en page de droite à gauche.

## Classes

**`sf-avatar`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-avatar` |
| Éléments | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| Modificateurs | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| Tailles | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-online-indicator` |
| Modificateurs | `sf-online-indicator--away`, `sf-online-indicator--online` |
| Tailles | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-add-button` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-avatar`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-avatar-background-color` | Remplissez les initiales ou un marqueur. Une photo le couvre. | `var(--sf-surface-container)`, selon la variante |
| `--sf-avatar-color` | Couleur des initiales et icône du marqueur de place. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | Couleur de bordure au repos. Le survol emploie sa propre couleur. | `transparent` |
| `--sf-avatar-border-width` | Largeur de la bordure de tous les côtés. | `var(--sf-px)` |
| `--sf-avatar-radius` | Rayon d'angle pour les variantes rondes et carrées. | `var(--sf-radius-circle)`, selon la variante |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-avatar`, `.sf-online-indicator`, `.sf-add-button`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--square` : `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--square` : `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.disabled .sf-avatar` : `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover` : `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--square` : `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--square` : `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover` : `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)` : `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--size-1` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-icon` : `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--largeur) - var(--sf-c2) + var(--sf-a1)) * 1000, var(---sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--largeur) - var(--sf-c6) + var(--sf-a1)) * 1000, var(---sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--largeur) - var(--sf-c8) + var(--sf-a1)) * 1000, var(---sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--largeur) - var(--sf-d1) + var(--sf-a1)) * 1000, var(---sf-a4))
      + clamp(var(---sf-a0), (var(---sf-avatar--largeur) - var(---sf-d3) + var(---sf-a1)) * 1000, var(---sf-a4)) ` | ` --sf-icon--font-size `, ` --sf-icon--hauteur `, ` --sf-icon--largeur
| `--sf-avatar--height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--size-1` : `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--size-1` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--square` : `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar--size-1` : `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company` : `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-badge--size-1` : `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-group .sf-avatar-group-avatars > *` : `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-group .sf-avatar--size-1/4` : `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-label-group` : `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text` : `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text` : `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title` : `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title` : `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-online-indicator--online` : `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## Voir aussi

- [Composante intelligente Avatar](/fr/smart/content/avatar/)
- [Composante intelligente Avatars](/fr/smart/content/avatars/)
- [Étiquettes](/fr/components/content/tags/)
