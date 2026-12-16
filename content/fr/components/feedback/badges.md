---
title: "Badges"
description: "Indiquez un état, une catégorie ou un nombre dans un petit badge à côté d’un élément."
profile: reference
---

# Badges

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

Un badge affiche un statut court, une catégorie ou un compte à côté d'un élément. Il complète le contenu principal. Utilisez un bouton, un filtre ou [alerte](/fr/components/feedback/alerts/) pour ces fonctions. Pour un statut sans texte, utilisez un [point de l'état](/fr/components/feedback/dot/).

## Exemple

:::example {id="components/badges/basic" label="Badge d’état"}
:::

## Balisage

L'exemple ci-dessus montre le markup minimum. Nest `sf-badge-text` à l'intérieur de `sf-badge-text-container` à l'intérieur de `sf-badge`. Mettre un `sf-icon` optionnel à l'intérieur de `sf-badge-icon-container`.

- Donnez à `sf-badge` une classe d'apparence, une classe de couleur et une taille. Sans apparence et classes de couleur, l'insigne utilise la couleur de texte secondaire pour son remplissage. La taille par défaut est `1/3`.
- Placez le texte dans `sf-badge-text`. Il reste sur une ligne et tronque avec une ellipse quand l'espace est limité.
- Placez une icône optionnelle avant ou après le texte.

Cours d'insigne supplémentaires:

- `sf-badge--line-text` correspond au texte environnant. Le badge prend la hauteur de ligne et le nombre prend la taille de la police, sans paramètre de taille séparé. Un chiffre unique forme un cercle une ligne haut.
- `sf-badge--disabled` est un insigne à l'intérieur d'un contrôle désactivé, comme une carte de sélection ou un élément de menu. Il utilise des couleurs désactivées dans chaque apparence.
- `sf-badge--dot` montre un point sur une ancre sans numéro. Sa taille suit l'étape de taille de l'ancre.
- `sf-badge-spinner` remplace l'icône par un spinner pendant que le travail est en cours, en gardant le badge de la même taille.

## Variantes

