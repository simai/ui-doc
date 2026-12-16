---
title: "Sommaire"
description: "L’ancienne classe de sommaire reste disponible jusqu’au 1ᵉʳ janvier 2027. Utilisez sf-contents pour le sommaire d’une page."
profile: reference
---

# Sommaire

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework retire progressivement `sf-outline` car son nom se confond avec le rôle de couleur `--sf-outline`. Les classes conservent leur aspect jusqu’au 1ᵉʳ janvier 2027. La première utilisation sur chaque page est consignée dans `SF.deprecations`. Pour le sommaire d’une page, utilisez [Sommaire](/fr/smart/navigation/contents/) (`<sf-contents>`), qui indique la section courante à mesure que le lecteur fait défiler la page.

| Marquage précédent | Remplacement |
|:---|:---|
| `nav.sf-outline` avec les listes `sf-outline__list` | `<sf-contents>` |

La référence suivante couvre les pages qui utilisent encore le balisage original.

## Exemple

:::example {id="components/outline/overview" label="Table des matières"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `nav.sf-outline`, nicher un `ul.sf-outline__list` contenant un `li` pour chaque lien `sf-outline__link`. Un `ul.sf-outline__list` niché à l'intérieur d'un `li` ajoute un niveau découpé.

- Donnez à la racine `<nav>` un nom accessible pour distinguer la table des matières du site de navigation principale.
- Associez la hiérarchie de liste aux titres. Un `h2` est une entrée de haut niveau et un `h3` est niché. Évitez de sauter des niveaux pour l'indentation.
- Lien vers chaque rubrique `id` (par exemple, `href="#install"`).
- Le composant fonctionne sans JavaScript. L'application marque la section actuelle.

## États

### Section actuelle

Un lien portant `aria-current="location"` utilise le fond `--sf-primary-container-active` et la couleur de texte `--sf-on-primary-container`, sans bande au début de la ligne. Réservez cet attribut au lien vers la section actuellement visible. L’attribut `data-sf-outline-active` produit le même aspect, mais il n’est pas annoncé par les lecteurs d’écran.

:::example {id="components/outline/state-current" label="Liens par défaut et courants"}
:::

### Focus

Lorsque les onglets utilisateur vers un lien, `:focus-visible` affiche un contour de focus. L'exemple utilise la classe `focus-visible`, que le composant style de la même manière que `:focus-visible`.

:::example {id="components/outline/state-focus" label="Lien avec le focus"}
:::

## Accessibilité

- Donnez au `nav` un `aria-label` tel que le contenu de la page pour le distinguer des autres régions de navigation.
- Définissez `aria-current="location"` afin que les lecteurs d'écran puissent annoncer la section actuelle.
- Gardez les liens dans le même ordre que les titres sur la page.
- Chaque niveau niché est déchiqueté au début logique de la ligne. Les miroirs d'indentation dans le texte de droite à gauche.

## Classes

| Rôle | Classes |
|:---|:---|
| Éléments | `sf-outline__link`, `sf-outline__list` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-outline`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## Voir aussi

- [Barre de défilement](/fr/components/tools/scrollbar/)
- [Table des matières (`<sf-contents>`)](/fr/smart/navigation/contents/)
