---
title: "Charger la base des composants intelligents"
description: "Chargez la base commune avec SF.loadSmartBase ou attendez SF.smartBaseReady sur une page sans composant intelligent."
---

# Charger la base des composants intelligents

Tous les composants intelligents d'une page partagent une base qui fournit la classe de base, les modèles et la langue de la page. Normalement, le premier élément intelligent le charge. Si un script de projet a besoin de la base plus tôt, par exemple pour définir son propre composant, appelez `SF.loadSmartBase()`. `SF.smartBaseReady` se résout une fois la base disponible, mais il a été chargé.

## Utilisation

```js
const smart = await SF.loadSmartBase();   // même que SF.smart
const same = await SF.smartBaseReady;      // la base, peu importe comment elle a été chargée
```

| Membre | Comportement |
|:---|:---|
| `SF.loadSmartBase()` | Charge la base si nécessaire et renvoie `SF.smart`. Les appels ultérieurs réutilisent la base chargée. |
| `SF.smartBaseReady` | Renvoie `SF.smart` lorsqu'un composant Smart ou `SF.loadSmartBase()` charge la base. La promesse elle-même ne commence pas à le charger. |

## Disponibilité

Les deux API sont disponibles après `sf-loader-init`. La base elle-même est disponible une fois chargée. Attendez Loader avec [`await SF.ready`](/fr/guide/functions/loading/ready/).

## Exemple

Le bouton charge la base et montre ses membres. Les deux appels se terminent vers le même objet `SF.smart`.

:::example {id="guide/functions/smart-base" label="Charger la base" preview=sandbox log_console=true}
:::

## Cas particuliers

- Sur une page sans éléments intelligents, `SF.smartBaseReady` reste pendant jusqu'à ce que quelque chose appelle `SF.loadSmartBase()`.
- Si le chargement échoue, `SF.loadSmartBase()` renvoie `null` et enregistre l'avertissement `smart base load failed`. Vérifiez le résultat avant d'utiliser `extends`.
- Lorsque la base se charge, `window` reçoit `sf-smart-base-ready` une fois par page. Utilisez la promesse si votre script peut être exécuté après cet événement.

## Voir aussi

- [Définir un composant intelligent](/fr/guide/functions/loading/smart/) décrit les membres de `SF.smart` et comment écrire un composant.
- [Chargement et durée d'exécution partagée](/fr/guide/smart-components/runtime/) explique comment les composants partagent la base.
