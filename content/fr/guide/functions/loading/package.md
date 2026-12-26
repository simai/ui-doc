---
title: "API d’un ensemble de composants"
description: "Accédez aux fonctions exportées par les ensembles pro, view, chat, mail, editor, effects et chart avec SF.package."
---

# API d’un ensemble de composants

Les ensembles de composants (pro, vue, chat, mail, éditeur, effets et graphique) sont ajoutés à une page distincte de SIMAI Framework. Chaque ensemble peut exporter des fonctions pour les scripts de page. `SF.package('<set>')` renvoie une promesse pour l'objet enregistré par l'ensemble. Voir la documentation de l'ensemble pour ses fonctions et paramètres.

## Utilisation

```js
const effects = await SF.package('effects');
```

| Paramètre | Objet |
|:---|:---|
| `name` | Le nom défini tel qu'il est déclaré dans l'attribut Core du script `data-sf-sets` ou dans `SF_BOOT_CONFIG.packages`. |

La promesse se résout aux fonctions exportées par l’ensemble, fournies par son bundle via `SF.RuleLoader.registerPackage(name, {exports})`. Si le code de l’ensemble n'a pas encore été chargé, Loader charge son élément API.

## Disponibilité

Core expose `SF.package` dès que `core.js` est lancé. Un appel fait avant que Loader ne commence à l'attendre.

## Exemple

Le premier bouton demande l'ensemble `pro`, que cette page déclare. Le second demande `chart`, ce qu'il ne fait pas. Le journal montre les premières exportations de l'ensemble et l'erreur pour l'ensemble non déclaré.

:::example {id="guide/functions/package" label="API d’un ensemble de composants" preview=sandbox log_console=true}
:::

Déclarez un ensemble sur le script Core :

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## Cas particuliers

- Si la page ne déclare pas l'ensemble, la promesse est rejetée avec une erreur montrant la déclaration à ajouter: `data-sf-sets="<set>"` sur le script Core ou `SF_BOOT_CONFIG.packages.<set> = true`.
- Si un ensemble déclaré ne fournit pas d'exportation dans les dix secondes, la promesse est rejetée avec `gave no exports within 10000 ms`.

## Voir aussi

- [Connexion d'un ensemble de composants](/fr/sets/connect/) couvre les déclarations, les versions et les URLs définies.
- [Ensembles de composants](/fr/sets/) énumère les ensembles disponibles et leur documentation.
