---
title: "Lien"
description: "Naviguez vers une page, une section ou un fichier avec un style de lien cohérent tout au long de l'interface."
profile: reference
---

# Lien

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Un lien mène à une autre page, une section de la page courante ou un fichier. Utilisez un [bouton](/fr/components/actions/buttons/) pour effectuer une action sur la page courante, comme enregistrer, soumettre ou ouvrir une boîte de dialogue.

## Exemple

:::example {id="components/link/overview" label="Lien en ligne"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : un `<a>` natif avec la classe `sf-link`, une destination réelle en `href` et un label en `sf-link-content`.

- Le bloc `sf-link` est un conteneur flexible en ligne. Vous pouvez l'utiliser dans un paragraphe et les étiquettes longues s'enroulent à l'intérieur.
- Mettez l'étiquette dans `sf-link-content`.
- Placez une icône (`<i class="sf-icon sf-link-icon" aria-hidden="true">`) avant ou après l'étiquette. Sa hauteur correspond à la hauteur de ligne du lien.
- Le navigateur gère la navigation sans script de lien.

## Variantes

### Icône

Une icône indique la direction ou le type de navigation. Placez une flèche arrière avant l'étiquette et une flèche avant après elle. L'icône est située à 4 px du texte et correspond à sa hauteur de ligne : 24 px le long du texte 16/24 et 20 px le long du texte 14/20. Inscrivez toujours une étiquette texte.

:::example {id="components/link/icon" label="Icônes avant et après l'étiquette"}
:::

### Dans le texte et la navigation

Les liens dans les paragraphes sont toujours soulignés. Le souligné utilise 48 % de la couleur du lien au repos et la couleur complète sur le hover ou appuyez. Dans la navigation, les menus et les tables (`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>` et des rôles similaires), l'étiquette de l'article gagne un souligné sur le hover ou le clavier focus.

:::example {id="components/link/places" label="Liens dans le texte et la navigation"}
:::

### Nouvel onglet

Pour un lien avec `target="_blank"`, le Framework ajoute l’icône `arrow_outward` après le dernier mot. Elle a la taille du texte (16 px pour du texte de 16 px), en est espacée de 4 px et reste solidaire du mot aux retours à la ligne. Les lecteurs d’écran annoncent « s’ouvre dans un nouvel onglet » dans la langue de la page. Le Framework fournit l’annonce et l’icône, et retire l’indicateur si le lien cesse d’ouvrir un nouvel onglet.

Le Framework surveille également les liens ajoutés ou modifiés ultérieurement. Appelez `SF.newTabLink.refresh(root)` pour mettre à jour immédiatement les indicateurs sous `root`. Utilisez `SF.newTabLink.opensNewTab(link)` pour vérifier si le Framework traite un lien comme ouvrant un nouvel onglet. Les composants gèrent leurs propres indicateurs de nouveaux tabulation.

:::example {id="components/link/new-tab" label="Lien qui s'ouvre dans un nouvel onglet"}
:::

### Sur fond coloré

Sur un fond rempli comme `bg-primary`, le lien hérite de la couleur du texte environnant. Son accent le distingue du texte.

:::example {id="components/link/on-color" label="Lien sur un fond rempli"}
:::

## États

Le composant applique `--sf-link-hover` sur hover et `--sf-link-active` sur presse, avec un accent plein couleur dans les deux états. Les liens visités ressemblent à des liens ordinaires par défaut. Pour activer une couleur visitée séparée, `--sf-link-visited`, définir `data-sf-visited="on"` sur une région de page ou sur `<html>`.

### Désactivé

Si la destination est temporairement indisponible, retirez `href` et ajoutez `aria-disabled="true"`. Le lien perd son soulignement et prend la couleur du texte désactivé. Sans `href`, l’élément `<a>` ne peut plus recevoir le focus ni déclencher la navigation, et les lecteurs d’écran l’annoncent comme indisponible. La classe `disabled` seule ne change que l’aspect. Indiquez à proximité pourquoi la destination est indisponible.

:::example {id="components/link/disabled" label="Désactivé"}
:::

### Focus

Lorsque les onglets utilisateur vers un lien, `:focus-visible` ajoute un anneau de mise à l'accent de 2 px dans la couleur de mise à l'accent, avec un décalage de 2 px et un rayon de 4 px. L'exemple utilise la classe `focus-visible`, que les styles de composants comme la pseudo-classe.

:::example {id="components/link/state-focus" label="Lien avec le focus"}
:::

## Accessibilité

- Précisez la destination dans le libellé, par exemple « Détail des tarifs ». Des libellés tels que « Ici » ou « En savoir plus » perdent leur sens lorsqu’un lecteur d’écran énumère les liens.
- Masquer les icônes décoratives en utilisant `aria-hidden="true"`.
- Les marques Framework sont des liens qui ouvrent un nouvel onglet avec une icône et une annonce de lecteur d'écran caché. Utilisez le [composant de téléchargement de fichier](/fr/components/actions/download-file/) pour identifier un téléchargement.
- Entrée active le lien. Le composant affiche le contour de focus.
- Gardez les liens dans les paragraphes soulignés afin que les utilisateurs puissent les distinguer sans se fier à la couleur.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-link` |
| Éléments | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| Modificateurs | `sf-link--navigation` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-link`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-link :where(.sf-link__icon, .sf-link-icon)` définit `1em`. | `height`, `block-size`, `width`, `inline-size` |

## Voir aussi

- [Boutons](/fr/components/actions/buttons/)
