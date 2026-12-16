---
title: "Fragments d’interface"
description: "Un fragment d’interface est un composant Smart composite placé dans une zone nommée. Son descripteur définit ses zones, ses ports, les droits requis, ses clés d’URL et son budget."
---

# Fragments d’interface

Assemblez une page d’application à partir de **fragments**, par exemple une liste de fichiers, une arborescence de dossiers, un compteur de notifications ou une fiche. Chaque fragment est un composant Smart composite placé dans une zone nommée telle que `content`. Il communique avec l’application via un seul port de l’hôte et avec les composants voisins via les ports de composition publiés. Un fragment d’interface remplit un rôle distinct de celui d’une page, d’un modèle, d’une inclusion côté serveur dotée de comportements ou d’un [Fragment de recettes](/fr/guide/layouts/building/recipe-templates-and-variants/#terminologie-des-recettes) réutilisé dans un plan de construction. La norme des fragments d’interface est [`simai.interface-fragment`](/fr/guide/standards/map/#fragment-d-interface-simai-interface-fragment) 1.0.2.

## Comment les fragments communiquent

Les fragments fonctionnent de manière indépendante :

- Un fragment n'appelle jamais les méthodes d'un autre fragment, accède à son port hôte, ou le cherche dans le DOM.
- Un fragment envoie des valeurs par ses sorties publiées et reçoit des valeurs par ses entrées déclarées.
- La page définit un `layout.scope`. Ses fragments servent comme endpoints, et la page déclare les routes entre leurs ports.
- Chaque route relie deux endpoints existants avec [types de valeur](/fr/guide/layouts/reference/value-types/) correspondant .

Une valeur routee identifie ce qui a changé et où. Le fragment receveur charge ses propres données. Par exemple, une liste de fichiers émet `files-moved` avec des ID de fichiers et des informations de dossiers. L'arborescence des dossiers reçoit la valeur et recharge les dossiers pertinents par son propre port hôte, en utilisant ses propres permissions. Les effets rapportés par l'application atteignent les fragments par le même mécanisme de routage via le [hôte de la page](#page-hôte).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## Page hôte

Dans sa réponse au port, l'application peut signaler **effets** (`effects`) décrivant ce qui a été changé par une intention. Déplacer des fichiers, par exemple, peut affecter la liste de fichiers, l'arborescence de dossiers et le compteur. L'élément `<sf-page-host>` publie ces effets. C'est un endpoint `layout.scope` avec seulement des sorties, un pour chaque type de valeur de page. Chaque sortie utilise le nom de type sans numéro de version: `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation`, ou `preference-changed`. Les routes de la page livrent les effets aux fragments.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "de": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "à": {"endpoint": "files", "port": "changed", "value": "collection-changed"} }]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

