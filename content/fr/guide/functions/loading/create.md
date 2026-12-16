---
title: "Créer un élément"
description: "Créez un élément par son nom avec SF.create ou SF.createAsync en précisant ses attributs, ses gestionnaires d’événements et son contenu enfant."
---

# Créer un élément

Utilisez `SF.create` lorsqu'un script a besoin de construire un élément, comme un bouton dans une ligne de table ou un champ dans une boîte de dialogue. Dans un appel, vous pouvez fournir un nom de tag court, attributs, gestionnaires d'événements et enfants. `SF.createAsync` charge également le code de composant et attend la définition de tag.

## Utilisation

```js
const button = SF.create('button', {
  text: 'Enregistrer',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'Nouveau'});
list.append(tag);
```

| Paramètre | Comportement |
|:---|:---|
| `name` | Un nom de framework court ( `button` pour `sf-button`) ou le nom complet d’une balise du paquet. Un ancien nom pour une balise renommée crée un élément avec son nom actuel. Un nom vide soulève `SF.create(name, params): name is required`. |
| Clés `params` | Chaque clé fournit un attribut. `appearanceKind` devient `appearance-kind`, et `className` devient `class`. Une valeur de `true` définit un attribut vide. Les valeurs de `false`, `null`, ou `undefined` omettent. Les arrays sont joints avec des espaces. Un objet `style` devient une chaîne de style en ligne. |
| `onName` avec une fonction | Enregistre un gestionnaire d'événements. Par exemple, `onClick` écoute `click`, et `onSfTabsChange` écoute `sf-tabs-change`. |
| `attrs`, `attributes` | Fournissez les mêmes attributs dans un objet séparé. |
| `dataset` | Définit les attributs `data-*`. Par exemple, `{rowId: 7}` définit `data-row-id="7"`. |
| `children` | Noeuds et chaînes à insérer à l'intérieur de l'élément. Les tableaux nichés sont aplatis. |
| `html`, `textContent` | Contenu en chaîne, interprété comme un balisage pour `html` ou comme un texte simple pour `textContent`. |

`SF.create` retourne immédiatement l'élément. `SF.createAsync` renvoie une promesse qui se résout à l'élément une fois sa balise définie. Votre script insère l'élément dans la page.

## Disponibilité

`SF.create` et `SF.createAsync` sont disponibles après `sf-loader-init`. Attendez Loader avec [`await SF.ready`](/fr/guide/functions/loading/ready/).

## Exemple

Le bouton crée un champ de quantité à travers `SF.createAsync` et l'ajoute à une ligne. Le journal montre la balise et si elle a été définie au moment de l'insertion.

:::example {id="guide/functions/create" label="Créer un élément" preview=sandbox log_console=true}
:::

## Cas particuliers

- `SF.create` crée l'élément sans code de chargement. Une nouvelle balise composants reste indéfinie jusqu'à ce que Loader le découvre. Utilisez `SF.createAsync` si vous avez besoin d'un élément défini immédiatement.
- Attributs tiennent des chaînes. Assigner un objet ou un tableau de données à une propriété d'élément après la création.
- `html` insère le balisage tel qu'il est fourni. Assainissez le contenu d'une source externe d'abord avec [`SF.sanitizeHtml`](/fr/guide/functions/text/sanitize-html/).

## Voir aussi

- [Attendre la définition d’un élément](/fr/guide/functions/loading/when-defined/) attend une balise déjà dans le balisage.
- [Chargement à la demande](/fr/guide/functions/loading/loader/) charge le code sans créer d'élément.