### Apparence

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [référence des classes](#classes)

Par défaut, même sans classe d’apparence, le badge a un fond gris discret `neutral`. Utilisez `sf-badge--tonal` avec un rôle ou un état pour teinter ce fond. `sf-badge--outline` donne un badge à simple bordure à côté d’un titre, par exemple pour une version ou un type. Le fond plein `sf-badge--main` est réservé à un compteur qui doit attirer l’attention dans l’état d’erreur (`sf-badge--main sf-badge--error`). Avec toute autre couleur, `main` produit un fond teinté.

:::example {id="components/badges/types" label="Styles de badges"}
:::

### Couleur

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [référence des classes](#classes)

Utilisez un rôle thématique (`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary`, ou `sf-badge--on-surface`) ou un statut (`sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, ou `sf-badge--error`). Choisissez un statut basé sur sa signification. Le rôle `on-surface` n'a pas d'apparence tonale.

:::example {id="components/badges/overview" label="Couleurs des badges selon le style"}
:::

### Couleurs de la palette

`sf-badge--<hue>` • [référence](#classes)

Pour une couleur issue des données, par exemple celle d’une rubrique du catalogue ou d’une étiquette de projet, utilisez uniquement la [palette statique](/fr/guide/colour/palettes/#palette-statique), avec une classe de teinte : `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet`, et ainsi de suite pour chacun des seize noms, de `red` à `gray`. La classe définit elle-même le fond, le ton 50 au degré de remplissage 24 (`--sf-teal-50--alfa-24`), et le texte `--sf-on-surface` : le badge reste lisible de la même façon dans les thèmes clair et sombre. Évitez les codes de couleur personnalisés comme `#00838f`. Pour les statuts, comme réussite ou erreur, utilisez les classes d’état : avec une classe d’état, la teinte ne s’applique pas. L’onglet HTML donne le balisage.

:::example {id="components/badges/palette" label="Badges aux couleurs de la palette"}
:::

### Taille

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [référence des classes](#classes)

Les tailles `sf-badge--size-1/3`, `sf-badge--size-1/2` et `sf-badge--size-1` correspondent à des hauteurs de 24, 28 et 32 px sur ordinateur comme sur téléphone. Le corps du texte, l’espacement intérieur et la taille de l’icône évoluent ensemble. À taille égale, les badges `tonal`, `outline` et `main` ont la même hauteur. Reprenez la taille des contrôles voisins. Pour un compteur à un chiffre, ajoutez `sf-badge--figure` : la largeur devient égale à la hauteur, ce qui forme un cercle.

:::example {id="components/badges/sizes" label="Tailles des badges"}
:::

Le texte utilise `--sf-space-1/2` de espacement intérieur à partir du bord: 12 px sur bureau et 8 px sur téléphones, suivant l'échelle d'espacement. La variante compacte `sf-badge--tight` a son propre espacement intérieur.

:::example {id="components/badges/tight" label="Badges compacts et standard"}
:::

### En ligne avec le texte

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [référence des classes](#classes)

`sf-badge--line-1/2`, `sf-badge--line-1` et `sf-badge--line-2` alignent un badge avec le texte à l'étape de taille correspondante. Le badge prend la hauteur de ligne et son étiquette utilise une taille de police une étape plus petite sans espacement intérieur vertical supplémentaire. Cela préserve la hauteur des lignes de table et des lignes de champs.

:::example {id="components/badges/line" label="Badge intégré à une ligne de texte"}
:::

### Icônes

Une icône dans `sf-badge-icon-container` est située au début ou à la fin logique du badge et prend sa taille et sa couleur. Fournit le texte complet dans `sr-only` pour les badges uniquement icône et les comptes abrégés. Avec `sf-badge--icon-only`, le badge devient carré et montre juste l'icône. Le texte caché fournit son nom.

:::example {id="components/badges/icons" label="Badges avec icônes"}
:::

### Badge ancré

Placez un compteur ou un point à l'intérieur d'une ancre. Le Framework le positionne automatiquement, sans utilitaires de positionnement. Utilisez un `sf-avatar`, un `sf-icon-button`, ou un enveloppeur `sf-badge-anchor` autour d'une icône ou de tout autre élément. Le badge doit être un enfant direct de l'ancre:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

Le centre du badge se trouve en haut, du côté de fin de ligne de l’élément support (à droite dans une écriture de gauche à droite, à gauche dans l’autre sens). Sur un support rond, son centre est placé à 45° sur la circonférence. Sur un support arrondi, il occupe le point correspondant de l’arc ; sur un support carré, il coïncide avec l’angle. Le badge chevauche le support et le dépasse au maximum de la moitié de sa propre taille. L’indicateur d’état d’un avatar reste en bas du même côté.

:::example {id="components/badges/anchored" label="Badge ancré"}
:::

Enroulez une icône dans `sf-badge-anchor`. Le texte glyphe est sa ligature, alors gardez l'insigne hors de `sf-icon`. Choisissez `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2`, ou `--size-3` (par défaut `1`). Choisissez `sf-badge-anchor--square` (par défaut), `--rounded` (rayon de contrôle), ou `--round`. Le même enroulement peut ancrer un élément de paquet.

:::example {id="components/badges/anchor-wrapper" label="Conteneur d’icône"}
:::

| Attribut | Comportement |
|:---|:---|
| `data-count` | Un entier. Un zéro (`0`), vide ou négatif masque le badge. |
| `data-dot` | Un point sans numéro indique quelque chose de nouveau. Il apparaît lorsque `data-count` est absent. |
| `data-cap` | Le seuil par défaut est `99`. Les nombres plus grands apparaissent comme `99+`. |
| `data-label` | Libellé personnalisé. Pour un point, fournissez son équivalent textuel. Pour un compteur, séparez les formes du pluriel avec `\|` et indiquez le nombre avec `{count}`, comme dans `{count} request\|{count} requests`. |

Le script `SF.AnchoredBadge` observe les badges, y compris ceux ajoutés ou modifiés après le chargement. Il suffit que la page actualise les attributs. Utilisez `SF.AnchoredBadge.init(scope)` pour traiter immédiatement une partie de l’arbre DOM, ou `update(badge)` pour un seul badge. Une seule instance du script s’exécute par page, quel que soit le nombre d’éléments qui la chargent. Elle actualise le nom de l’élément porteur seulement si nécessaire et n’y ajoute jamais la même expression deux fois.

La taille de l'ancre détermine la taille de l'insigne :

| Étape de dimension de l'ancre | Compteur | Point | Anneau |
|:---|:---|:---|:---|
| `1/4`, `1/3` | affiché comme un point | 6px | 1px |
| `1/2` | affiché comme un point | 8px | 2px |
| `1` | 16px haut | 12px | 2px |
| `2` | 16px haut | 12px | 2px |
| `3` | 16px haut | 16px | 2px |

Les valeurs supposent une taille de police racine de 16 px. Un bouton à icône ou un conteneur utilise son niveau `--size-N`. Les avatars `1/4`, `1/3`, `--line-1/2` ou `--line-1` utilisent le niveau de support `1/3` ; les avatars `1/2` ou `--line-2` utilisent `1/2`. Sur les supports `1/3` et `1/2`, le nombre est remplacé par une pastille, mais le nom accessible et l’infobulle conservent le nombre exact. Les chiffres ont une chasse fixe : un chiffre forme un cercle, deux ou trois élargissent le badge.

Un compteur ou point ancré utilise toujours le rôle de couleur d'erreur pour attirer l'attention. Dans les deux thèmes, il utilise `--sf-error` pour le remplissage et `--sf-on-error` pour les chiffres. Les classes de couleur d'insigne n'ont aucun effet sur les insignes ancrés.

Un anneau sépare le badge de son support et reprend la couleur de la surface sous-jacente. Une valeur explicite de `--sf-badge-ring-color` est prioritaire. Sinon, l’anneau prend la couleur de la surface en relief du Framework (liste déroulante, menu contextuel, sous-menu, panneau du menu d’administration, volet, fenêtre contextuelle, boîte de dialogue ou notification). À défaut, il utilise la surface de page `--sf-surface-page`. Ce comportement vaut pour les thèmes clair et sombre.

Les éléments intelligents [Avatar](/fr/smart/content/avatar/), [Icônes](/fr/smart/content/icons/) et [Boutons à icône](/fr/smart/actions/icon-buttons/) rendent les badges ancrés de `badge-count`, `badge-dot`, `badge-cap` et `badge-label`. Dans un [rail menu](/fr/components/navigation/menu/#compteurs-et-traits-verticaux), le compteur de rangées se déplace sur son icône.

## Accessibilité

- Un badge est un texte non interactif. Il n'a pas de rôle et ne reçoit pas de concentration.
- Transmettre la signification dans le texte, avec la couleur comme renfort.
- Masquez les icônes décoratives avec `aria-hidden="true"`. Pour un badge qui ne contient qu’une icône ou une forme abrégée comme « 99+ », placez le texte complet dans `sr-only` et masquez la partie visible aux lecteurs d’écran.
- Précisez ce que représente le compteur, par exemple « 3 nouveaux messages ». Utilisez un texte adjacent ou `sr-only`.
- Un badge ancré fournit son propre label. Les chiffres et points sont cachés aux lecteurs d'écran et la phrase est annexée à la `aria-label` de l'ancre ou son lien ou bouton de fermeture, comme dans.Alex Morgan, 3 non lu.Un point annonce.nouveau..Le nom accessible inclut toujours le compte exact, même lorsque l'insigne montre `99+`.
- Si la valeur change pendant que l'utilisateur est sur la page, utilisez `aria-live` ou `role="status"` sur la région environnante pour l'annoncer.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-badge` |
| Éléments | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Modificateurs | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Tailles | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-badge`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-badge-background-color` | Remplissage de badge. Surpasse la classe de teinte `sf-badge--<hue>`, qui utilise le ton 50 à l'étape de remplissage 24. | `var(--sf-surface-container)` (varie par apparence, schéma, statut et teinte) |
| `--sf-badge-color` | Couleur du texte et des icônes. Surpasse la classe de couleur `sf-badge--<hue>`, qui utilise `--sf-on-surface`. | `var(--sf-on-surface)` (varie par apparence, schéma, statut et teinte) |
| `--sf-badge-border-color` | Couleur de bordure, visible lorsque la bordure a une largeur. Au repos, le bord tonal par défaut utilise la couleur graphique uniquement sur les surfaces qui appellent à un bord, comme une surface inverse. La largeur par défaut de 0 le cache. | `var(--sf-on-neutral-container-graphic)` (varie par apparence, schéma et statut) |
| `--sf-badge-border-width` | La largeur des bords de tous les côtés, en longueur. La bordure s'intègre à l'intérieur des dimensions des badges en réduisant son espacement intérieur, de sorte que les badges de la même taille ont la même hauteur avec ou sans bordure. | `0` (varie par apparence) |
| `--sf-badge-radius` | Rayon des angles. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Le espacement intérieur texte en ligne est par défaut `--sf-space-1/2` à toutes les tailles. `sf-badge--tight` (`sf-badge tight`) utilise `--sf-space-1/3`. Les chiffres et les compteurs de classe utilisent `--sf-space-1/4` pour rester circulaire. Un badge iconique (`sf-badge--icon-only`) utilise son espacement intérieur vertical sur tous les côtés pour rester carré. | `var(--sf-space-1/2)` (varie par taille et par étanchéité) |
| `--sf-badge-padding-block` | Espacement intérieur au-dessus et au-dessous du texte. | `var(--sf-ui-1/3--space-y-tightness-low)` (varie par taille) |
| `--sf-badge-gap` | Écart entre l'icône et le texte. Pour un badge avec un nom et une valeur, c'est l'espace de chaque côté du séparateur, défini sur `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Couleur de l’anneau qui sépare le badge de son support (avatar, icône ou bouton à icône). Reprenez la couleur de la surface sous le support. Les surfaces du Framework (menus, listes, volets, boîtes de dialogue et notifications) fournissent cette valeur. Définissez-la pour une surface personnalisée. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | Séparateur à un pixel entre un nom et une valeur dans un seul badge (env. \. 1.5.3). Utilise la couleur de bordure du badge pour les badges délimités et `--sf-outline` pour les badges remplis. | `var(--sf-outline)` (varie par apparence, schéma et statut) |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-badge`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-badge--anchor-border` | Désactiver. Les modificateurs le définissent, par exemple `.sf-avatar > .sf-badge--anchored` : `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | Désactiver. Les modificateurs le définissent, par exemple `.sf-avatar > .sf-badge--anchored` : `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge--outline` : `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--anchored` : `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge:has(> .sf-badge-divider)` : `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)` : `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge-anchor` : `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge.sf-badge--tonal .sf-badge-text` : `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge--size-1 .sf-badge-text` : `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-badge--size-1 .sf-badge-text` : `var(--sf-badge--line-box)` | `line-height` |

## Voir aussi

- [Pastille d’état](/fr/components/feedback/dot/)
- [Alertes](/fr/components/feedback/alerts/)
- [Composante intelligente pour insignes](/fr/smart/feedback/badges/)
