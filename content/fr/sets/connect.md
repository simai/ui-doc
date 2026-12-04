---
title: "Charger un kit"
description: "L’attribut data-sf-sets du script principal de SIMAI Framework permet de charger un ou plusieurs kits. Découvrez comment fixer leur version ou les servir depuis votre propre serveur."
---

# Charger un kit

Ajoutez l’attribut `data-sf-sets` au script du noyau et indiquez le nom du kit. Le chargeur sélectionne une version compatible et charge uniquement les composants du kit utilisés sur la page.

Le chargeur prend en charge `data-sf-sets` depuis SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0).

## Charger un kit en une ligne

Cet exemple charge le kit d’effets avec SIMAI Framework `5.20261128.1600` et affiche un effet sur la page :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

Remplacez `5.20261128.1600` par la version de `@simai-studio/ui` fixée dans votre projet (voir [Versions](/fr/guide/connection/versions/)). Elle doit être au moins égale à `5.20261103.2154`. Le chargeur consulte le catalogue commun et sélectionne la version la plus récente du kit compatible avec votre framework. Dans cet exemple, il trouve la version 1.0.0 du kit `effects` et la télécharge depuis jsDelivr.

## Fixer la version du kit

Ajoutez `@` suivi de la version pour que la page charge toujours la même version :

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

Le chargeur utilise alors directement le paquet npm `@simai-studio/effects@1.0.0` et peut se passer du catalogue. En production, cette méthode vous permet de choisir quand changer de version.

## Charger plusieurs kits

Séparez les noms des kits par une espace. Vous pouvez fixer une version différente pour chacun :

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

Si un kit en requiert un autre, déclarez les deux sur la page. Par exemple, le chat affiche les conversations avec des composants du kit `view`. Le chargeur ne résout pas automatiquement cette dépendance.

## Héberger le kit à une autre adresse

Pour servir le kit depuis votre propre serveur ou une copie locale, définissez son adresse dans `SF_BOOT_CONFIG` avant de charger le script du noyau :

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

Les entrées de `SF_BOOT_CONFIG.packages` acceptent les formes suivantes :

| Entrée | Effet |
|:---|:---|
| `effects: true` | Sélectionne une version dans le catalogue, comme `data-sf-sets="effects"` |
| `effects: '1.0.0'` | Charge cette version du paquet npm sans consulter le catalogue |
| `effects: '/assets/sets/effects/dist/smart'` | Charge le kit depuis cette adresse |

Si le kit figure à la fois dans `SF_BOOT_CONFIG` et dans `data-sf-sets`, la configuration de `SF_BOOT_CONFIG` est prioritaire.

## Résoudre un problème de chargement

Lorsqu’un kit échoue à se charger, les autres composants de la page continuent de fonctionner. Le chargeur écrit un avertissement dans la console du navigateur.

| Situation | Comportement |
|:---|:---|
| La page ne déclare pas le kit | Ses balises restent des éléments personnalisés non définis. `SF.package('effects')` renvoie une erreur et indique la ligne à ajouter. |
| Le kit ne figure pas dans le catalogue ou aucune version n’est compatible | Le chargeur indique la cause et ignore les composants du kit. Vous pouvez fixer une version ou fournir votre propre adresse. |
| `data-sf-sets` contient un nom de kit invalide | Le chargeur ignore ce nom et affiche un avertissement. |
| Les fichiers du kit sont inaccessibles | Le chargeur signale l’adresse en cause et laisse les composants du kit non chargés. |
| Une dépendance du kit manque sur la page | En mode débogage (`?sf-debug`), le chargeur indique le kit manquant. |
