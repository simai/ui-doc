---
title: "Position de lecture"
description: "Conservez la position de lecture dans un flux, un journal ou une conversation avec SF.readingPosition et détectez la proximité d’un bord de défilement."
---

# Position de lecture

Un flux, un journal ou une conversation peut charger l'historique au-dessus du lecteur et recevoir de nouvelles entrées ci-dessous. `SF.readingPosition` maintient le contenu en place. Il permet à une colonne de suivre de nouvelles entrées lorsque le lecteur était déjà en bas et demander un autre lot près d'un bord. [Alimentation](/fr/smart/content/list-feed/) et [Liste](/fr/smart/content/list/) utilisent ce comportement.

## Utilisation

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // historique ci-dessus, position de lecture actuelle préservée
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // suivez la nouvelle entrée seulement si déjà en bas
```

| Membre | Comportement |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | Crée un contrôleur pour une région de défilement. `nearEnd` est la distance en pixels qui compte toujours comme étant en bas (par défaut 96). `nearStart` est la distance depuis le haut (par défaut 240) à laquelle appeler `onStart`. |
| `watchEdge(sentinel, callback, {root, margin})` | Regardez un marqueur au bord et appelle `callback` lorsqu'il vient dans `margin` (par défaut `200px`). Retourne une fonction qui arrête l'observation. |
| `scrollerOf(node)` | Retourne l'ancêtre de défilement vertical le plus proche, ou `null` si la page elle-même défile. Passez le résultat en `root`. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | Par défaut de 96, 240 et `'200px'`, respectivement. |

Sur le contrôleur, `atEnd()` et `atStart()` indiquent si la lecture approche d’un bord. Utilisez `keep(mutate)` pour modifier le contenu en préservant la position visible. Appelez `toEnd({instant, settle, then})` pour défiler jusqu’au dernier élément à la prochaine image ; le déplacement est animé sauf si `instant` le désactive. Appelez `check()` lors du défilement. Utilisez `hold()` et `release()` pour suspendre et réactiver les notifications de début de liste. La propriété `element` contient la zone défilante et peut être réaffectée.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Dans la colonne de message, ajoutez une nouvelle entrée en bas. Si vous avez défilé vers le haut, votre position de lecture reste la même. Ajoutez l'historique en haut à pré-entrées tout en gardant le contenu courant en vue. Faites défiler près du haut pour voir `onStart` dans le journal.

:::example {id="guide/functions/reading-position" label="Position de lecture" preview=sandbox log_console=true}
:::

## Cas particuliers

- Une colonne qui n'a pas encore rendu compte comme étant à la fin.
- `toEnd` défile sans problème sauf si l'utilisateur a activé `prefers-reduced-motion: reduce`, auquel cas il saute immédiatement.
- Après avoir remplacé une colonne, `toEnd({settle: true})` tient `onStart` pour un cadre de sorte qu'une position temporaire en haut ne demande pas d'historique plus ancien.
- Chaque appel vers `check()` près du départ invoque `onStart`. L'appelant vérifie si une demande est déjà en vol.
- Sans `IntersectionObserver`, `watchEdge` reste sans effet. Conservez un bouton « Afficher plus » accessible.

## Voir aussi

- [Alimentation](/fr/smart/content/list-feed/) fournit un flux avec chargement supplémentaire.
- [Liste](/fr/smart/content/list/) préserve la place du lecteur pendant les mises à jour.
