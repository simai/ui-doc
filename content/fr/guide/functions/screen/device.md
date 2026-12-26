---
title: "Disposition et type de pointeur"
description: "Déterminez la disposition à partir de l’espace disponible, distinguez les pointeurs fins et grossiers et filtrez les éléments selon leur réglage devices avec SF.device."
---

# Disposition et type de pointeur

`SF.device` répond à deux questions distinctes de la [lignes directrices pour l'écran tactile](/fr/guide/size-and-type/touch-screens/). Quel **layout** utilise le composant, `phone` ou `desktop` ? Quel **pointeur** la page a-t-elle, `coarse` (touche sans souris) ou `fine` ? Les composants peuvent également utiliser cette API pour filtrer les éléments marqués avec `devices`.

## Utilisation

```js
SF.device.layoutOf(element);          // 'phone' lorsque l'élément a moins de 600 px d'espace, sinon 'desktop'
SF.device.pointer();                  // 'coarse' ou 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // des éléments visibles sur les téléphones
SF.device.markDevices(items, {nowrap: ['desktop']});       // Points d'arrêt des composants personnalisés
```

| Membre | Comportement |
|:---|:---|
| `PHONE_BELOW` | `600`. Un composant utilise la disposition `phone` lorsque sa largeur disponible est en dessous de ce seuil en pixels. |
| `LAYOUTS` | Les noms de mise en page, `['phone', 'desktop']`. |
| `COARSE_QUERY` | La requête médiatique `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | Pour un élément, utilise la largeur disponible. Pour un nombre, utilise cette largeur. Retourne une chaîne explicite `phone` ou `desktop` inchangée. |
| `layoutOfWidth(width)` | Retourne la mise en page pour une largeur. Une largeur zéro ou manquante, comme pour un élément avant mise en page, donne `desktop`. |
| `layoutPlace(element)` | Retourne l'élément lui-même ou son ancêtre le plus proche avec `container-type`, y compris à travers une racine d'ombre. Retourne `null` pour la page. |
| `watchLayout(element, callback)` | Appelle `callback(layout)` lorsque la mise en page change, sans appel initial. Retourne une fonction `stop()`. |
| `pointer()` | Retourne `'coarse'` lorsque `COARSE_QUERY` correspond et `'fine'` autrement. |
| `watchPointer(callback)` | Appels `callback(pointer)` sur les changements de pointeur. Retourne `stop()`. |
| `devicesOf(item)` | Retourne les mises en page de l'élément depuis son tableau `devices` ou sa chaîne séparée de l'espace, ignorant des noms inconnus. Retourne `null` pour un élément visible partout. |
| `inLayout(item, layout)` | Renvoie si l'élément est visible dans la mise en page. |
| `itemsInLayout(items, layout, {options})` | Retourne des éléments visibles, filtrant `items` niché ainsi. Avec `options: true`, filtre également `options`. Préserve les éléments d'entrée. |
| `markDevices(items, marks)` | Applique le composant par défaut, comme `{id: ['desktop']}`, d'un objet ou `Map` à des éléments sans leur propre `devices`. Inclut des éléments nichés. Les paramètres fournis par l'auteur ont priorité. Retourne de nouveaux éléments. |

## Disponibilité

Disponible depuis Core dès que `core.js` est lancé. Les sorties avant que `core.runtime` 1.69.0 ne manquent de cet objet. Vérifiez `window.SF?.device` lorsqu'il supporte les versions précédentes.

## Exemple

Les boutons permettent de choisir une largeur de 320, 480 ou 720 pixels. Lorsque la largeur réelle du conteneur atteint 600 pixels, la disposition passe de `phone` à `desktop`. Sur un appareil tactile sans souris, l’indicateur de pointeur affiche `coarse`.

:::example {id="guide/functions/device" label="Mise en page et pointeur" preview=sandbox log_console=true}
:::

## Cas particuliers

- Un composant dans une barre latérale étroite utilise la mise en page `phone` même sur une large page.
- Un hôte qui connaît déjà sa mise en page peut passer le nom de mise en page directement, comme l'attribut `device` le fait dans [Paramètres](/fr/smart/navigation/settings/#téléphone-et-ordinateur).
- Le module est apatride. Une copie livrée avec un ensemble de composants produit le même résultat que Core.

## Voir aussi

- [Écrans tactiles](/fr/guide/size-and-type/touch-screens/) explique les lignes directrices de mise en page et d'entrée.
- [Appui prolongé](/fr/guide/functions/screen/long-press/) couvre `SF.longPress`.
- [Seuils de largeur](/fr/guide/functions/screen/breakpoints/) expose les seuils de largeur de la vue aux scripts.
