---
title: "Attendre que Loader soit prêt"
description: "Attendez le démarrage de Loader avec SF.ready ou exécutez une fonction lorsque Loader et le document sont tous deux prêts."
---

# Attendre que Loader soit prêt

`SF.ready` indique à un script de page que Loader a démarré et que ses API sont disponibles, y compris `SF.Loader`, `SF.create`, `SF.whenDefined`, et `SF.loadSmartBase`. Vous pouvez l'attendre comme une promesse ou lui passer une fonction de rappel. Les deux formes fonctionnent, que le script s’exécute avant ou après le démarrage de Loader.

## Utilisation

```js
const SF = await window.SF.ready;      // window.SF avec Loader en cours d'exécution
window.SF.ready((SF) => { /* … */ });  // appelez la fonction lorsque vous êtes prêt
```

| Formulaire | Comportement |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | Renvoie `window.SF` une fois que Loader expédie `sf-loader-init`. La promesse est toujours résolue. |
| `SF.ready(fn)` | Appelle `fn(window.SF)` une fois, après le démarrage de Loader et l'analyse du document. Si les deux conditions sont déjà remplies, la fonction de rappel s’exécute de manière synchrone. |
| `window.SF_ON_READY.push(fn)` | Met en attente la fonction de rappel d'un script qui s'exécute avant `core.js`. Il s'exécute au même point qu'une fonction de rappel `SF.ready`. |

## Disponibilité

Core expose `SF.ready` sur `window.SF` dès le lancement de `core.js`, avant le script de la page suivante. Chaque page dispose d'une instance. Le chargement de `core.js` à nouveau ou le chargement d'un paquet de composants conserve cette instance.

## Exemple

L'exemple vérifie l'état de préparation au chargement et quand vous cliquez sur le bouton. La deuxième vérification se termine immédiatement parce que Loader a déjà démarré.

:::example {id="guide/functions/ready" label="Attendre que Loader soit prêt" preview=sandbox log_console=true}
:::

Un script placé avant `core.js` peut mettre en attente sa fonction de rappel :

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## Cas particuliers

- Un écouteur enregistré après le lancement de `sf-loader-init` ratera l'événement. Utilisez `SF.ready` pour gérer l'ordre de démarrage.
- Les composants et la base de composants intelligents ont leurs propres contrôles de préparation. Utilisez [Attendre la définition d’un élément](/fr/guide/functions/loading/when-defined/) pour un composant ou [`SF.loadSmartBase()`](/fr/guide/functions/loading/smart-base/) pour la base.

## Voir aussi

- [Événements Loader](/fr/guide/connection/loader/#événements-du-chargeur) énumère les événements et l'ordre dans lequel les API apparaissent.
- [Chargement à la demande](/fr/guide/functions/loading/loader/) décrit l'API `SF.Loader`.
