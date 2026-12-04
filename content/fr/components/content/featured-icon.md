---
title: "Icône mise en avant"
description: "Mettez en avant le sujet d’une carte, un état ou un état vide à l’aide d’une icône sur un fond coloré."
profile: reference
---

# Icône mise en avant

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Une icône présente place un [icône](/fr/components/content/icons/) sur un fond coloré pour introduire une carte, une section, un état ou un état vide. Utilisez-en une au début d'un bloc de contenu. Une icône à l'intérieur d'une ligne de texte ou de bouton n'a pas besoin d'arrière-plan séparé.

## Exemple

:::example {id="components/featured-icon/overview" label="Icône mise en avant"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<span class="sf-featured-icon">` contenant l'icône `<i class="sf-icon">`.

- Sans modificateurs, le fond est un cercle `--sf-surface-container` gris avec une icône `--sf-on-surface-variant` muette à la taille `1`. Les couleurs primaires et autres sont facultatives. Chaque modificateur contrôle un aspect de l'apparence.
- L'écart entre l'icône et le texte adjacent est de 12 px (`gap-1/2`), ou 8 px sur les téléphones et dans les régions compactes.
- L'élément d'arrière-plan définit la taille et la couleur de l'icône. Omettre les classes de taille sur `sf-icon`.

## Variantes

### Apparence

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [Référence](#classes)

Pour la plupart des cartes, choisissez `sf-featured-icon--soft`, la teinte douce par défaut. Réservez `sf-featured-icon--solid`, un fond plein dans la couleur du rôle, à un seul accent principal. Les anciens noms `--medium`, `--light`, `--mid`, `--modern` et `--elevated` utilisent la teinte douce ; `--dark` utilise le fond plein. Ils restent disponibles jusqu’au 1ᵉʳ janvier 2027 et leur utilisation est consignée dans `SF.deprecations`. L’icône n’a pas d’ombre.

:::example {id="components/featured-icon/tones" label="Teinte douce et fond plein"}
:::

### Couleur

Sélectionnez la couleur du rôle : `primary` pour le thème du produit, `neutral` pour une section neutre, ou `info`, `success`, `warning` et `error` pour les statuts.

:::example {id="components/featured-icon/colors" label="Couleurs des icônes mises en avant"}
:::

### Forme

`sf-featured-icon--circle`, `sf-featured-icon--square` • [Référence](#classes)

`sf-featured-icon--circle` est la forme circulaire par défaut. `sf-featured-icon--square` arronde les coins avec un rayon approprié à la taille et fonctionne bien sur les cartes rectangulaires.

:::example {id="components/featured-icon/shapes" label="Fonds ronds et carrés"}
:::

### Taille

Tailles `1/3`, `1/2`, `1`, `2` et `3` ajustent le espacement intérieur, la taille des icônes et le rayon carré du coin ensemble. Choisissez la taille de la rubrique adjacente.

:::example {id="components/featured-icon/sizes" label="Tailles des icônes mises en avant"}
:::

## Accessibilité

- Si le texte adjacent transmet la signification, masquer l'élément d'arrière-plan entier avec `aria-hidden="true"`.
- Donnez une icône autonome significative `role="img"` et un nom court via `aria-label`. Gardez son `sf-icon` intérieur caché.
- Couvrez les couleurs du statut avec une étiquette ou un texte adjacent.
- En mode haut contraste, le fond utilise la couleur de fond du système avec une bordure dans la couleur du texte.

:::example {id="components/featured-icon/accessibility" label="Icônes décoratives et porteuses de sens"}
:::

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-featured-icon` |
| Modificateurs | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| Tailles | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-featured-icon`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## Voir aussi

- [Icônes](/fr/components/content/icons/)
