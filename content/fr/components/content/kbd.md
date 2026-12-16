---
title: "Touches de clavier"
description: "Représentez une touche ou un raccourci clavier dans des instructions ou une infobulle."
profile: reference
---

# Touches de clavier

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Afficher la touche ou la combinaison à appuyer en utilisant des étiquettes qui ressemblent à des touches, par exemple.Appuyez sur `Ctrl` + `S`.. Utilisez-les dans les instructions, les infobulles et les raccourcis clavier.

## Exemple

:::example {id="components/kbd/overview" label="Touche dans un paragraphe"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : un élément sémantique `<kbd>` contenant le nom de la clé. Les styles de composants `<kbd>` sans classe. Appliquez `sf-kbd` pour la même apparence sur un autre élément.

- Mettre chaque clé dans une combinaison dans sa propre `<kbd>`.
- Pour un raccourci qui dépend de la plateforme, utilisez une seule entrée dans `data-sf-shortcut` (`mod+k`). Le composant affiche ⌘ sur Mac et Ctrl ailleurs. Écrivez le nom de chaque touche tel qu’il figure sur le clavier, par exemple `Esc` et `Enter`.
- Le Loader détecte `<kbd>` sur la page et charge automatiquement les styles et le script.

## Variantes

### Combinaison de touches

`sf-kbd--group` • [Référence](#classes)

Trois syntaxes permettent d’écrire une combinaison de touches. La plus simple sépare les éléments `<kbd>` par un signe « + ». Pour la représentation HTML native d’une saisie combinée, imbriquez les touches dans `<kbd>` : l’élément extérieur perd sa bordure et aligne les touches sur une ligne avec un léger écart. Utilisez `sf-kbd--group` pour obtenir le même résultat sur un élément sans `<kbd>` imbriqués.

:::example {id="components/kbd/group" label="Écrire une combinaison de touches"}
:::

### Raccourcis clavier dans le texte

`data-sf-shortcut`

Dans une aide telle que « Appuyez sur … pour rechercher », utilisez la même syntaxe que pour `shortcut` sur les boutons et les champs. Indiquez le raccourci dans `data-sf-shortcut` sur un `<kbd>` vide. Le composant affiche les touches : `mod` devient ⌘ sur Mac et Ctrl ailleurs. Dans un texte, les touches restent séparées, sans signe « + ». Une version visuellement masquée indique les noms dans la langue de la page, par exemple « Commande K » ou « Entrée ». Les libellés visibles sont masqués aux lecteurs d’écran ; `aria-label` est donc facultatif. Le script ne se charge que sur les pages qui contiennent un `<kbd>` de cette forme. L’élément `<kbd>` reste masqué tant qu’il est vide.

:::example {id="components/kbd/shortcut" label="Raccourcis dans le texte"}
:::

### Touche carrée

`sf-kbd--square` • [Référence](#classes)

Une clé à caractère unique, qu'il s'agisse d'une lettre, d'un chiffre ou d'un symbole comme `⌘`, est aussi large qu'elle est grande. Les clés avec des mots (`Esc`, `Enter`) correspondent au mot. Donnez une touche à symbole uniquement un nom de texte avec `aria-label`.

:::example {id="components/kbd/square" label="Touches portant un caractère ou un mot"}
:::

### Taille contextuelle

Les clés prennent leur taille de leur environnement. Dans le texte, utilisez une étape en dessous de la taille du texte. Dans un bouton ou un champ, utilisez une étape en dessous de la taille du contrôle. Il n'y a pas de classe de taille distincte.

| Contexte | Tassure / lettres |
|:---|:---|
| 16/24 texte | 20 / 14 |
| 14/20 texte | 16 / 12 |
| Taille 1/3 et 1/2 boutons et champs | 16 / 12 |
| Taille 1 boutons et champs | 20 / 14 |
| Taille 2 boutons et champs | 24 / 16 |
| Taille 3 boutons et champs | 28 / 20 |

La même règle s'applique sur les téléphones et à densité compacte en utilisant leurs échelles respectives. Une clé en ligne se trouve au milieu de la ligne de texte sans la rendre plus grande.

:::example {id="components/kbd/sizes" label="Touches dans trois tailles de texte"}
:::

### Dans les boutons et menus

`sf-kbd-join` • [Référence](#classes)

L'apparence dépend du contexte.

| Contexte | Apparence | Apparence |
|:---|:---|:---|
| Texte de la page | `key` | Tapis à bord mince et bord inférieur défini |
| Bouton ou champ | `cap` | Tapis à touches souples et sans bordure teints avec la couleur du texte du bouton, lisibles même sur un bouton rempli |
| Menu, sélection de liste ou de infobulles | `plain` | Symboles déballés dans une couleur muette à la taille du texte de la ligne |

Surpasser l'apparence contextuelle avec `appearance="key"`, `"cap"`, ou `"plain"` sur la clé ou le groupe. L'apparence explicite a priorité.

Dans un bouton, placez le raccourci après le libellé, dans la partie `sf-button-shortcut` avec `aria-hidden="true"`. `aria-keyshortcuts` communique le raccourci aux technologies d’assistance. Les boutons représentent les touches dans des cases ; les menus, listes de choix et infobulles utilisent des symboles sans cadre. Le signe « + » appartient à `sf-kbd-join` : il est visible dans les menus et masqué entre les touches d’un bouton.

:::example {id="components/kbd/places" label="Raccourci dans un bouton et dans un menu"}
:::

## Accessibilité

- `<kbd>` identifie l'entrée du clavier à la technologie d'assistance. L'application de `sf-kbd` à un élément différent ne fournit que l'apparence.
- Les lecteurs d'écran peuvent annoncer un symbole comme `⌘` ou `⇧` de façon inexacte. Inclure le nom de la clé dans les mots dans les instructions, par exemple en définissant `aria-label="Command"` sur l'élément clé.
- Vérifiez qu'un raccourci documenté fonctionne sur la plateforme la couverture des instructions.
- En mode de contraste élevé, la bordure de la clé utilise la couleur du texte du système.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-kbd` |
| Éléments | `sf-kbd-join`, `sf-kbd-spoken` |
| Modificateurs | `sf-kbd--group`, `sf-kbd--square` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`kbd`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-kbd-size` | Hauteur et largeur minimale de la clé, prise à partir de la hauteur de ligne une étape au-dessous de son contexte. Le contexte est le bouton ou la taille du champ, une classe de texte, ou le texte du corps par défaut. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | Espacement intérieur horizontal autour de la lettre dans une puce ou un tas de touches. | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | Gap entre les clés dans une combinaison rendue comme des puces ou des taches. | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | Taille des lettres clés, une étape en dessous de son contexte. Le contexte est la taille du bouton ou du champ, une classe de texte ou le texte corporel par défaut. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | Police pour les jetons et les taches. | `var(--sf-text--family)` |
| `--sf-kbd-radius` | Rayon de coin pour les puces et les taches. | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | Remplir un bouton ou un champ, mélanger avec la couleur du texte environnant. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | Le caractère de la clé dans un bouton ou un champ utilise la couleur du texte entourant pour au moins 4.5:1 contraste avec le tas de touches dans chaque variante `sf-button`. | `currentColor` |
| `--sf-kbd-border-color` | Bord de touche et bord inférieur dans le texte. | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | Couleur des symboles déballés dans un menu ou sélectionne la liste. | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-kbd`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-kbd--inline-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)` : `var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))` : `var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))` : `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:where(button, [role=button], [role=combobox], [role=searchbox])` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:where(button, [role=button], [role=combobox], [role=searchbox])` : `var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## Voir aussi

- [Conseils d'outils](/fr/components/overlays-media/tooltip/)
