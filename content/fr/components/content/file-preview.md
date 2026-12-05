---
title: "Aperçu de fichier"
description: "Présentez un fichier joint avec son icône de type ou sa miniature, son nom, sa taille et les actions disponibles."
profile: reference
---

# Aperçu de fichier

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Un aperçu du fichier montre un fichier sélectionné ou joint sur une ligne avec son icône de type ou sa vignette, son nom, sa taille et ses actions. Utilisez-le dans les listes de pièces jointes ou avant une soumission du formulaire. Utilisez [Envoi de fichiers](/fr/components/forms/file-upload/) pour télécharger les progrès et les tentatives.

## Exemple

:::example {id="components/file-preview/overview" label="Aperçu de fichier"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal. Organisez les parties de `sf-file-preview` en une rangée : un conteneur `sf-file-preview-holder` avec une icône `sf-icon`, une section `sf-file-preview-main` avec le nom `sf-file-preview-name` et la taille `sf-file-preview-size`, puis `sf-file-preview-actions` pour les actions.

- Afficher le nom du fichier comme texte. Le balisage basé sur la classe enrobe un nom long à deux lignes et tronque la fin avec une ellipse. Le composant Smart tronque le milieu pour garder l'extension visible.
- Choisissez une icône adaptée au type de fichier, par exemple `picture_as_pdf` pour un PDF, `table_chart` pour une feuille de calcul ou `image` pour une image. Sous le nom, séparez le type, la taille et la date par « · ».
- Pour un fichier sélectionné avant la soumission du formulaire, utilisez un X labellisé.Pour un fichier enregistré, utilisez un bouton.Supprimer et demandez une confirmation.
- Utilisez [boutons à icône](/fr/components/actions/icon-buttons/) natif pour les actions et inclure le nom du fichier dans chaque bouton.
- Le bloc d'actions est optionnel. Sans lui, l'aperçu montre le conteneur et le nom de l'icône.
- Le composant n'a pas de JavaScript propre. L'application gère la suppression et les téléchargements.
- Le Loader détecte le balisage `sf-file-preview` et charge les styles de composants.

## Variantes

### Apparence

`sf-file-preview--chip`, `sf-file-preview--tile` • [Référence](#classes)

Par défaut, l’aperçu occupe une ligne dans la liste des fichiers. Pour une pièce jointe à un message, utilisez `sf-file-preview--chip` : cette pastille avec bordure mesure 48 px de haut (44 px sur téléphone) et jusqu’à 18 rem de large. Elle contient un espace de 32 px pour l’icône, le nom sur une ligne, le type et la taille en dessous et un bouton de suppression de taille 1/2. Pour une vignette de médiathèque, utilisez `sf-file-preview--tile` : une image au format 4:3 surmonte le nom sur une ligne, suivi d’une rangée avec le type de fichier et des boutons de taille 1/2.

:::example {id="components/file-preview/looks" label="Pièces jointes et vignettes"}
:::

### Vignette

Utilisez une icône de type de fichier ou, pour les images, une miniature `<img class="sf-file-preview-thumbnail">` qui remplit le conteneur et les cultures aux bords.

:::example {id="components/file-preview/thumbnail" label="Icône de type de fichier et miniature"}
:::

### Surface

`sf-file-preview--surface` • [Référence](#classes)

La ligne par défaut est transparente afin qu'elle puisse s'asseoir dans une liste ou un champ. Utilisez `sf-file-preview--surface` pour ajouter un remplissage et un espacement intérieur pour un fichier autonome sur une page.

:::example {id="components/file-preview/surface" label="Surface"}
:::

### Vue compacte

`sf-file-preview--compact` • [Référence](#classes)

La vue compacte ne montre que le conteneur de type fichier `sf-file-preview-extension`, adapté pour une grille dense de fixation ou un champ d'entrée. Le nom est caché visuellement, alors donnez le conteneur `role="img"` et définissez `aria-label` au nom du fichier.

:::example {id="components/file-preview/compact" label="Aperçus compacts de trois fichiers"}
:::

## États

### Désactivé

Utilisez `disabled` ou `aria-disabled="true"` pour simuler la ligne entière. Ajoutez également l'attribut `disabled` natif à chaque bouton d'action. La classe de ligne seule laisse les boutons actifs.

:::example {id="components/file-preview/disabled" label="Fichier désactivé"}
:::

### Envoi en cours

Pendant le téléchargement, mettez un [indicateur de progrès](/fr/components/feedback/progress-bar/) (`sf-file-preview-progress`) avec le pourcentage sous le nom. Ajoutez `aria-busy="true"` à la ligne et laissez seulement l'action d'annulation disponible.

:::example {id="components/file-preview/uploading" label="Envoi du fichier en cours"}
:::

### Erreur

`sf-file-preview--error` • [Référence](#classes)

Si un téléchargement échoue, donnez la ligne `sf-file-preview--error`, expliquez la cause dans `sf-file-preview-error` sous le nom et offrez Retry (`sf-file-preview-retry`) et Supprimer. Utilisez des mots pour expliquer l'erreur à côté de la couleur.

:::example {id="components/file-preview/error" label="Échec de l’envoi du fichier"}
:::

## Accessibilité

- Inclure l'action et le nom du fichier dans chaque bouton Nom accessible, par exemple.
- Masquer l'icône de type (`aria-hidden="true"`) et donner une miniature à côté d'un nom visible `alt=""`.
- Marquez une liste de fichiers avec les éléments `<ul>` et `<li>`.
- Après avoir supprimé un fichier, déplacer le focus vers un fichier adjacent ou le bouton de sélection du fichier. Annoncez le résultat dans une région d'état.
- En mode de contraste élevé, le conteneur et la surface des icônes ont une bordure dans la couleur du texte.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-file-preview` |
| Éléments | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Modificateurs | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-file-preview`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-file-preview-background-color` | Remplir la ligne. Transparent au repos, ou la couleur du contenant avec `surface`. | `transparent`, selon la variante de surface |
| `--sf-file-preview-padding` | Espacement intérieur à rangées. Aucun au repos, ou une étape d'espacement avec `surface`. | `var(--sf-space-0)`, selon la variante de surface |
| `--sf-file-preview-radius` | Le rayon de la rangée. | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Écart entre vignette, nom et actions. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Taille carrée des miniatures. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Miniature remplie derrière l'icône. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | Icône de fichier dans la vignette. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-file-preview`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview.sf-file-preview--chip` : `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-holder` : `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-holder` : `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-holder` : `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-holder` : `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-name` : `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-name` : `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-name` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-name` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-name` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-size` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-size` : `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-size` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-size` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-file-preview .sf-file-preview-size` : `var(--sf-text-height-1/2)` | `line-height` |

## Voir aussi

- [Téléchargement de fichier](/fr/components/actions/download-file/)
- [Envoi de fichiers](/fr/components/forms/file-upload/)
- [Composant intelligent d'aperçu de fichier](/fr/smart/content/file-preview/)
