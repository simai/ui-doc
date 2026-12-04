---
title: "Base du menu d’administration"
description: "Mettez en forme la navigation latérale d’une application d’administration, ses panneaux, ses entrées de menu et son mode compact."
profile: reference
---

# Base du menu d’administration

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Dans une application d’administration, la navigation latérale permet de parcourir les rubriques grâce à leurs icônes, d’ouvrir des panneaux imbriqués, de rechercher une entrée par son nom, de réduire le menu à une bande étroite et d’afficher les entrées qui dépassent de l’écran. Pour un menu complet avec recherche et réglages, utilisez [Composant intelligent du menu d'administration](/fr/sets/admin/admin-menu/). Pour la navigation d’un site, utilisez [Menu](/fr/components/navigation/menu/).

## Exemple

:::example {id="components/admin-menu/overview" label="Menu d’administration"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. La racine, `<aside class="sf-admin-menu">`, contient un `sf-admin-menu-panel`. À l'intérieur du panneau sont l'en-tête `sf-admin-menu-head`, `sf-admin-menu-search` zone de recherche, `sf-admin-menu-section sf-admin-menu-main` section de navigation et le pied de page `sf-admin-menu-bottom`.

- Donnez à la racine `sf-admin-menu` l'utilitaire `flex` et un `aria-label`. Appliquez `flex flex-col` sur le panneau. Le composant définit la largeur du panneau.
- Dans l'en-tête `sf-admin-menu-head`, mettre l'icône et le titre dans `sf-admin-menu-head-container`.
- Utilisez un `<nav>` avec un `aria-label` pour chaque section. Placez les éléments dans une liste `<ul class="p-0 m-0">`, chacun à l'intérieur de `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- Utilisez un lien ou un bouton avec `sf-admin-menu-item flex items-cross-center` pour chaque élément. À l'intérieur de son `sf-admin-menu-item-container`, placez un `sf-icon` et une étiquette dans un `<span>`. Pour afficher un compte, ajoutez un [badge](/fr/components/feedback/badges/) après le conteneur.
- Utilisez `sf-admin-menu-bottom` pour garder des éléments tels que les paramètres au bas du panneau.

## Variantes

### Panneau niché

Pour imbriquer un panneau, ajoutez un second `sf-admin-menu-panel` doté de la classe `sf-admin-menu-panel-sub`, une section `sf-admin-menu-main-sub` et un `sf-admin-menu-back-button` dans son en-tête. Un panneau fermé reste hors des limites du menu. L’application ajoute la classe `open` pour l’afficher et la retire pour le masquer. Un `button[data-menu="name"]` ouvre le `section[data-panel="name"]` correspondant. À l’activation, le script fait alterner le panneau entre `inline-end-full` et `inline-end-0`.

:::example {id="components/admin-menu/submenu" label="Panneaux de rubriques imbriquées"}
:::

### Mode compact

La classe `small` rétrécit le panneau à une colonne d'icônes, masque les étiquettes d'article et centre l'en-tête. Un bouton avec l'attribut `data-admin-menu-toggle` commuta le mode compact. Donnez à chaque élément un `aria-label` de sorte qu'il ait un nom accessible lorsque son étiquette visible est cachée.

:::example {id="components/admin-menu/compact" label="Panneaux standard et compacts"}
:::

### Hauteur limitée

Si l’enveloppe de l’application impose une hauteur au menu, appliquez `h-full` à la racine et au panneau. Le script conserve les entrées qui tiennent à l’écran et place les autres derrière le bouton « Développer ». Activez-le pour afficher toutes les entrées dans un panneau défilant. Le libellé devient alors « Réduire ». Dans un conteneur qui grandit avec son contenu, toutes les entrées restent visibles.

:::example {id="components/admin-menu/overflow" label="Menu avec une hauteur limitée"}
:::

## États

Le composant met en évidence les éléments sur hover et appuyez sur. L'application de la classe ou de l'attribut `disabled` supprime le surbrillant hover mais ne diminue pas l'élément. Préférez cacher les éléments non disponibles.

### Section actuelle

La classe `active` met en valeur la section actuelle avec une couleur d'arrière-plan. Ajoutez `aria-current="page"` à son lien.

:::example {id="components/admin-menu/state-current" label="Section actuelle"}
:::

## Accessibilité

- Utilisez un `<aside>` avec un `aria-label` pour la racine et un `<nav>` avec un `aria-label` pour chaque section.
- Ajouter à la fois `aria-current="page"` et la classe `active` à l'élément actuel.
- Masquer les icônes de la technologie d'assistance avec `aria-hidden="true"`. En mode compact, donner à chaque élément un nom accessible en utilisant `aria-label`.
- Nommez un bouton d'ouverture du panneau niché après la section qu'il ouvre. Nommez le bouton arrière après sa destination.
- Utilisez des liens et des boutons natifs pour les éléments. L'onglet se déplace entre eux et Entre les active.

## JavaScript

Le script gère automatiquement chaque `.sf-admin-menu`, y compris les menus ajoutés plus tard. Il saute les racines à l'intérieur du composant Smart `<sf-admin-menu>`. Il relie les éléments de menu aux panneaux nichés, commuta le mode compact et recalcule les éléments qui conviennent lorsque la hauteur change. Le script n'émet aucun événement.

`SF.AdminMenu.init(scope)` initialise les menus à l'intérieur de `scope`. Le composant enregistre la classe `AdminMenu`. `SF.Loader` est disponible lorsque `window` reçoit `sf-loader-init`. Appelez `SF.Loader.ready('AdminMenu', callback)` pour exécuter `callback` une fois le script chargé.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## Classes

| Partie | Classes |
|:---|:---|
| Bloc | `sf-admin-menu` |
| Éléments | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Le composant lit ces variables et ses modificateurs leur attribuent une valeur. Le tableau indique leur effet sur l’apparence. Leurs noms et leurs définitions sont internes et peuvent changer. Pour personnaliser l’apparence du projet, utilisez les jetons partagés. Pour modifier plus en profondeur la présentation d’un composant Smart, adaptez son gabarit. Voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant). Les valeurs par défaut proviennent de la règle de base (`.sf-admin-menu`). En leur absence, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item:not(:disabled):not(.disabled):hover` : `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item` : `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item.segment-start` : `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item.segment-middle` : `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item.segment-start` : `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item.segment-middle` : `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active` : `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container` : `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-item-segment:not(.disabled):hover` : `var(
                    --sf-secondary-container-hover
    ) ` | ` couleur de fond `, ` --sf surface-place-fill`
| `--sf-admin-menu-main--padding-inline-end` | Défini par des modificateurs uniquement, par exemple `.sf-admin-menu-main.open` : `0` | `margin-inline-end`, `padding-inline-end` |

## Voir aussi

- [Menu](/fr/components/navigation/menu/)
- [Composant intelligent du menu d'administration](/fr/sets/admin/admin-menu/)
