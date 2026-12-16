---
title: "Bouton de fermeture"
description: "Ajoutez un bouton à icône pour fermer une boîte de dialogue, un panneau ou une alerte."
profile: reference
---

# Bouton de fermeture

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Utilisez un bouton de fermeture pour rejeter une boîte de dialogue, un panneau ou une alerte, ou pour supprimer une balise. Cette page décrit les classes pour le balisage personnalisé. Pour la plupart des utilisations, le [Complément intelligent bouton Fermer](/fr/smart/actions/close/) construit le même balisage et fournit le nom accessible.Fermer.

## Exemple

:::example {id="components/close/overview" label="Bouton de fermeture"}
:::

## Balisage

L'exemple niche ces éléments dans l'ordre : `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`.

- Utilisez un `<button type="button">` natif avec `sf-icon-button sf-icon-button--size-* sf-icon-button--close` pour le bouton à icône. Boîte et taille. Ajoutez `sf-button-close` et ses classes d'apparence et de couleur, comme `sf-button-close--ghost sf-button-close--on-surface`.
- L'enveloppe `sf-close` fournit un espacement intérieur et prend `aria-hidden="true"`. L'élément `sf-close-icon` à l'intérieur de celui-ci dessine le ×.
- Correspondre la taille du glyphe `sf-close--size-*` à la taille du bouton `sf-icon-button--size-*`.
- Le composant propriétaire, tel qu'une boîte de dialogue ou une alerte, ou votre propre script gère le licenciement et restaure le focus. Le composant `sf-close` n'a pas de JavaScript propre.

## Variantes

### Taille

Fermer les boutons utilisent les tailles des boutons à icône `1/3`, `1/2`, `1`, `2` et `3`. Correspondre aux commandes voisines. Dans un en-tête de boîte de dialogue, utilisez la même taille que les autres boutons de dialogue. Dans un tag, utilisez une taille plus petite.

:::example {id="components/close/sizes" label="Tailles des boutons"}
:::

### Apparence

