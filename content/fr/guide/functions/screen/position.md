---
title: "Positionner un panneau par rapport à une ancre"
description: "Alignez un panneau flottant sur un bouton ou un champ avec SF.Position, inversez son placement près du bord de la fenêtre et gardez le panneau visible."
---

# Positionner un panneau par rapport à une ancre

Les menus déroulants, les menus, les sélectionneurs de dates et les infobulles s'ouvrent sur le côté demandé de leur déclencheur. Ils peuvent basculer vers un bord de viseur et se déplacer vers l'intérieur pour rester sur l'écran. `SF.Position` donne le même comportement aux panneaux de projet et les maintient ancrés pendant le défilement et le redimensionnement.

## Utilisation

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // recalculer maintenant
anchored.side;             // le côté où le panneau a été placé
anchored.stop();           // relâcher le panneau
```

| Option | Comportement |
|:---|:---|
| `side` | Coté ancre: `block-end` (ci-dessous, par défaut), `block-start`, `inline-start`, ou `inline-end`. Les côtés en ligne miroir dans le texte de droite à gauche. |
| `align` | Alignement le long de l'ancre: `start` (par défaut), `center` ou `end`. |
| `offset` | Distance de l'ancre en nombre de pixels ou en longueur CSS, y compris une variable CSS. Par défaut à `var(--sf-space-1\/4)`. |
| `alignmentOffset` | Le long du bord de l'ancre. |
| `padding` | Espace depuis les bords de la vue. Par défaut, `var(--sf-space-1\/2)`. |
| `flip`, `shift` | Retournez vers l'autre côté si le panneau ne convient pas et déplacez-le dans la fenêtre. Les deux sont activés par défaut. |
| `matchWidth` | Associer la largeur du panneau à la largeur de l'ancrage. |
| `fitHeight` | Limiter la hauteur du panneau à l'espace de vue disponible. Activé par défaut. |
| `autoUpdate` | Changements de taille et de défilement du suivi. Activé par défaut. |
| `topLayer` | Déplacez le panneau vers le calque supérieur de la page. Activé par défaut. |
| `onPosition({side, placement, x, y})` | Appelé après chaque calcul de poste. |

`anchor` renvoie `{update(), stop(), side}`. Tandis qu'il est ancré, l'attribut `data-sf-side` identifie son côté courant. `stop()` restaure des styles modifiés par le positionnement et retire le panneau du calque supérieur.

Utilisez `resolveLength(value, context)` pour convertir une longueur CSS en pixels. `logicalSide` et `physicalPlacement` convertir entre les côtés logiques et le placement physique. L'implémentation `anchor` utilise `anchorReference`, `referenceRect` et `liftToTopLayer`.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Le panneau est ancré au bouton une fois. Faites glisser le framework pour le voir suivre le bouton, tournez-le au-dessus près du bas, et déplacez vers l'intérieur près du bord droit. Le panneau affiche le côté choisi par le dernier calcul. L'onglet JavaScript montre le seul appel `SF.Position.anchor`.

:::example {id="guide/functions/position" label="Positionner un panneau par rapport à une ancre" preview=sandbox log_console=true}
:::

## Cas particuliers

- Une ancre sans boîte de délimitation propre, telle qu'une `sf-button` avec `display: contents`, est mesurée à l'aide de son contenu rendu.
- `anchor` lance un `TypeError` si l'ancre n'est pas un élément ou que le panneau n'est pas un élément HTML. Un côté inconnu ou un alignement provoque le rejet de `update()` avec un `TypeError`.
- Le positionnement respecte les limites de hauteur et de largeur du panneau CSS. Il peut les réduire davantage pour s'adapter au viseur.

## Voir aussi

- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) explique le calque supérieur et l'ordre du panneau.
- [Popover](/fr/smart/overlays/popover/) fournit un panneau ancré prêt à l’emploi.
