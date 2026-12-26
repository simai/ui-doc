---
title: "Attendre la définition d’un élément"
description: "Attendez la définition des éléments avec SF.whenDefined avant d’utiliser leurs propriétés et leurs méthodes."
---

# Attendre la définition d’un élément

Un composant Smart présent dans le balisage devient utilisable une fois que Loader a chargé son code et que la balise a été définie. `SF.whenDefined` attend que les propriétés et les méthodes de l’élément soient disponibles. Il accepte des noms de framework courts et des noms d'éléments complets et peut attendre plusieurs balises à la fois.

## Utilisation

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| Argument | Valeurs acceptées |
|:---|:---|
| Balises | Une chaîne, un tableau de chaînes ou plusieurs arguments de chaînes. Un nom court comme `input-date` renvoie `sf-input-date`. Un nom complet d'élément de paquet comme `shop-catalog` est utilisé tel quel si une règle de paquet le déclare. |

La promesse se résout à un tableau de noms complets de balises dans l'ordre des arguments, même pour une seule balise. Sans arguments, elle se résout immédiatement à un tableau vide.

## Disponibilité

Disponible aux côtés de `SF.Loader` après `sf-loader-init`. Attendez Loader avec [`await SF.ready`](/fr/guide/functions/loading/ready/).

## Exemple

Une carte d’indicateur est déjà dans le balisage. Une fois que Loader la charge, la promesse se termine et l'exemple lit la valeur de l'élément. Le deuxième bouton attend une balise absente. Après trois secondes, le journal montre que la promesse est toujours en attente.

:::example {id="guide/functions/when-defined" label="Attendre la définition d’un élément" preview=sandbox log_console=true}
:::

## Cas particuliers

- `SF.whenDefined` ne déclenche aucun chargement. Si une balise est absente et que rien ne la charge, la promesse reste pendante indéfiniment. Utilisez [`SF.Loader.ensure()`](/fr/guide/functions/loading/loader/) ou [`SF.createAsync()`](/fr/guide/functions/loading/create/) dans ce cas.
- La définition d’un élément peut précéder son rendu. Avant de lire ses dimensions ou son contenu, attendez également `await element.whenRendered()`. Voir [Attendre la définition de l'élément](/fr/guide/smart-components/page/#attendez-la-définition-de-l-élément).
- Pour un paquet dont les règles ne sont pas encore arrivées, la fonction attend sous les deux noms, tels que `shop-catalog` et `sf-shop-catalog`. La première définition résout l'attente.
- Pour une balise de projet sans règle de paquet, utilisez `customElements.whenDefined('project-greeting')`. Sans règle, `SF.whenDefined` interprète le nom comme une balise de framework.

## Voir aussi

- [Événements Loader](/fr/guide/connection/loader/#événements-du-chargeur) explique quand chaque API devient disponible.
- [Utilisation de composants intelligents sur une page](/fr/guide/smart-components/page/) couvre les propriétés des éléments, les méthodes et les événements.
