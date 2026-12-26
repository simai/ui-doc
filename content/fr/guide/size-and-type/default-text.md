---
title: "Texte par défaut"
description: "Découvrez comment Core met en forme le texte sans classe, espace les paragraphes et les titres et associe chaque rôle typographique à un corps et à une hauteur de ligne."
---

# Texte par défaut

Core met le texte en forme avant même l’ajout d’une classe. L’élément `body` lit la famille, le corps et la hauteur de ligne dans les variables. Les paragraphes et les listes reçoivent une marge inférieure, et chaque titre, de `h1` à `h6`, possède son rôle. Pour modifier le texte dans tout le projet, redéfinissez ces variables.

## Quand l'utiliser

Utilisez cette page pour comprendre l'apparence d'un texte non classé ou modifier une police, une graisse de titre ou un espacement de paragraphes sur un site. Pour choisir un rôle par but, voir [Typographie](/fr/guide/size-and-type/typography/).

## Variables typographiques

L'élément `body` lit six variables : style de police, taille, hauteur de ligne, graisse, famille et espacement de lettres. Les descendants héritent de ces valeurs à moins qu'ils ne définissent leurs propres valeurs.

| Variable | Par défaut | Contrôles |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | Taille de la police du corps de texte |
| `--sf-text--height` | `var(--sf-text--height-1)` | Hauteur de la ligne corporelle |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | Famille de polices corporelles |
| `--sf-text--weight` | `400` | Poids de la police du corps de texte |
| `--sf-text--style` | `inherit` | Style de police, comme normal ou italique |
| `--sf-text--tracking` | `inherit` | Espacement des lettres |
| `--sf-heading--family` | La même pile de police que le texte du corps | Famille de polices en tête |
| `--sf-heading--weight` | `700` | Poids de la police |
| `--sf-display--family` | La même pile de police que le texte du corps | Affichage de la famille de polices |
| `--sf-display--weight` | `300` | Graisse des grands titres |

Les familles de polices d'en-tête et d'affichage ont des valeurs indépendantes. Définissez les trois variables de famille lors du changement de police du projet.

Les valeurs de `--sf-text--size-1` et `--sf-text--height-1` changent avec la largeur de la fenêtre, de sorte que le texte non classé croît sur des écrans larges sans balisage conditionnel.

## Espacement des éléments de texte

Les variables d’espacement séparent les paragraphes, les listes, les tableaux, les citations et les titres. Le tableau [Espacement](/fr/guide/size-and-type/spacing/) donne la valeur de chaque niveau.

| Éléments | Marge supérieure | Marge inférieure |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

Tant `--sf-text--space-bottom` que `--sf-heading--space-bottom` utilisent `--sf-content--space-text`. La marge supérieure pour les positions, `--sf-heading--space-top`, utilise `--sf-content--space-section`, laissant plus d'espace avant une section en tête qu'entre les paragraphes.

## Rôles typographiques

Un rôle définit la taille de la police et la hauteur de ligne ensemble. Les éléments `h1` – `h6` reçoivent automatiquement leurs rôles. Appliquez d'autres rôles avec les classes.

| Catégorie ou étiquette | Taille des polices | Hauteur de ligne |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

Les classes complètes `.sf-…` règlent aussi la famille et la graisse de police. Les grands titres et les titres utilisent leurs variables respectives. Le texte courant et les libellés utilisent la famille du corps de texte et la graisse `400`. Les classes du texte courant ajoutent aussi l’espacement sous le paragraphe. Les classes courtes `.text-*` et `.label-*` ne règlent que le corps et la hauteur de ligne ; la famille et la graisse sont héritées.

Core fournit également des classes d'affichage courtes : `.display1` par `.display6` et `.d1` par `.d6` sont équivalents à `.sf-display-1` par `.sf-display-6`.

Les variables de rôle prennent leurs valeurs à partir de l'échelle partagée :

| Rôle | Taille des polices | Hauteur de ligne |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([Échelle des titres](/fr/guide/size-and-type/typography/#échelle-des-titres)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

Les rôles n'ont pas de variantes de préfixe d'état ou d'affichage. Les variables d'échelle gèrent déjà les changements de viewport : les titres, le texte d'affichage et le texte de corps poussent sur des écrans larges, tandis que les étiquettes conservent la même taille.

## Exemple

Comparez les rôles de texte et de texte non classés sur le même écran :

:::example {id="guide/fundamentals/default-text" label="Rôles textuels et rôles textuels non classés"}
:::

Pour modifier la police et la graisse du titre tout au long d'un projet, définissez ces variables sur `:root` :

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

Appliquer un rôle de titre à un élément qui n'est pas un titre :

```html
<p class="sf-h-4">Sous-position de la carte</p>
<span class="text-1/4">Mise à jour hier</span>
```
