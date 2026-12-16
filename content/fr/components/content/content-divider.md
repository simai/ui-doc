---
title: "Séparateur"
description: "Séparez le contenu adjacent avec une ligne qui peut inclure une étiquette ou des boutons."
profile: reference
---

# Séparateur

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Un difenêtre sépare le contenu ou les actions adjacentes avec une ligne. Utilisez `<hr>` pour une limite simple entre les sections. Utilisez ce composant pour un difenêtre vertical ou une ligne avec un bouton ou une étiquette, comme.or.

## Exemple

:::example {id="components/content-divider/overview" label="Séparateur horizontal"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal: `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` définit la couleur et la largeur de la ligne. La classe d'orientation (`sf-divider-horizontal` ou `sf-divider-vertical`) définit sa direction.
- Un séparateur horizontal vide est une ligne continue. S'il contient une étiquette ou des boutons, la ligne s'étend de chaque côté.
- Le composant n'a pas de JavaScript propre.

## Variantes

### Orientation

`sf-divider-horizontal` couvre la largeur entre les blocs. Utilisez `sf-divider-vertical` entre les éléments d'une rangée pour dessiner une ligne verticale qui s'étend jusqu'à la hauteur de la rangée. Ajoutez `role="separator"` et `aria-orientation="vertical"` à un séparateur vertical.

:::example {id="components/content-divider/orientation" label="Orientation"}
:::

### Libellé

`sf-divider-content--bold`, `sf-divider-content--small` • [Référence](#classes)

Utilisez `sf-divider-content` pour centrer sur le trait un petit texte discret, sans bordure. Le texte a un corps de 14 px et une hauteur de ligne de 20 px, ou 12/16 sur téléphone et dans les zones compactes. Utilisez `sf-divider-content--bold` pour un nom de rubrique en gras. Les anciens noms `sf-divider-content--small` et `sf-divider-content-border` produisent le même libellé simple, désormais sans bordure. Ils restent disponibles jusqu’au 1ᵉʳ janvier 2027 et leur utilisation est consignée dans `SF.deprecations`.

:::example {id="components/content-divider/content" label="Libellés sur un séparateur"}
:::

### Boutons sur un séparateur

`sf-divider-buttons` • [Référence](#classes)

`sf-divider-buttons` place sur le trait des [boutons](/fr/components/actions/buttons/) ordinaires (`sf-button`) et des [boutons à icône](/fr/components/actions/icon-buttons/) (`sf-icon-button`). Utilisez la taille 1/2 avec `outline`. L’écart est de 8 px, ou de 4 px dans une zone compacte. Les anciens boutons `sf-divider-button` (avec `--left`, `--right` et `--solo`) restent disponibles jusqu’au 1ᵉʳ janvier 2027 et leur utilisation est consignée dans `SF.deprecations`. Pour un nouveau balisage, utilisez `sf-button`. Les éditeurs utilisent ces boutons pour insérer ou réordonner des blocs.

:::example {id="components/content-divider/buttons" label="Boutons sur un séparateur"}
:::

### Bordures du bloc

`sf-divider sf-divider-borders` dessine des lignes le long des bords supérieur et inférieur sur le contenu pour mettre en évidence une bande sans affecter ses dimensions.

:::example {id="components/content-divider/borders" label="Bloc avec un trait au-dessus et au-dessous"}
:::

## États

### Focus

Lorsque les utilisateurs ongletnt sur un bouton sur la ligne, son anneau de mise à l'accent `:focus-visible` apparaît au-dessus du bouton adjacent. L'exemple utilise `focus-visible`, que le CSS gère comme `:focus-visible`.

:::example {id="components/content-divider/state-focus" label="Bouton avec le focus sur un séparateur"}
:::

## Accessibilité

- `<hr>` communique une rupture thématique à travers sa sémantique native. Donnez un élément différent de difenêtre `role="separator"` si la limite est significative. Les lignes décoratives n'ont pas besoin de rôle.
- Si le séparateur porte un libellé évident, comme « ou », vous pouvez masquer ce texte (`aria-hidden="true"`) et nommer le séparateur avec `aria-label`.
- Donnez un bouton de difenêtre uniquement pour icônes `aria-label`. Mettez une paire de boutons dans un groupe nommé.
- Dans les lignes et bordures de mode de contraste élevé, utilisez la couleur du texte du système et l'anneau de mise en valeur utilise la couleur de mise en évidence.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-divider` |
| Éléments | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-divider`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | "varié"
      --sf-divider-borders--border-color, var(--sf-outline-variant) )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-divider-buttons` : `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## Voir aussi

- [Accordéon](/fr/components/content/accordion/)