Trois styles sont disponibles. Le style par défaut, `sf-button-close--ghost`, affiche une croix × dans la couleur du texte environnant. Au survol, un fond translucide reprend la forme des boutons à icône voisins. Ajoutez `sf-button-close--radius-rounded` pour un fond circulaire. Avec `sf-button-close--plain`, seule la croix s’assombrit au survol, et un contour signale le focus. Ce style convient pour retirer une étiquette ou une ligne. Pour effacer le contenu d’un champ, utilisez [bouton à icône simple](/fr/components/actions/icon-buttons/#sans-décoration). Sur une photo ou une vidéo, `sf-button-close--media` affiche une croix blanche sur un disque sombre translucide dans les deux thèmes. Définissez la couleur de la croix avec `sf-button-close--on-surface` ou `sf-button-close--on-surface-variant`. Sur une surface colorée, ajoutez `sf-button-close--backdrop-color` pour que la croix et le fond au survol reprennent la couleur du texte. Si le bouton est désactivé, la croix conserve cette couleur à demi-opacité.

Utilisez la variable publique `--sf-close-color` pour surpasser la couleur du glyphe. Un glyphe autonome par défaut à `--sf-on-surface-variant`. À l'intérieur d'un bouton, son style détermine la couleur (`--on-surface`, `--on-surface-variant`, ou la couleur du texte de surface) à moins que la variable ne soit définie.

:::example {id="components/close/appearance" label="Styles du bouton de fermeture"}
:::

### Taille du glyphe

Le glyphe prend en charge les tailles de `1/4` à `7`. Les grandes glyphes conviennent à des dispositions spéciales, comme un grand fenêtre. Le bouton détermine toujours la zone de frappe.

:::example {id="components/close/glyph-sizes" label="Tailles de la croix de fermeture"}
:::

## États

Le bouton répond au saut et appuyez automatiquement.

### Désactivé

L'attribut natif `disabled` dims le bouton et le glyphe et empêche le focus et l'activation du clavier.

:::example {id="components/close/state-disabled" label="Désactivé"}
:::

### Focus

L'onglet sur le bouton montre un contour `:focus-visible`. L'exemple utilise la classe `focus-visible`, qui CSS gère de la même manière que `:focus-visible`.

:::example {id="components/close/state-focus" label="Boutons de fermeture avec le focus"}
:::

## Accessibilité

- Nommez la cible avec `aria-label`, par exemple « Fermer la boîte de dialogue » ou « Fermer l’alerte », pour distinguer les différents boutons de fermeture d’une même page.
- Masquer le glyphe de la technologie d'assistance avec `aria-hidden="true"`. Le bouton possède le focus, l'état et l'action.
- Après le renvoi, replacez-vous dans l'élément qui a ouvert la boîte de dialogue ou le panneau.
- En mode haute contraste, le glyphe utilise la couleur du texte du système ou `GrayText` lorsqu'il est désactivé.

## Classes

**`sf-close`**

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-close` |
| Éléments | `sf-close-icon` |
| Tailles | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-button-close` |
| Modificateurs | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-close`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-close-color` | Remplir la couleur du masque glyph. Le mode couleurs forcées fournit sa propre couleur. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | Remplissez le glyphe. Par défaut, le bouton contenant fournit son propre arrière-plan. | `transparent` |
| `--sf-close-glyph-size` | Largeur et hauteur du glyphe. | `var(--sf-text-size-1/3)`, varie selon la taille |
| `--sf-close-padding-inline` | Espacement intérieur au début et à la fin du glyphe. | `var(--sf-a4)`, varie selon la taille |
| `--sf-close-padding-block` | Espacement intérieur au-dessus et au-dessous du glyphe. | `var(--sf-a4)`, varie selon la taille |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-close`, `.sf-button-close`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-close--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close--size-1` définit `var(--sf-a4)`. | `padding-bottom` |
| `--sf-close--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close--size-1` définit `var(--sf-a4)`. | `padding-inline-end` |
| `--sf-close--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close--size-1` définit `var(--sf-a4)`. | `padding-inline-start` |
| `--sf-close--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close--size-1` définit `var(--sf-a4)`. | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close.sf-close--size-1 .sf-close-icon` définit `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")`. | — |
| `--sf-close-icon---webkit-mask-repeat` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close .sf-close-icon` définit `no-repeat`. | — |
| `--sf-close-icon---webkit-mask-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close .sf-close-icon` définit `contain`. | — |
| `--sf-close-icon--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close .sf-close-icon` définit `var(--sf-close-color, var(--sf-on-surface-variant))`. | `background-color` |
| `--sf-close-icon--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close.sf-close--size-1 .sf-close-icon` définit `var(--sf-text-size-1)`. | `font-size` |
| `--sf-close-icon--height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close.sf-close--size-1 .sf-close-icon` définit `var(--sf-text-size-1)`. | `height` |
| `--sf-close-icon--mask-image` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close.sf-close--size-1 .sf-close-icon` définit `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")`. | `mask-image` |
| `--sf-close-icon--mask-repeat` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close .sf-close-icon` définit `no-repeat`. | `mask-repeat` |
| `--sf-close-icon--mask-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close .sf-close-icon` définit `contain`. | `mask-size` |
| `--sf-close-icon--width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-close.sf-close--size-1 .sf-close-icon` définit `var(--sf-text-size-1)`. | `width` |
| `--sf-button-close--base` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-button-close.sf-button-close--plain` définit `var(--sf-on-surface)`. | `--sf-button-close--ink` |
| `--sf-button-close--ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-icon-button.sf-button-close` définit `var(--sf-on-surface)`. | `--sf-close-icon--background-color` |

## Voir aussi

- [Boutons à icône](/fr/components/actions/icon-buttons/)
- [Complément intelligent bouton Fermer](/fr/smart/actions/close/)