L'exemple montre le balisage que le serveur rendrait normalement à partir d'un document de composition. Le `<sf-page-host>` est caché et n'a pas d'entrées. Chaque extrémité d'une route utilise l'orthographe de type déclarée par ce port. Les sorties hôte utilisent des étiquettes anciennes comme `collection-changed.v1`, tandis que la liste de fichiers déclare le nom non converti. Les deux noms identifient le [même type](/fr/guide/layouts/reference/value-types/#nom-du-type), donc la route est valide.

Les effets sont une liste des entrées `{type, value}`. Utilisez le nom de type sans numéro de version, comme `record-changed`. Jusqu'au 1er décembre 2026, l'étiquette ancienne `record-changed.v1` est également acceptée et cartographie à la même sortie. Appelez `SF.Composition.publishEffects(effects, {origin})` pour publier la liste. La fonction trouve l'hôte dans le `sf-composition-scope` contenant `origin`, habituellement le fragment qui a reçu la réponse. Si vous omettez `origin` ou il se trouve en dehors d'un champ, la fonction utilise l'unique hôte de la page.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

L'hôte valide chaque effet par rapport à son type. Il rejette les valeurs non valides et les types inédits lors de la publication des autres effets. La fonction retourne `{published, refused}`. La liste `published` contient les types publiés. Chaque entrée `refused` contient `{type, reason}`. Les raisons incluent `type_not_published`, `value_invalid` (avec `message`) et `no_page_host` si aucun hôte unique ne peut être trouvé. L'hôte signale des rejets dans un événement `sf-page-host-refused` avec `detail: {refused}`. L'élément lui-même expose également `publish(effects)`.

## Descripteur de fragment

Chaque fragment publie un JSON **descripteur** avec `"schema": "simai.interface-fragment.v1"`. Il déclare tout ce que le fragment échange ou demande.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "Commande mise à jour dans la liste."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "Supprimez la commande de la liste."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| Zone | Signification | Règle |
|:---|:---|:---|
| `schema` | Identifiant du format | `simai.interface-fragment.v1` ou `simai.interface-fragment` avec `"schema_version": 1` |
| `id` | Nom du fragment | Au moins deux segments séparés par points utilisant des lettres, des chiffres et des traits de ligne en latin minuscules, comme `shop.order-list` |
| `element` | Étiquette de l'élément | Nom d'élément personnalisé contenant un trait d'union, tel que `shop-order-list` |
| `regions` | Page régions qui acceptent ce fragment | Un à huit noms distincts. Chacun commence par une lettre minuscule, suivie d’au plus 31 lettres minuscules, chiffres ou traits d’union. |
| `port` | Standard et version du port hôte | `{standard, version}` avec une version complète telle que `1.0.4` |
| `outputs` | Ports de sortie | Jusqu'à 16 ports. Chacun déclare un type `value` supporté en utilisant son nom non converti (tel que `record-changed`) ou, jusqu'au 1er décembre 2026, son label ancien (`record-changed.v1`). Le `summary` peut contenir jusqu'à 1000 caractères. |
| `inputs` | Ports d'entrée | Les mêmes règles que `outputs` |
| `operation` | Fonctionnement d'accès nécessaire pour afficher le fragment | Une lettre minuscule suivie de 127 minuscules, chiffres, périodes, points de soulignement, côlons ou traits d'union |
| `url_state` | Clés URL appartenant au fragment | Jusqu'à 16 touches uniques. Chacune commence par une lettre minuscule suivie de 63 minuscules, chiffres, soulignements ou traits d'union. |
| `budget` | Plafonds de ressources et de temps de réponse | `kb` est la taille en kilooctets au-delà de la base partagée, de 0 à 2.048. `first_answer_ms` est le temps de la première réponse en millisecondes, de 0 à 10 000. |

Chaque champ de la table est nécessaire. Les champs supplémentaires sont invalides. Chaque port d'entrée ou de sortie accepte uniquement `value` et `summary`.

## Valider un descripteur

`SF.Composition.checkFragmentDescriptor(descriptor)` renvoie une liste de problèmes. Une liste vide signifie que le descripteur est valide. La fonction conserve l'entrée sans corriger ni contraindre les valeurs. La même fonction est disponible dans `distr/core/js/composition/index.mjs`, donc les contrôles de paquets, les pages et les tests appliquent les mêmes règles. L'identifiant de format est disponible comme `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`. La version 1.2.0 du schéma est disponible dans la distribution `ui` à `distr/core/contracts/interface-fragment.v1.schema.json`.

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'Remove the order.'}},
  script: 'init.js'
});
// [
//   «script: non déclaré»,
//   «régions: un à huit noms de régions»,
//   'inputs.removed: unknown value type files.v9'
// ]
```

Les vérifications de paquet valident chaque descripteur avant la publication. Seuls les fragments avec un descripteur valide peuvent être placés sur une page.

## Limites des fragments

Enroulez chaque fragment dans `<sf-fragment>`. Ce **frontier** isole une défaillance du fragment pour que le reste de la page puisse continuer à fonctionner :

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

La limite remplace le fragment en place par un état d'erreur (`<sf-empty-state kind="error">` par un bouton Retry) si l'une ou l'autre des conditions se produit :

- Un composant Smart à l'intérieur de la limite échoue lors du rendu. Le composant émet `sf-component-error` avec `detail: {phase, message, element}`, définit `data-sf-error`, et enregistre l'erreur sur la console.
- Le premier élément personnalisé à l'intérieur de la limite, qui représente le fragment, est toujours indéfini après les millisecondes `load-timeout` (10 000 par défaut).

Enlever le fragment déconnecte ses routes et auditeurs. D'autres fragments et leurs routes continuent à fonctionner. La limite définit `data-sf-fragment-state="error"` et émet `sf-fragment-error` avec `detail: {fragment, phase, message}`. Ici `fragment` est la valeur `data-sf-fragment` et `phase` est `render` ou `load`. Retry restaure le marquage original du fragment, redémarre le fragment et émet `sf-fragment-retry` avec `detail: {fragment}`. Le titre d'erreur utilise le langage de page.

## État, accès et URL

- **Cinq états.** Comme les autres composants Smart, un fragment prévoit les états chargement, données disponibles, absence de données, accès refusé et erreur. Pendant le chargement, il affiche un [squelette](/fr/guide/smart-components/first-paint/#squelette) dans sa zone.
- **Isolation par défaut.** Si un fragment ne se charge pas ou ne rend pas, son [limite](#limites-des-fragments) affiche une erreur et une action de re-essai en place.
- **Accès avant placement.** Si l'utilisateur ne dispose pas de la permission nommée dans `operation`, omettre le fragment ou afficher son état de non-accès. Masquer les contrôles pour les actions que l'hôte rejetterait.
- **State dans l'URL.**Storez l'état partagé ou réparable, comme le dossier actuel, le filtre ou l'enregistrement sélectionné, sous les touches de `url_state`. Chaque touche appartient à un seul fragment sur la page.
- **Laissant une région.** Lorsque [navigation régionale](/fr/guide/layouts/building/region-navigation/) remplace une région, ses fragments sortants déconnectent et libèrent leurs itinéraires, auditeurs et minuteurs.

## Budgets et versions

Les contrôles de paquets mesurent chaque fragment par rapport au budget dans son descripteur. En surpassant le budget, le contrôle échoue. Une région charge les ressources dont ses fragments ont besoin et réutilise les ressources déjà présentes sur la page.

Le descripteur suit les règles de version du port. Une version mineure peut ajouter des sorties, entrées ou touches URL optionnelles. Enlever ou renommer une version, ou modifier un type de valeur, nécessite une nouvelle version majeure.

## Voir aussi

- [Composants composites dans une mise en page](/fr/guide/layouts/building/composite-smart-component/) décrit comment un composant composite agit comme un type de mise en page.
- [Types des valeurs de route](/fr/guide/layouts/reference/value-types/) liste les types et les règles de rejet pris en charge.
- [Navigation entre les zones d’une page](/fr/guide/layouts/building/region-navigation/) explique comment remplacer la région de contenu sans charger une page entière.
- [Données du serveur](/fr/guide/smart-components/data/) couvre le port hôte du fragment.
- [Norme relative aux fragments d'interface](/fr/guide/standards/map/#fragment-d-interface-simai-interface-fragment) liste les exigences pour `simai.interface-fragment`.
