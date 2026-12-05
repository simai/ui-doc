---
title: "Préférences d’affichage"
description: "Enregistrez l’ordre et la largeur des colonnes, le tri, la taille des pages et les autres préférences d’affichage dans le navigateur ou dans le compte de l’utilisateur sur le serveur."
---

# Préférences d’affichage

SIMAI Framework utilise un stockage commun, `SF.Preferences`, pour les préférences de **vue** : ordre, largeur, masquage ou épinglage des colonnes, tri, taille des pages et largeur d’un panneau. Sans serveur, ces réglages restent dans le navigateur. Un site qui gère des réglages par utilisateur, comme Larena, peut les conserver sur le serveur et les appliquer avant le premier rendu. Les colonnes adoptent ainsi la disposition choisie dès leur apparition.

## Qu'est-ce qui compte comme une préférence de vue?

- Les **préférences d’affichage** comprennent la disposition, l’ordre, la taille, la visibilité, le tri, la densité et l’état replié. Stockez-les dans `SF.Preferences`.
- **Les valeurs des données et des filtres** sont stockées séparément. Un ensemble de filtres sauvegardés est une vue nommée que les utilisateurs peuvent partager.

## Clé et valeur

Utilisez une touche du formulaire `<component>/<instance>`, comme `sf-table/cms.solutions` ou `sf-resizer/menu`. L'instance est un nom stable pour la collection, menu ou autre élément affiché. Passez-le par un attribut de composant, comme `preferences-key` sur une table ou `storage-key` sur une [réversisseur](/fr/smart/overlays/resizer/). Sans clé, le composant ne sauve aucune préférence. Ceci garde des tables d'exemple dans la documentation dans leur état initial.

