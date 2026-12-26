---
title: "Types des valeurs de route"
description: "Consultez les formes, les limites et les règles de validation des valeurs transmises par layout.scope."
---

# Types des valeurs de route

Une route `layout.scope` comporte une valeur typée de la sortie d'un composant à l'entrée d'un autre. Chaque type supporté a un schéma et un validateur. La validation retourne une copie immuable ou lance `TypeError` sans contraindre la valeur. Une route nécessite des types d'entrée et de sortie correspondants. Un défaut de correspondance produit `route_type_mismatch`.

## Nom du type

Utilisez un nom de type sans version comme `record-ids`, `record-removed` ou `collection-changed`. L’ancien nom avec version (par exemple `record-ids.v1`) désigne le même type. Il est accepté jusqu’au 1er décembre 2026 dans les manifestes de port, les descripteurs de fragments, les routes, `static sfPorts` et les effets des réponses de port. Le [journal des modifications](/fr/guide/connection/change-lifecycle/#journal-des-modifications) indique la date de retrait sous `value-types-without-version`. Les routes comparent les noms sans version : une sortie `record-ids` peut alimenter une entrée `record-ids.v1` et inversement. Ces règles sont définies par Composition Routing 1.1.0.

Les sorties `sf-table` et `<sf-page-host>` intégrées utilisent des étiquettes anciennes. Les itinéraires vers et depuis elles acceptent les deux formes. Les clés de `SF.Composition.VALUE_TYPES` utilisent également les étiquettes anciennes.

## Règles communes

- Le schéma de port manifeste (`distr/core/contracts/composition-port-manifest.v1.schema.json`) et le schéma de descripteur de fragments 1.2.0 (`distr/core/contracts/interface-fragment.v1.schema.json`) partagent le même ensemble de types. Les deux schémas acceptent les deux formes du nom. Dans le navigateur, `SF.Composition.VALUE_TYPES` expose un `summary`, `schema`, et `check(value)` pour chaque type.
- Une valeur JSON peut occuper jusqu'à 64 KiB. La validation rejette les valeurs plus grandes dans leur intégralité.
- Les valeurs d'objet acceptent uniquement les clés déclarées. Les clés supplémentaires et les clés manquantes sont deux clés nécessaires qui échouent.
- Un ID d'enregistrement doit être une chaîne non vide de 256 caractères sans caractères de contrôle, ou un entier sécurisé JavaScript. Une révision suit les mêmes règles mais limite les chaînes à 128 caractères.
- Un nom de collection est une chaîne non vide de 128 caractères sans caractères de contrôle.
- Un identifiant court (`reason` ou `key` pour un compteur) commence par une lettre latine minuscule, suivie d’au plus 127 lettres minuscules, chiffres, points, tirets bas, deux-points ou traits d’union. Exemples : `created` et `requests.new`.

## Valeurs dans un composant composite

Utilisez ces types pour connecter des parties d'un seul flux de travail, comme passer des lignes sélectionnées d'une table comme contexte pour une autre.

| Type | Valeur | Inputs rejetés |
|:---|:---|:---|
| `record-ids` | Un tableau commandé pouvant atteindre 1000 ID d'enregistrement unique. Un tableau vide signifie que rien n'est sélectionné. | Non-réservoir, plus de 1 000 éléments, ID non valide ou ID en double |
| `record-id` | Un ID d'enregistrement, ou `null` sans enregistrement | Identifiant non valide |
| `text` | Texte simple jusqu'à 2 000 caractères. Ne le traitez que comme texte, jamais comme markup ou comme langage de requête. | Non-chaîne ou plus de 2000 caractères |
| `boolean` | Exactement `true` ou `false` | Tout autre, y compris `0`, `1` et `"true"` |

## Valeurs des pages

Ces types passent entre [fragments d'interface](/fr/guide/layouts/building/interface-fragments/) sur une page. Chacun identifie **ce qui a changé et où**. Un fragment recevant `record-changed` récupère l'enregistrement par son propre port hôte, avec ses propres permissions.

| Type | Forme de la valeur | Signification |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | Un enregistrement de collection a changé et a maintenant la révision spécifiée. Optionnel `fields` liste jusqu'à 256 clés uniques pour les champs modifiés. |
| `record-removed` | `{collection, id}` | Un dossier a été retiré de la collection. |
| `collection-changed` | `{collection, reason}` | La liste doit être rechargée après un changement de collection. L'identificateur `reason` peut décrire un changement comme `created`, `imported`, `reordered`, ou `settings`. |
| `files-moved` | `{ids, from, to}` | Les fichiers déplacés entre les dossiers. Fournissez 1 à 1 000 ID uniques. Les valeurs `from` et `to` identifient les dossiers, avec `null` pour la racine. |
| `counter` | `{key, value}` | Un compteur nommé a été changé. Le `key` est un identifiant tel que `notifications` ou `requests.new`. Le `value` est un entier non négatif. |
| `navigation` | `{url, region}` | Naviguez sur un chemin sur le même site (`url`) dans le `region` nommé . |
| `preference-changed` | `{key}` | L'utilisateur a changé de préférence de vue. Ne fournit que sa clé `SF.Preferences`, comme `sf-table/<key>`, `sf-table/*`, ou `sf-admin-menu/main`. |

Les règles de validation comprennent :

- `record-changed` rejette une `revision` manquante, une clé supplémentaire comme `values`, un nom de collection vide, ou des duplicates dans `fields`.
- `record-removed` nécessite un `id` non-null .
- `collection-changed` nécessite un identifiant `reason` valide. Par exemple, `Created!` n'est pas valide.
- `files-moved` rejette vide ou duplicate `ids` et toute valeur de dossier autre qu'un ID ou `null`.
- `counter` rejette les valeurs négatives ou fractionnelles et les caractères majuscules dans `key`.
- `navigation` accepte un chemin pouvant atteindre 2 048 caractères en commençant par une seule barre. Les URL externes (`https://…`), les références réseau (`//…`), et les URL `javascript:` sont invalides. Le nom de la région commence par une lettre latin minuscule suivie de 31 lettres minuscules, chiffres ou traits d'hyphène.
- `preference-changed` rejette une clé vide, une clé contenant des espaces ou un champ `value` supplémentaire. La clé peut contenir jusqu'à 256 caractères.

## Valider une valeur

`SF.Composition.checkPortValue(type, value)` applique la même validation que `sf-composition-scope` avant la livraison. Il retourne une copie gelée ou lance `TypeError`. Sur le serveur, importer la même fonction de `distr/core/js/composition/index.mjs`.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // vrai

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: URL sur un autre site
}
```

Un composant envoie une valeur par `sf-port-output` avec `detail: {port, value}` et en reçoit une par `sfPortInput(port, value, meta)`. Déclarez les ports et leurs types dans `static sfPorts = {outputs, inputs}`. L'élément `sf-composition-scope` valide la valeur par rapport au type de sortie. Si la validation échoue, il retient la valeur et place la route dans un état d'erreur.

## Voir aussi

- [Rôles et liens](/fr/guide/smart-components/assemblies/#rôles-et-liens) couvre les itinéraires `layout.scope`.
- [Fragments d’interface](/fr/guide/layouts/building/interface-fragments/) décrit les descripteurs de fragments, les entrées et les sorties.
- [Norme relative aux fragments d'interface](/fr/guide/standards/map/#fragment-d-interface-simai-interface-fragment) liste les exigences pour `simai.interface-fragment`.
- [Diagnostic](/fr/guide/layouts/reference/diagnostics/) couvre les codes d'erreur de validation de document.
