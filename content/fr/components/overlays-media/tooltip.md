---
title: "Infobulle"
description: "Affichez une courte explication lorsqu’un élément est survolé ou reçoit le focus au clavier."
profile: reference
---

# Infobulle

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Un tooltip donne une brève explication lorsqu'un utilisateur plane sur un élément ou le concentre avec le clavier. Gardez les informations nécessaires pour compléter l'action visible sur la page. Sur les écrans tactiles, les utilisateurs doivent appuyer et tenir pour voir un tooltip.

## Exemple

Passez sur le bouton ou appuyez sur Tab pour le mettre au point. Le bout d'outil reste ouvert pendant que le pointeur est sur lui. Appuyez sur Escape pour le fermer sans le mettre au point.

:::example {id="components/tooltip/overview" label="Infobulle sur un bouton"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. L'enveloppe `sf-tooltip-anchor` contient le déclencheur et la surface `sf-tooltip`. À l'intérieur de la surface, `sf-tooltip-content` contient `sf-tooltip-wrap`, qui contient `sf-tooltip-text` et `sf-tooltip-supporting-text`, suivi par le `sf-tooltip-tail`.

- Utilisez comme déclencheur un élément natif qui peut recevoir le focus, tel qu’un bouton, un lien ou un champ. Sur un composant Smart comme `<sf-button-icon>`, la description s’applique à l’élément personnalisé lui-même et non au bouton qu’il contient. Pour déclencher l’infobulle, utilisez `sf-icon-button` à base de classes. Réglez son attribut `data-tooltip` sur `id` de la surface, ou laissez `data-tooltip` vide pour utiliser la surface qui partage son conteneur.
- Définissez l'apparence, la taille et la position de flèche sur la surface. L'attribut `hidden` le cache jusqu'à ce qu'il s'ouvre.
- Utilisez `sf-tooltip-text` pour le texte principal et `sf-tooltip-supporting-text` pour l'explication. Placez un raccourci clavier après l'étiquette à l'intérieur de `sf-tooltip-text`, en utilisant `<kbd class="sf-kbd--group sf-tooltip-shortcut">` avec une clé `<kbd>`. Les lecteurs d'écran ignorent `sf-tooltip-tail`.
- Le bouton à icône intelligent [`<sf-button-icon>`](/fr/smart/actions/icon-buttons/) affiche son propre nom. Vous n'avez pas besoin d'ajouter un infobulles qui le répète.
- Une surface sans enroulement ou déclencheur reste visible et n'a pas de positionnement automatique. Les composants qui gèrent la visibilité eux-mêmes, comme le [Correcteur de plage](/fr/components/forms/range-slider/), l'utilisent de cette façon.

## Variantes

### Apparence

`sf-tooltip--dark`, `sf-tooltip--light` • [Référence des classes](#classes)

`sf-tooltip--dark` fournit une surface sombre très contrastée sur n'importe quel fond. `sf-tooltip--light` fournit une surface lumineuse élevée sans bordure. Les deux utilisent une ombre popup partagée par la surface et la queue. Un `.sf-tooltip` simple utilise l'apparence sombre.

:::example {id="components/tooltip/appearances" label="Styles d’infobulles"}
:::

Les infobulles ont une taille unique : 12 px texte avec 16 px ligne hauteur et 4 × 8 px espacement intérieur. Ils restent compacts indépendamment de la taille du bouton, du champ ou de l'icône. Les classes `sf-tooltip--size-*` anciennes n'ont pas d'effet visuel et peuvent rester dans le balisage.

### Position de la flèche

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [Référence des classes](#classes)

Par défaut, l’infobulle s’affiche sans flèche. Ajoutez une classe de flèche lorsque celle-ci est utile. Sans flèche, l’infobulle se place à 4 px sous le déclencheur et passe au-dessus près du bord inférieur de la fenêtre. Avec une flèche, sa pointe reste à 4 px du déclencheur. La classe de flèche détermine également la position de l’infobulle : une flèche en bas (`sf-tooltip--arrow-bottom-*`) la place au-dessus du déclencheur, une flèche en haut (`sf-tooltip--arrow-top-*`) la place en dessous. Utilisez `sf-tooltip--arrow-inline-end` pour placer l’infobulle avant le déclencheur et `sf-tooltip--arrow-inline-start` pour la placer après. Les suffixes `center`, `inline-start` et `inline-end` l’alignent respectivement au centre, au début ou à la fin du déclencheur, selon le sens de l’écriture. Pour supprimer la flèche, utilisez `sf-tooltip--arrow-none`. Si l’espace manque, l’infobulle passe de l’autre côté et inverse sa flèche. Les positions physiques `left`, `right`, `top-left`, `top-right`, `bottom-left` et `bottom-right` restent les mêmes dans les deux sens d’écriture.

:::example {id="components/tooltip/arrows" label="Positions de la flèche"}
:::

### Texte long

Une infobulle courte s’adapte à son texte. Pour les textes longs, `--sf-tooltip--max-inline-size` limite sa largeur. L’infobulle comporte au maximum deux lignes : le texte principal ou secondaire seul est tronqué après la deuxième ligne ; si les deux sont présents, chacun occupe une ligne. Si l’infobulle est trop longue, un avertissement est consigné une fois par page. Placez les explications détaillées dans une aide marquée d’un point d’interrogation ([`sf-help-mark`](/fr/smart/feedback/help-mark/)) à côté de l’élément.

:::example {id="components/tooltip/wrapping" label="Infobulle avec texte long"}
:::

## Accessibilité

- Le script attribue `role="tooltip"` à la surface et ajoute son `id` à `aria-describedby` sur le déclencheur, sans écraser les descriptions existantes. L’infobulle complète le nom du déclencheur. Donnez un nom au bouton à icône avec `aria-label`. Si l’infobulle se limite à répéter ce nom, le script l’omet de `aria-describedby` afin que les lecteurs d’écran ne l’annoncent qu’une fois.
- L’infobulle s’ouvre après une demi-seconde de survol, ou immédiatement lorsque le déclencheur reçoit le focus au clavier. Une fois la première infobulle ouverte, les infobulles voisines s’ouvrent sans délai. Elle reste ouverte tant que le pointeur la survole. Échap la ferme et laisse le focus sur le déclencheur.
- Sur un écran tactile, appuyez pendant une demi-seconde. L’infobulle reste visible pendant 1,5 seconde après que l’utilisateur a levé le doigt. Un appui long n’active pas le bouton. Un appui bref l’active normalement.
- Gardez les liens, les boutons et les champs hors des infobulles. Utilisez une boîte de dialogue ou un popover pour le contenu interactif.
- Omettre `aria-expanded` et `aria-haspopup` depuis le déclencheur. Un tooltip est une description plutôt qu'une popup contrôlée par l'utilisateur.

## JavaScript

Le script du composant trouve les déclencheurs `[data-tooltip]` à la charge de page et dans le balisage ajoutés plus tard. Les nouvelles conseils fonctionnent sans appel d'initialisation. Le module de positionnement partagé Framework Ïs maintient chaque conseils de l'outil ancré à son déclencheur pendant le défilement et le redimensionnement. Le composant n'émet aucun événement.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-tooltip` |
| Éléments | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| Modificateurs | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-tooltip`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-tooltip-background-color` | Remplir la couleur pour la surface et la queue. | `var(--sf-surface-inverse)` ; varie selon l'apparence |
| `--sf-tooltip-color` | Couleur du texte principal et support. | `var(--sf-on-surface-inverse)` ; varie selon l'apparence |
| `--sf-tooltip-border-color` | Couleur des bordures pour les deux apparences. L'apparence sombre dessine une bordure uniquement lorsqu'une largeur est définie. | `var(--sf-outline-variant)` ; varie selon l'apparence |
| `--sf-tooltip-border-width` | La largeur de bord de tous les côtés. L'aspect lumineux a une ligne mince. L'aspect sombre n'a pas de bord jusqu'à ce qu'une largeur soit fixée. | `0` ; varie selon l'apparence |
| `--sf-tooltip-radius` | Rayon des angles. | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | Espacement intérieur avant et après le texte sur l'axe en ligne. | `var(--sf-a8)` ; varie selon la taille |
| `--sf-tooltip-padding-block` | Espacement intérieur au-dessus et au-dessous du texte. | `var(--sf-a4)` ; varie selon la taille |
| `--sf-tooltip-gap` | Lacunes entre le texte principal et le texte d'appui. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-tooltip`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip--dark .sf-tooltip-content` définit `var(--sf-tooltip-background-color, var(--sf-surface-inverse))`. | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-content` définit `var(--sf-tooltip-radius, var(--sf-radius--ui))`. | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-content` définit `var(--sf-tooltip-radius, var(--sf-radius--ui))`. | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-content` définit `var(--sf-tooltip-radius, var(--sf-radius--ui))`. | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-content` définit `var(--sf-tooltip-radius, var(--sf-radius--ui))`. | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text` définit `var(--sf-tooltip-color, var(--sf-on-surface-inverse))`. | `color` |
| `--sf-tooltip-supporting-text--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-supporting-text` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-supporting-text` définit `var(--sf-text-size-1/3)`. | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-supporting-text` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-supporting-text` définit `var(--sf-text-height-1/3)`. | `line-height` |
| `--sf-tooltip-tail--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail` définit `var(--sf-tooltip-background-color, var(--sf-surface-inverse))`. | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip--dark .sf-tooltip-text` définit `var(--sf-tooltip-color, var(--sf-on-surface-inverse))`. | `color` |
| `--sf-tooltip-text--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-text` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-tooltip-text--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-text` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-tooltip-wrap--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-wrap` définit `transparent`. | `background-color` |
| `--sf-tooltip-wrap--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-tooltip .sf-tooltip-wrap` définit `var(--sf-tooltip-gap, var(--sf-space-1/4))`. | `gap` |

## Voir aussi

- [Componente intelligent Tooltip](/fr/smart/feedback/tooltip/)
