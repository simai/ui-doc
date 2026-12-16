---
title: "Afficher et masquer"
description: "Ce composant obsolète reste disponible jusqu’au 1ᵉʳ janvier 2027. Utilisez un accordéon pour des sections repliables, ou details et summary pour afficher et masquer un contenu simple."
profile: reference
---

# Afficher et masquer

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework prend sa retraite `sf-hide-show`. Son apparence et son comportement restent les mêmes jusqu'en 2027-01-01. Sa première utilisation sur chaque page est enregistrée dans `SF.deprecations`. Pour un nouveau balisage, utilisez les remplacements suivants.

| Marquage précédent | Remplacement |
|:---|:---|
| Section ou groupe de sections collapsables utilisant `sf-hide-show` | [Accordéon](/fr/components/content/accordion/) |
| Bloc simple d'affichage/d'asciglage | Éléments `details` et `summary` indigènes |

La référence suivante couvre les pages qui utilisent encore le balisage original.

## Exemple

:::example {id="components/hide-show/overview" label="Afficher et masquer les boutons"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : une racine `sf-hide-show` contenant des boutons avec l'attribut `data-action` et le contenu avec l'attribut `data-content`.

- `data-action` accepte `show`, `hide`, ou `toggle`. Gardez les boutons et le contenu à l'intérieur de la même racine. Un `sf-hide-show` niché contrôle seulement ses propres pièces.
- Plusieurs éléments de contenu sont affichés et cachés ensemble. Sans `data-content`, le composant traite tous les descendants sauf les boutons comme contenu.
- Le script écrit l'état actuel, `shown` ou `hidden`, à l'attribut racine `data-state`.
- Le composant n'a pas de CSS propre. L'attribut natif `hidden` cache le contenu et les utilitaires manipulent la mise en page.

## Variantes

### Boutons

Utilisez les boutons `show` et `hide` séparés lorsque les actions ont des étiquettes différentes. Le script cache le bouton pour l'action terminée et déplace le focus vers l'autre bouton. Un seul bouton `toggle` reste en place lorsqu'il change l'état.

:::example {id="components/hide-show/toggle" label="Bouton de commutation unique"}
:::

## États

### Caché

Pour commencer par le contenu caché, mettez `data-state="hidden"` sur la racine ou `hidden` sur le contenu. Ceci empêche un flash de contenu visible avant le script.

:::example {id="components/hide-show/initial-hidden" label="Caché"}
:::

## Accessibilité

- Chaque bouton obtient `aria-controls` listing des valeurs de contenu `id` et `aria-expanded` reflétant l'état actuel. Le script attribue un `id` au contenu qui en a besoin.
- Le contenu caché reçoit l'attribut `hidden`, qui le cache visuellement et à partir des lecteurs d'écran.
- Lorsque l'un des boutons disparaît après l'activation, le focus se déplace vers l'autre bouton.
- Nommez l'action ou le contenu dans l'étiquette du bouton. Par exemple, utilisez.Afficher les termes.

## JavaScript

Le script repère les racines `.sf-hide-show` au chargement de la page et dans le balisage ajouté par la suite. Avant chaque changement, la racine émet un événement `sf-hide-show:change` qui remonte dans le DOM. Son `detail` contient `action` (`show`, `hide` ou `toggle`), ainsi que `hidden` et `shown` qui décrivent le nouvel état. Appelez `preventDefault()` pour annuler le changement.

:::example {id="components/hide-show/cancel" label="Annuler le masquage"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

Le composant enregistre la classe `HideShow`. Appelez `new HideShow(root).init()` pour initialiser manuellement une racine. Les méthodes `show()`, `hide()` et `toggle()` changent son état et émettent le même événement. `SF.Loader.ready('HideShow', callback)` transmet la classe à la fonction de rappel après `sf-loader-init`. Les classes `sf-show`, `sf-hide` et `sf-hide-show-content` sont respectivement des alias de `data-action="show"`, `data-action="hide"` et `data-content`.

## Voir aussi

- [Accordéon](/fr/components/content/accordion/)
