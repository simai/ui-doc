---
title: "Accordéon"
description: "Dépliez ou repliez chaque section sous son en-tête."
profile: reference
---

# Accordéon

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Un accordion s'élargit et s'effondre sous leurs titres. Utilisez-le pour raccourcir une longue page de sections indépendantes, telles que FAQs, détails ou paramètres, tout en préservant la hiérarchie des titres. Gardez les messages critiques et la seule étape suivante disponible visible.

## Exemple

:::example {id="components/accordion/overview" label="Accordéon à deux sections"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal. Placez une direction `sf-accordion-heading` à l'intérieur de `article.sf-accordion`. À l'intérieur de la direction, ajoutez un bouton `sf-accordion-trigger` avec une étiquette `sf-accordion-title` et une icône `sf-icon`. Suivez la direction avec le panneau `sf-accordion-content`.

- Utilisez un titre natif de `<h2>` à `<h6>` au niveau approprié pour la page. CSS réinitialise ses marges et le style de police.
- Utilisez un `<button type="button">` natif avec `aria-expanded`. Le script relie le bouton à son panneau avec `id` et `aria-controls` et ajoute `aria-labelledby` aux panneaux avec `role="region"`.
- Un panneau effondré a à la fois l'attribut `hidden` et la classe `hidden`. Un panneau élargi n'a aucun. Le balisage définit l'état initial et le script traite les changements subséquents.
- Le script remplit l'icône `sf-icon` avec `chevron_right`, ou avec `add` et `remove` pour la variante plus/moins.
- Le script initialise les accordions sur la charge de page et quand de nouveaux accordéons sont insérés.

## Variantes

### Surface

`sf-accordion--outline`, `sf-accordion--flush` • [Référence](#classes)

Par défaut, un accordion est une carte autonome remplie. Utilisez `sf-accordion--outline` pour un accordion sur une surface existante. Il ajoute un contour et laisse le fond transparent. Utilisez `sf-accordion--flush` pour les listes denses dans un conteneur partagé. Il supprime le fond et le rayon d'angle, ne laissant qu'un difenêtre inférieur.

:::example {id="components/accordion/appearance" label="Surfaces d'accordéon"}
:::

### Taille

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [Référence](#classes)

Sans classe de taille, les titres ont un espacement intérieur généreux adapté aux pages de texte. Dans une interface dense comme un panneau de propriétés ou une barre latérale, ajouter `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2`, ou `sf-accordion--size-3` à chaque `.sf-accordion` pour l'aligner sur l'échelle de taille de contrôle.

- L'en-tête correspond à la hauteur d'un champ ou d'un bouton de la même taille. Il ne croît que si une longue en-tête s'enveloppe.
- La rubrique utilise la taille de la police et la hauteur de ligne pour sa taille. Le chevron est une ligne haute.
- Le espacement intérieur horizontal correspond au espacement intérieur de tailles et le contenu du panneau correspond au texte du titre.

La taille est locale à chaque accordion. Un accordion niché sans classe de taille conserve sa taille par défaut. La classe de taille définit le espacement intérieur, alors appliquez toute variable de espacement intérieur surpasse après.

:::example {id="components/accordion/sizes" label="Tailles de l’accordéon"}
:::

### Icône

`sf-accordion--plus-minus` • [Référence](#classes)

Le chevron est la dernière icône de l’en-tête. Il pointe vers le bas lorsque la section est repliée et vers le haut lorsqu’elle est dépliée. Dans une arborescence, il pointe vers la droite. Attribuez `sf-accordion-lead` à une icône placée avant le titre pour qu’elle ne pivote pas. Avant le chevron, `sf-accordion-summary` permet d’indiquer un court résumé dans la couleur du texte d’aide, par exemple « 2 éléments sélectionnés » ou « Coursier ». Les chevrons conviennent aux menus, aux hiérarchies et aux étapes successives. Pour des questions ou des détails, utilisez `sf-accordion--plus-minus` : le signe plus indique que le texte peut être déplié et le signe moins qu’il peut être replié.

:::example {id="components/accordion/icon" label="Chevron et icônes plus/moins"}
:::

### Une seule section dépliée

Par défaut, chaque section s'ouvre de manière indépendante. Un conteneur `.sf-accordion-group` avec `data-mode="single"` garde une section ouverte à la fois. L'ouverture d'une autre section ferme la section précédente. Placez chaque accordion directement à l'intérieur du conteneur.

:::example {id="components/accordion/single" label="Une seule section dépliée"}
:::

### Accordéon imbriqué

Un accordéon imbriqué dans une section présente toujours des séparateurs, quel que soit le style déclaré. Il n’a ni fond, ni bordure, ni espacement intérieur latéral. Ses titres et son texte s’alignent ainsi sur ceux de la section parente. Limitez l’imbrication à un niveau. Pour les hiérarchies plus profondes, utilisez [arbre](/fr/components/navigation/tree/). Dans l’exemple, les sections parentes ont une icône avant le titre et un résumé en fin d’en-tête.

:::example {id="components/accordion/nested" label="Section avec accordéon imbriqué, icône et résumé"}
:::

### Section unique

`sf-accordion--static` • [Référence](#classes)

Un `.sf-accordion` unique dans `.sf-accordion-group`, ou une section portant `sf-accordion--single`, reste déplié et présente un titre ordinaire. Un élément `span.sf-accordion-trigger` doté de `data-sf-accordion-static` remplace le bouton et la racine reçoit `sf-accordion--static`. L’en-tête conserve sa hauteur et son séparateur inférieur, sans flèche, effet de survol ni arrêt `Tab`. L’ajout d’une deuxième section rétablit le bouton et laisse la première ouverte. Supprimer les autres sections rétablit le titre ordinaire. Ajoutez `data-single-section="toggle"` pour qu’une section unique reste repliable, par exemple si la liste doit être remplie ultérieurement.

:::example {id="components/accordion/single-section" label="Section unique"}
:::

## États

Les poignées d'en-tête planent et appuyent automatiquement sur les états.

### Déplié

Lorsqu'une section est étendue, le bouton a `aria-expanded="true"` et le panneau n'a pas de `hidden`. Le script ajoute `active` à l'accordéon, fait tourner le chevron et dessine un difenêtre entre l'en-tête et le panneau.

:::example {id="components/accordion/state-open" label="Sections repliées et dépliées"}
:::

### Focus

Lorsque l'onglet utilisateur est placé sur l'en-tête, l'anneau de mise à l'honneur est installé à l'intérieur et reste visible là où l'en-tête rencontre le panneau. Seul l'en-tête est surligné. L'exemple utilise `focus-visible`, que le CSS manipule comme `:focus-visible`.

:::example {id="components/accordion/state-focus" label="En-tête d’accordéon avec le focus"}
:::

## Accessibilité

- Le bouton à l'intérieur du titre fournit le rôle de la section, le nom et l'état `aria-expanded`. Appuyez sur Entrée ou Espace pour le commuter.
- Utilisez un court titre qui décrit le contenu de la section.
- Appliquez `role="region"` sur les panneaux uniquement lorsqu'il y a peu de sections. Chaque panneau devient un repères de page.
- Chaque en-tête est un stop onglet séparé. Les touches fléchées ne changent pas de section.
- Le chevron est miroir dans les mises en page de droite à gauche. Sa rotation est instantanée lorsque le mouvement réduit est activé. En mode de contraste élevé, l'anneau de mise en valeur utilise la couleur de texte.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-accordion` |
| Éléments | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| Modificateurs | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| Tailles | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-accordion`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-accordion-background-color` | Fond de la section au repos. Les variantes outline et flush n’ont pas de fond au repos. Le survol et l’état enfoncé conservent leurs propres fonds. | `var(--sf-surface-container)`, selon la variante |
| `--sf-accordion-border-color` | Couleur des bordures pour la variante de contour et couleur du difenêtre inférieur pour la variante de flush. | `var(--sf-outline-variant)`, selon la variante |
| `--sf-accordion-border-width` | Largeur de cette bordure ou de ce séparateur et du séparateur au-dessous d'un en-tête élargi. | `var(--sf-px)`, selon la variante |
| `--sf-accordion-radius` | Rayon de section. Les sections de flush conservent les coins carrés. | `var(--sf-radius--surface)`, selon la variante |
| `--sf-accordion-title-color` | Couleur du titre de section dans l'en-tête. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | Section couleur du texte du corps. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | Couleur de l'indicateur (chevron ou plus/minus) et de l'icône avant le titre. Les sections désactivées utilisent leur propre couleur. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | Couleur du difenêtre sous un en-tête élargi ou l'en-tête d'une seule section. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-accordion`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-accordion.sf-accordion--outline` : `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## Voir aussi

- [Difenêtre de contenu](/fr/components/content/content-divider/)
