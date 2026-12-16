---
title: "Chargement à la demande"
description: "Utilisez SF.Loader pour charger une balise absente du balisage, attendre un composant à classes ou observer l’apparition de composants dans une zone."
---

# Chargement à la demande

Loader trouve des composants dans le balisage de page et charge automatiquement leur code. Utilisez `SF.Loader` pour précharger un élément que vous insérerez ultérieurement, comme un menu ou un éditeur de dialogue, et découvrez les balises chargées. Il peut également retourner un composant enregistré basé sur la classe et regarder une région où un élément rend de nouveaux contenus.

## Utilisation

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* classe de composants ou objet */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| Membre | Comportement |
|:---|:---|
| `ensure(tags, {timeout})` | Charge les éléments nommés dans une chaîne ou un tableau. Un nom court comme `input-date` signifie `sf-input-date`. Renvoie `{ready, missing}`, liste des balises définies et non définies. Le délai par défaut est de 3 000 millisecondes. Utilisez `Infinity` pour attendre indéfiniment. La promesse est toujours résolue. Les balises déjà définies ne nécessitent aucun travail supplémentaire. |
| `ready(name, callback)` | Appelez `callback` avec une classe de composants ou d'objets une fois enregistré, ou immédiatement si déjà enregistré. Utilisez son nom de registre ( `Inputs`, `Toast`), qui peut différer du nom d'objet ( `SF.Input`). Cet appel ne commence pas le chargement. |
| `ensurePlugin(name)` | Charge une règle de composant ou d'utilitaire par nom comme si sa classe était apparue dans le balisage. Retourne `false` si la règle n'existe pas. |
| `watch(root)` | Dit à Loader de scanner une région où un élément rend le contenu, comme un panneau ou une boîte de dialogue à la fin de `body`. Loader continue de charger les composants ajoutés là. Retourne une fonction qui arrête de regarder la région. |
| `unwatch(root)` | Arrête de regarder une région enregistrée avec `watch`. |
| `preloadIcons(entries)` | Ajoute des icônes à la première requête de police d'icône lorsque le composant découvre leurs noms uniquement à l'exécution. Voir [Icônes](/fr/components/content/icons/#javascript). |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | Lisez et modifiez le [thème de la page](/fr/guide/functions/actions/theme/). |
| `clearCache()` | Efface les listes de règles sauvegardées dans le navigateur. Loader les reconstruit sur le chargement de la page suivante. |
| `smartPath`, `minified` | L'URL du répertoire des composants intelligents de distribution et un drapeau indiquant des fichiers minifiés. |

`registerComponent` et `ensureSmartElementLoaded` sont utilisés à l'interne par les composants et Loader.

## Disponibilité

`SF.Loader` est disponible après que Loader démarre et expédie `sf-loader-init`. Utilisez [`await SF.ready`](/fr/guide/functions/loading/ready/) pour attendre.

## Exemple

Le bouton demande un champ de quantité manquant dans le balisage et une étiquette qui n'existe pas. Le journal montre quelle étiquette a été définie et le champ de quantité apparaît sous le bouton.

:::example {id="guide/functions/loader" label="Chargement à la demande" preview=sandbox log_console=true}
:::

## Cas particuliers

- `ensure` liste les balises sans règle ou un délai expiré dans `missing`. Rendre les composants disponibles et fournir un retour pour le reste.
- Loader charge automatiquement des éléments déjà dans le balisage. Voir [Attendre la définition d’un élément](/fr/guide/functions/loading/when-defined/) pour attendre leurs définitions.
- Un élément rendu plus tard dans une autre région de composant peut rester indéfini sauf si vous appelez `watch`. Loader scanne la page, qui n'inclut pas automatiquement chaque composant rendu contenu.

## Voir aussi

- [Comment fonctionne Loader](/fr/guide/connection/loader/) explique les règles de chargement, les dépendances et le cachement.
- [Créer un élément](/fr/guide/functions/loading/create/) montre comment créer un élément et l'attendre.
