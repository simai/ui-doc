---
title: "Pagination"
description: "Divisez une longue liste en pages et naviguez vers une page adjacente ou spécifique."
profile: reference
---

# Pagination

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

La pagination divise une longue liste de résultats en pages, identifie la page courante et fournit des liens vers des pages adjacentes ou spécifiques. Placez-la immédiatement après la liste qu'elle contrôle.

Les classes fournissent des numéros de page et un champ de numéro de page. Le [composant Smart de la pagination](/fr/smart/navigation/pagination/) fournit des mises en page complètes grâce à son attribut `appearance` :

| Apparence | Exemple | Cas d'utilisation |
|:---|:---|:---|
| `field` | `⇤ ‹ [3] of 12 › ⇥` | Tableau dense |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | Site, catalogue ou résultats de recherche |
| `arrows` | `‹ Back · Page 3 · Next ›` | Le dénombrement des pages est inconnu ou approximatif |
| `cursor` | `Start · Next ›` | Liste sans numéros de page ou page finale |
| `more` | `Show 20 more` | Flux ou sélection dans une boîte de dialogue |

Le composant Smart comprend également un indicateur de portée (°41–60 de 240 %) et un sélecteur de taille de page (°20 par page.

## Exemple

:::example {id="components/pagination/overview" label="Pagination sous une liste avec indication de la plage affichée"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : `<nav class="sf-pagination">` contient un `sf-pagination-list` d'éléments `sf-pagination-item`.

- Donnez à la racine `<nav>` un `aria-label`. Réservez la région de navigation pour les contrôles de page. La plage ( 142– 60 de 96) et le sélecteur de taille de page ( 120 par page     ) appartiennent à la liste. Placez-les à côté de la `<nav>`.
- Appliquez `list-none m-0 p-0` sur `<ol class="sf-pagination-list">`. Chaque article contient un numéro de page ou une flèche. Les articles sont séparés de 8 px, ou 4 px à une densité compacte.
- Un numéro de page utilise `sf-page-number` avec `flex items-cross-center content-main-center`. Il correspond à un contrôle taille 1, carré pour un nombre court et plus large pour plus de chiffres.
- Les flèches précédentes et suivantes utilisent `sf-icon-button` avec `sf-icon-button--ghost`, `sf-icon-button--on-surface` et `sf-pagination-direction` pour refléter la flèche dans les mises en page de droite à gauche.
- Le composant n'a pas de script. L'application ou le composant Smart fournit des numéros, URLs et navigation.
- Le composant Smart assemble les autres parties de la table de classe, y compris le sélecteur de taille de page (`sf-pagination-count`), l'indicateur de rangée sélectionnée et la gamme.

Dans une colonne étroite, comme une barre latérale ou une disposition de téléphone, les contrôles de page rétrécissent à la largeur de leurs chiffres et la ligne reste sur une ligne.

Un séparateur sous la pagination marque la fin d’une liste posée directement sur la page. Dans une carte, une surface teintée, un bloc `bg-surface-*`, un panneau ancré ou une fenêtre contextuelle, le bord ou le fond marque déjà cette limite. Le séparateur devient alors transparent pour éviter un double trait. Il conserve un pixel de hauteur pour maintenir la hauteur de ligne. La variable publique `--sf-pagination-divider-color` règle ce séparateur ainsi que celui de la ligne « Afficher plus ». Pour une bordure de page personnalisée hors de ces surfaces, définissez-la sur `transparent` :

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## Variantes

### Taille

`sf-pagination--size-1/2` • [référence](#classes)

Sans modification, les chiffres et les flèches sont des contrôles de taille 1 (40 px). Utilisez `sf-pagination--size-1/2` sous une table dense pour réduire la rangée à la taille 1/2 (32 px, avec une icône de 20 px). Réglez les flèches à `sf-icon-button--size-1`. Le modificationur de rang réduit également leur taille.

:::example {id="components/pagination/sizes" label="Tailles 1 et 1/2"}
:::

### Liens de page

Lorsque chaque page a sa propre URL, utilisez `<a href>` pour les numéros et les flèches. L’utilisateur peut ouvrir un nouvel onglet, copier l’URL et naviguer sans JavaScript. Donnez aux flèches le style de boutons à icône et ajoutez `rel="prev"` et `rel="next"`. Sur la première ou la dernière page, omettez l’URL de la flèche indisponible et définissez `aria-disabled="true"`. Utilisez des boutons si le script change les résultats sans modifier l’URL. Dans l’exemple, seul l’indicateur de page courante est mis à jour pour que le lecteur reste dans la documentation.

:::example {id="components/pagination/links" label="Numéros de page liés"}
:::

### Longues séries de pages

`sf-page-number--ellipsis` • [référence](#classes)

Pour une longue portée, montrez les premières et dernières pages, la page actuelle et ses voisins. Représentez des lacunes avec `sf-page-number--ellipsis`. L'ellipsie est du texte simple, ne reçoit pas de focus et a `aria-hidden="true"` sur son élément.

:::example {id="components/pagination/long-range" label="Numéros de page avec ellipses"}
:::

### Champ de numéro de page

Pour les longues listes, par exemple un tableau, placez un champ de numéro de page entre les flèches. Il affiche la page courante et permet d’accéder directement à une autre page par son numéro. Placez `sf-input` avec `sf-pagination-page-input` dans `sf-pagination-page-field`. Si le nombre total est connu, ajoutez un texte discret `sf-pagination-of`, par exemple « sur 12 ». Les flèches de première page, page précédente, page suivante et dernière page sont des boutons à icône avec `sf-pagination-direction`. Votre code traite le numéro saisi. [Composant intelligent `<sf-pagination>`](/fr/smart/navigation/pagination/) construit cette disposition, calcule le nombre de pages à partir de `total` et `page-size`, déclenche la navigation sur `Enter` et émet `sf-page-change`.

:::example {id="components/pagination/page-field" label="Champ de numéro de page"}
:::

## États

Au repos, les numéros de page ressemblent à des boutons transparents. Le composant leur applique un fond de bouton au survol et à la pression.

### Page en cours

La classe `selected` ou `aria-current="page"` met en valeur la page actuelle avec un remplissage `--sf-primary-container` souple et sans bordure. Inclure `aria-current="page"` pour l'accessibilité.

:::example {id="components/pagination/state-current" label="Pages régulières et actuelles"}
:::

### Désactivé

Le `disabled` de classe dims un nombre. Définissez également l'attribut `disabled` sur le bouton pour le garder hors de l'ordre de mise en valeur. Désactivez les boutons de flèche non disponibles sur la première ou la dernière page avec `disabled`, comme dans l'exemple principal.

:::example {id="components/pagination/state-disabled" label="Numéro de page désactivé"}
:::

### Focus

Un numéro focalisé reçoit un anneau `:focus-visible`. L'exemple utilise la classe `focus-visible`, que les styles de composants comme la pseudo-classe.

:::example {id="components/pagination/state-focus" label="Numéro de page avec le focus"}
:::

## Utilisation

### Noms historiques

La classe `sf-page-number--circle` ancienne rend un carré jusqu'en 2027-01-01 et est enregistrée dans `SF.deprecations`. Le carré est la seule forme, donc `sf-page-number--square` est optionnel. Remplacer n'importe quel..... compteur (`sf-pagination-total`) à l'intérieur de `<nav>` avec une gamme à côté de la ligne.

## Accessibilité

- Utilisez une racine `<nav>` avec une `aria-label`, comme.Résultat pages et mettez les numéros de page dans une liste.
- Marquez la page actuelle avec `selected` et `aria-current="page"`.
- Donnez aux numéros un `aria-label` tel que « Page 4 » et aux flèches les noms « Page précédente » et « Page suivante ». Masquez les icônes avec `aria-hidden="true"`.
- Gardez l'ellipsie hors de l'ordre Tab et caché aux lecteurs d'écran.
- Entrez active les numéros et les flèches. L'espace active également les boutons. Le composant fournit l'anneau de focus.

## Classes

**`sf-pagination`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-pagination` |
| Éléments | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| Modificateurs | `sf-pagination--footer`, `sf-pagination--more` |
| Tailles | `sf-pagination--size-1/2` |

**`sf-page-number`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-page-number` |
| Modificateurs | `sf-page-number--ellipsis`, `sf-page-number--square` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

Le composant lit ces variables internes et les modificateurs définissent leurs valeurs. Leurs noms et comportement peuvent changer. Utilisez des jetons partagés pour mettre en forme un projet et le modèle pour personnaliser un composant Smart en profondeur (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-pagination`, `.sf-page-number`). Seuls les modificateurs définissent des variables sans valeurs par défaut.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination-actions` définit `var(--sf-surface-raised)`. | `background-color` |
| `--sf-pagination-actions--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination-actions` définit `var(--sf-outline-variant)`. | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination-actions` définit `var(--sf-gap--groups)`. | `gap` |
| `--sf-pagination-actions--padding-block` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination-actions` définit `var(--sf-space-1)`. | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination-actions` définit `var(--sf-space-2)`. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination-actions` définit `var(--sf-radius--surface)`. | `border-radius` |
| `--sf-pagination-block-size-1` | Aucune valeur par défaut. Exemple de modificateur : `:root` définit `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))`. | — |
| `--sf-pagination-bottom--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-bottom` définit `transparent`. | `background-color` |
| `--sf-pagination-bottom--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-bottom` définit `var(--sf-space-1/2)`. | `gap` |
| `--sf-pagination-bottom--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-bottom` définit `var(--sf-space-1)`. | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-bottom` définit `var(--sf-space-1)`. | `padding-top` |
| `--sf-pagination-container--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-container` définit `transparent`. | `background-color` |
| `--sf-pagination-container--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-pagination-container--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-container` définit `var(--sf-pagination-gap, var(--sf-space-1/3))`. | `gap` |
| `--sf-pagination-container--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-height-1/2)`. | `line-height` |
| `--sf-pagination-count--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-count` définit `transparent`. | `background-color` |
| `--sf-pagination-count--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-pagination-count--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-count` définit `var(--sf-space-1/3)`. | `gap` |
| `--sf-pagination-count--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-height-1/2)`. | `line-height` |
| `--sf-pagination-left--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-left` définit `transparent`. | `background-color` |
| `--sf-pagination-left--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-left` définit `var(--sf-space-1)`. | `gap` |
| `--sf-pagination-main--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `transparent`. | `background-color` |
| `--sf-pagination-main--border-bottom-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `var(--sf-px)`. | `border-bottom-width` |
| `--sf-pagination-main--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))`. | `border-color` |
| `--sf-pagination-main--border-style` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `solid`. | `border-style` |
| `--sf-pagination-main--line-on-place` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)`. | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `var(--sf-pagination--padding-block)`. | `padding-bottom` |
| `--sf-pagination-main--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-main` définit `var(--sf-pagination--padding-block)`. | `padding-top` |
| `--sf-pagination-marked--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-marked` définit `transparent`. | `background-color` |
| `--sf-pagination-marked--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-marked` définit `var(--sf-space-1/3)`. | `gap` |
| `--sf-pagination-marked-text--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-marked-text:nth-child(1)` définit `var(--sf-on-surface-variant)`. | `color` |
| `--sf-pagination-marked-text--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-marked-text` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-pagination-marked-text--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-pagination-marked-text--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-marked-text:nth-child(1)` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-pagination-marked-text--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-height-1/2)`. | `line-height` |
| `--sf-pagination-page-input--digits` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-page-field` définit `1`. | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-top` définit `transparent`. | `background-color` |
| `--sf-pagination-top--border-bottom-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-top` définit `var(--sf-px)`. | `border-bottom-width` |
| `--sf-pagination-top--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-top` définit `var(--sf-pagination-divider-color, var(--sf-outline-variant))`. | `border-color` |
| `--sf-pagination-top--border-style` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-top` définit `solid`. | `border-style` |
| `--sf-pagination-top--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-top` définit `calc(var(--sf-space-3) - var(--sf-space-1))`. | `padding-bottom` |
| `--sf-pagination-total--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-total` définit `transparent`. | `background-color` |
| `--sf-pagination-total--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-pagination-total--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination .sf-pagination-total` définit `var(--sf-space-1/3)`. | `gap` |
| `--sf-pagination-total--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-height-1/2)`. | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-page-number--square` définit `var(--sf-pagination-page-radius, var(--sf-radius--ui))`. | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-page-number--square` définit `var(--sf-pagination-page-radius, var(--sf-radius--ui))`. | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-page-number--square` définit `var(--sf-pagination-page-radius, var(--sf-radius--ui))`. | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-page-number--square` définit `var(--sf-pagination-page-radius, var(--sf-radius--ui))`. | `border-start-start-radius` |
| `--sf-page-number--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-page-number--ellipsis` définit `0`. | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-page-number--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-page-number--ellipsis` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-page-number--height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-ui-1/2--control-height)`. | `height`, `block-size` |
| `--sf-page-number--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-text-height-1/2)`. | `line-height` |
| `--sf-page-number--space-x` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-ui-1/2--space-x)`. | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-pagination.sf-pagination--size-1/2` définit `var(--sf-ui-1/2--control-height)`. | `min-width`, `min-inline-size` |

## Voir aussi

- [Composante intelligent de la pagination](/fr/smart/navigation/pagination/)
- [Boutons à icône](/fr/components/actions/icon-buttons/)
