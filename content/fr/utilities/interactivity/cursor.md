---
title: "Pointeur de souris"
description: "Définissez le curseur de la souris sur un élément pour indiquer des actions telles que cliquer, attendre, glisser ou redimensionner, ou pour signaler une action non disponible."
---

# Pointeur de souris

Les classes `cursor-*` définissent la propriété `cursor`, qui contrôle le curseur de la souris sur un élément. Utilisez-les lorsque la balise seule ne suggère pas qu'un élément est cliquable, glissable, résizeable ou temporairement indisponible.

## Exemple

### Actions et États

Passez sur une tuile pour voir le curseur défini par sa classe.

:::example {id="utilities/interactivity/cursor" label="Coureurs d'action et d'état"}
:::

### Redimensionnement

Utilisez ces curseurs sur les bords, les coins et les difenêtres glissants entre les colonnes ou les lignes.

:::example {id="utilities/interactivity/cursor-resize" label="Redimensionner les curseurs"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `cursor-{value}` | `cursor: {value}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{value}-resize` | `cursor: {value}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Quand |
| :--- | :--- |
| `cursor-pointer` | Un élément cliquable autre qu'un lien ou un bouton |
| `cursor-not-allowed` | L'action n'est pas disponible actuellement |
| `cursor-wait`, `cursor-progress` | Le chargement est en cours. Avec `progress`, l'interface reste interactive. |
| `cursor-grab`, `cursor-grabbing` | Un élément peut être traîné. Utilisez le deuxième curseur pendant le traînement. |
| `cursor-move` | Un élément peut se déplacer dans n'importe quelle direction |
| `cursor-text` | Le texte peut être sélectionné ou édité |
| `cursor-help` | L'aide est disponible pour l'élément |
| `cursor-zoom-in`, `cursor-zoom-out` | Cliquez pour agrandir une image |
| `cursor-col-resize`, `cursor-row-resize` | Un séparateur de colonne ou de rangée |
| `cursor-{direction}-resize` | Un bord ou un coin traînable: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw` ou `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">Carte ouverte</div>
<img src="photo.jpg" alt="Photo du produit" class="cursor-zoom-in">
```

Le calque de base Framework définit déjà le curseur manuel pour les liens avec les boutons `href` et activé. Un bouton avec une classe `cursor-*` utilise le curseur de cette classe.

## Limites

- Seule une souris ou un stylet affiche un curseur. Sur un écran tactile, la classe ne donne aucun retour visible. Donnez un autre signal pour l'information dont tous les utilisateurs ont besoin.
- `cursor-not-allowed` change le curseur mais permet toujours des clics. Ajoutez `disabled` ou un gestionnaire qui ne prend aucune action.
- Un élément qui ignore [Événements du pointeur](/fr/utilities/forms/pointer-events/) n'affiche pas son propre curseur.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Événements du pointeur](/fr/utilities/forms/pointer-events/)
- [Sélection du texte](/fr/utilities/interactivity/user-select/)
- [Redimensionnement](/fr/utilities/forms/resize/)
