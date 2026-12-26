---
title: "Libellés des composants"
description: "Déterminez la langue d’un nœud avec SF.pageLanguage et recherchez le libellé correspondant avec SF.pageText."
---

# Libellés des composants

Les étiquettes, les messages et les composants de projet doivent utiliser la même langue que les composants du framework à proximité. `SF.pageLanguage(node)` retourne la langue utilisée pour un nœud. `SF.pageText` recherche une chaîne dans le dictionnaire de composants, en tenant compte des surcharges enregistrées par `SF.language.register`.

## Utilisation

```js
const WORDS = {fr: {empty: 'Aucune entrée'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'fr' (pour un nœud dans une région de langue française)
SF.pageText(WORDS, 'empty', node);             // 'Aucune entrée'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // avec les mots enregistrés pour le panier
```

| Fonction | Valeur de retour |
|:---|:---|
| `SF.pageLanguage(node)` | La langue du nœud sans son code régional, comme `pt`. Vérifie le `[lang]` le plus proche sous `<html>`, la langue sélectionnée par `SF.language.use()`, puis `<html lang>`. Par défaut à `en`. |
| `SF.pageText(dictionary, key, node, component)` | La chaîne de caractères pour `key` dans la langue du noeud. Vérifie les chaînes enregistrées pour `component` (par défaut pour la balise du noeud), puis `dictionary`. Répète la recherche pour la langue sans la région, puis pour l'anglais. |

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Deux blocs avec différents attributs `lang` recherchent la même clé dans le même dictionnaire. Le bouton utilise `SF.language.register` pour remplacer le libellé d'une langue. Le bloc correspondant affiche le nouveau texte.

:::example {id="guide/functions/page-text" label="Libellés des composants" preview=sandbox log_console=true}
:::

## Cas particuliers

- Si la recherche ne trouve aucune traduction, elle retourne la clé elle-même.
- La recherche d'un langage traverse les limites du Shadow DOM. Un nœud à l'intérieur d'un composant Smart hérite de la langue de la région contenant l'élément.

## Voir aussi

- [Langue de la page](/fr/guide/functions/text/language/) couvre la sélection d'une langue et l'enregistrement des chaînes.
- [Langue d'interface](/fr/guide/size-and-type/language/) décrit l'ordre de recherche des chaînes.