Le composant possède la valeur, un objet JSON simple. Il ne lit que les champs qu'il reconnaît et laisse intacts les valeurs des versions de formats récents non supportés. Le composant déclare sa clé, sa version de format et ses champs dans `persistence.view_preference` dans le [manifeste](/fr/guide/smart-components/folder/). Voir [Champs de valeur](#champs-de-valeur) pour la liste. La table et ses données enclosant visualisent les deux champs d'écriture sous `sf-table/<instance>`. Dans un assemblage, une clé avec `"persist": "local"` stocke la vue utilisateur (voir [Historique et persistance](/fr/guide/smart-components/assemblies/#historique-et-persistance) ).

## Champs de valeur

Ces champs proviennent de `persistence.view_preference` dans les manifestes pour la version `ui-22467e65a6a9` et ses paquets. Cette référence est mise à jour avec les manifestes.

### `<sf-resizer>`

La clé est `sf-resizer/<storage-key>` et la version format est `v: 1`. Un . Oui dans la colonne de premier rendu signifie que le serveur peut inclure le champ dans le bloc `data-sf-preferences` page.

| Zone | Type | Écrivain | Premier rendu | Signification |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | Oui | Largeur du panneau, en pixels CSS, après déplacement de la poignée. À l’application de la valeur, la largeur reste comprise entre `min` et `max`. |
| `folded` | `boolean` | `sf-resizer` | Non | Indique si un panneau `collapsible` est effondré. Le panneau retourne à `width` lorsqu'il est élargi. |

### `<sf-view-table>`

La clé de l’instance est `sf-table/<preferences-key>`, la clé partagée est `sf-table/*` et la version du format est `v: 1`. « Oui » dans la colonne du premier rendu signifie que le serveur peut inclure le champ dans le bloc `data-sf-preferences` de la page.

| Zone | Type | Écrivain | Premier rendu | Signification |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Oui | La mise en page des colonnes indexée par clé de colonne : `visible` (Boolean), `width` (longueur CSS), `order` (numéro) et `pinned` (`start` ou `end`). Ces valeurs surpassent les paramètres de colonne de l'application. Les colonnes non énumérées conservent les paramètres de l'application. |
| `widths` | `object` | `sf-view-table` | Oui | Largeurs définies par glisser, indexées par la clé de colonne et stockées en `"<N>px"`. Avec `remember-widths`, une table peut enregistrer des largeurs sous sa propre clé même sans `preferences-key`. |
| `view` | `object` | `sf-view-table` | Oui | Aspect de la table : densité (`normal` ou `compact` pour toute la liste), rayures, lignes, `singleLine` et `stickyHead`. Une valeur `spacious` enregistrée avant 1.30.0 est lue comme `normal`. Les valeurs sous `sf-table/*` s'appliquent à toutes les tables utilisateur, avec des valeurs spécifiques à l'instance prenant priorité. |
| `sort` | `array` | `sf-view` | Oui | L'utilisateur trie l'ordre comme `[{key, direction}]`. La vue de données enclosing écrit et lit ce champ de sorte que sa première requête utilise l'ordre sauvegardé. |
| `pageSize` | `integer` | `sf-view` | Oui | La taille de la page sélectionnée par l'utilisateur. La vue de données écrit et la lit de sorte que sa première requête demande que beaucoup d'enregistrements. |

## Emplacements de stockage

| Emplacement | Utilisé | Comment ça marche |
|:---|:---|:---|
| Navigateur | Toujours | Stocké dans `localStorage` sous `sf-pref:<key>`. Il sert également de cache de premier rendu. |
| Compte utilisateur sur le serveur | Lorsque la page connecte un magasin hôte | Connectez-vous avec `SF.Preferences.useHost(adapter)`. Les valeurs fournies par l'hôte ont priorité sur les valeurs du navigateur. |

La copie du navigateur est partagée par tous ceux qui se connectent au site depuis ce navigateur. Sur les sites avec des préférences par utilisateur, inclure chaque clé que la page lit dans la page rendu par serveur. Utilisez `null` lorsque l'utilisateur n'a pas de valeur enregistrée (voir [Connecter un magasin hôte](#connecter-un-magasin-hôte) ). Sinon, la page peut afficher une mise en page utilisateur précédent ou restaurer une copie du navigateur ancienne après que l'utilisateur réinitialise la vue sur un autre appareil.

Les écrits du navigateur sont immédiats. Les écrits du serveur ont un délai de 400 ms par clé. Lorsque l'utilisateur quitte la page, les écrits en attente sont envoyés immédiatement. Les composants reçoivent également des valeurs mises à jour lorsqu'une préférence change dans un autre onglet.

Le contrat SIMAI Framework vérifie que les composants accèdent au stockage via l'API de préférence au lieu d'utiliser `localStorage` directement.

## Connecter un magasin hôte

`SF.Preferences` est disponible dès que `core.js` termine son exécution. Connectez le magasin hôte dans un script en ligne immédiatement après, avant que Loader charge des éléments intelligents :

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

L’adaptateur exige `save`. Les méthodes `remove` et `load` sont facultatives. `load(keys)` reçoit un tableau de clés et renvoie une promesse résolue avec un objet `{key: value}`. L’exemple encode chaque clé avec `encodeURIComponent` et sépare les clés par des virgules dans l’URL. Renvoyez `null` si l’utilisateur connecté ne possède aucune valeur enregistrée pour une clé. Omettre une clé de la réponse conserve la copie du navigateur. Utilisez `keepalive: true`, car les écritures en attente sont transmises depuis le gestionnaire `pagehide`. Sans cette option, le navigateur risque de les annuler à la fermeture de la page.

`save` reçoit seulement une clé et une valeur. La dernière écriture gagne. Si la promesse retournée par `save` ou `remove` rejette, `SF.Preferences` enregistre un avertissement sans réessayer. Si les utilisateurs modifient leurs préférences sur plusieurs appareils et perdent une matière d'écriture, implémenter la gestion des conflits dans l'adaptateur. Gardez la révision retournée par le serveur et envoyez-la avec la prochaine écriture, par exemple dans un en-tête `If-Match`. Si le serveur rejette l'écriture, lisez la valeur actuelle, fusionnez les modifications et écrivez de nouveau.

Pour appliquer une mise en page utilisateur même lors de leur première visite à partir d'un nouveau périphérique, incorporez leurs préférences dans la page. Le composant les lit avant sa première rendu :

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

Inclure chaque clé que la page lit. Si l'utilisateur n'a pas de valeur pour une clé, l'inclure avec `null`, comme avec `sf-tabs/vm-record` ci-dessus. Ceci permet d'effacer la copie du navigateur, y compris les mises en page enregistrées par un utilisateur précédent ou de réinitialiser sur un autre appareil.

Placez le bloc n'importe où dans la page avant que les composants soient connectés. Il est lu une fois, sur la première recherche de préférence.

Dans JavaScript, `SF.Preferences.preload(values)` fait la même chose. Les valeurs qui diffèrent de la copie du navigateur la remplacent et les abonnés reçoivent la mise à jour. Le tableau applique la nouvelle mise à jour sur les colonnes fournies par l'hôte. Toute colonne manquante de la préférence retourne à ses paramètres d'hôte.

## Préférences de lecture et d'écriture

| Méthode | Comportement |
|:---|:---|
| `read(key)` | Retourne immédiatement la valeur hôte si elle est fournie, sinon la valeur du navigateur. |
| `readMerged(...keys)` | Fusionne les valeurs champ par champ, du général au spécifique. Par exemple, `sf-table/*` fournit des préférences partagées sous `sf-table/<instance>`. |
| `write(key, value)` | Enregistre la vue. Si la valeur correspond déjà à la valeur stockée, saute à la fois l'écriture et la requête hôte. |
| `remove(key)` | Réinitialise la vue en la supprimant du navigateur et du serveur. |
| `subscribe(key, fn)` | Reçoit des mises à jour d'un autre onglet ou de l'hôte, et reçoit `null` après `remove(key)` sur la même page. Retourne une fonction de désabonnement. |
| `load(keys)` | Demandes de touches que l'hôte n'a pas encore fournies, par exemple lorsqu'un composant apparaît plus tard. |
| `flush()` | Envoie des écrits en attente immédiatement et ne renvoie rien. |

## Préférences de mise en page de la table et calque de port

Pour `<sf-view>`, deux places stocker la mise en page de la colonne :

- La **préférence** enregistrée sous `sf-table/<preferences-key>` contient les champs ci-dessus. La vue la lit avant sa première requête, qui inclut ainsi l’ordre de tri et la taille de page de l’utilisateur. Dès la première apparition des colonnes de données, la disposition enregistrée est appliquée. Le tri et la taille de page sont stockés uniquement ici.
- **Le calque personnel du port** est `data.column_settings.layers.personal` dans la réponse de l'application. Lorsque les colonnes changent, la vue envoie à l'application une intention `settings.save_personal` avec la révision de la couche. L'application vérifie la révision lors de l'enregistrement de la mise en page.

Un changement de colonne écrit aux deux endroits. À l'écran, la table commence par `data.columns` à partir de la réponse de l'application, y compris l'ordre, les largeurs et la visibilité. Il applique ensuite la préférence. La vue utilise la révision du calque de port pour écrire et ne applique pas les calques de port à la table elle-même.

Pour restaurer une mise en page sur les appareils, connecter un magasin hôte et inclure les valeurs dans `data-sf-preferences`, ou utiliser le calque personnel lors de la construction de `data.columns`. La réponse doit inclure le calque personnel et sa révision, ou au moins un `target` avec la révision. Sans elle, la vue n'envoie pas d'écritures de réglage de colonne. Voir [Modèles et paramètres de colonne](/fr/sets/view/table/#préréglages-et-paramètres-de-colonnes).

## Précédence

Pour chaque champ, les valeurs ultérieures surpassent celles précédentes :

1. Le composant par défaut.
2. Le serveur par défaut pour l'exemple, fourni dans les données de l'application. Pour une vue de données, c'est `data.columns` avec son ordre, ses largeurs et sa visibilité.
3. Les préférences de table partagées par l'utilisateur (`sf-table/*`), y compris la densité, l’alternance des couleurs de ligne et le retour à la ligne.
4. Les préférences de l'utilisateur pour cette instance (`sf-table/<instance>`).

## Réinitialiser une vue

Les composants qui persistent dans une vue offrent une réinitialisation à côté de leurs paramètres. Dans les paramètres de table, **Reset** supprime `columnSettings` et `widths` tout en gardant l'ordre de tri, la taille de page et `view`. Dans `<sf-view>`, il écrit également une disposition vide `{}` au calque personnel du port à l'aide de cette révision du calque. Pour réinitialiser une largeur du panneau, double-cliquez sur la poignée de redimensionnement.

L'appel `SF.Preferences.remove(key)` de la page supprime la valeur entière du navigateur et de l'hôte. Une table ouverte restaure immédiatement les colonnes de l'application. La vue des données ouvertes conserve son ordre de tri actif et la taille de la page jusqu'à rechargement. Pour réinitialiser immédiatement celles-ci, un bouton page-level **Reset table view** effectue les trois étapes :

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## Composants qui stockent les préférences de vue

- Le [réversisseur](/fr/smart/overlays/resizer/) stocke la largeur du panneau sous `sf-resizer/<storage-key>`.
- Le [vue des données](/fr/sets/view/table/) stocke la mise en page, l'ordre de tri et la taille de la page sous `sf-table/<preferences-key>`.
- Le composant [menu d'administration](/fr/sets/admin/admin-menu/) de Larena conserve son état replié et sa section ouverte sous `sf-admin-menu/main`. Les poignées de redimensionnement des colonnes de navigation du port stockent leurs largeurs sous `sf-resizer/admin-nav-first` et `sf-resizer/admin-nav-second`.

[onglets](/fr/smart/navigation/tabs/) avec `configurable` signale l'ordre des onglets et les onglets cachés par `sf-tabs-settings-change`. L'application les enregistre dans son propre magasin ou appelle `SF.Preferences.write('sf-tabs/<key>', {v: 1, order, hidden})`, puis les restaure avec `setSettings()`. Comme pour les tables et les panneaux, `v` est la version de format de valeur.

## Voir aussi

- [Assemblages](/fr/guide/smart-components/assemblies/#historique-et-persistance) décrit le drapeau `persist` sur les clés d'assemblage.
- [Données du serveur](/fr/guide/smart-components/data/) décrit les données fournies par l'application.
- [Règles d'interaction des composants](/fr/guide/standards/interaction-rules/) explique comment les composants partagent les préférences des utilisateurs par le biais de `SF.Preferences`.
