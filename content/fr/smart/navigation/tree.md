---
title: "Arborescence"
description: "Présentez une hiérarchie de dossiers ou de rubriques avec des branches dépliables, une sélection et des commandes au clavier."
---

# Arborescence

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

L’arborescence présente des dossiers et leurs fichiers, des rubriques ou des catégories de catalogue. Ouvrez les branches et sélectionnez les entrées au clavier ou à la souris. Chaque entrée correspond à un [Nœud de l’arborescence](#nœud-de-l-arborescence) `<sf-tree-item>`. Pour une courte liste sans hiérarchie, utilisez une liste simple. Pour indiquer le chemin vers la page active, utilisez [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/).

[Arborescence](/fr/components/navigation/tree/) offre le même aspect en HTML statique, sans JavaScript.

## Exemple

:::example {id="smart-components/tree/overview" label="Résultat" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## Balisage

Donnez un nom à l’arborescence et déclarez ses entrées :

```html
<sf-tree aria-label="Dossiers du projet">
  <sf-tree-item label="Documents" open>
    <sf-tree-item label="Contrats"></sf-tree-item>
    <sf-tree-item label="Factures"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="Archives"></sf-tree-item>
</sf-tree>
```

Déclarez des enfants `<sf-tree-item>` imbriqués comme les branches de l’arborescence. À la connexion, le composant les lit une seule fois comme données, les retire, puis crée ses propres lignes. Les attributs décrits dans [Nœud de l’arborescence](#nœud-de-l-arborescence) précisent le libellé, le lien, le type et l’état de chaque entrée.

### Nœud de l’arborescence

`<sf-tree-item>` définit une entrée, qu’il s’agisse d’un dossier avec des enfants, d’un fichier ou d’un lien. Dans `<sf-tree>`, l’arborescence lit les nœuds une fois puis les remplace par ses lignes. Utilisé seul, le nœud affiche sa propre ligne et, lorsqu’il est ouvert, ses enfants.

`label` donne le libellé du nœud. À défaut, il utilise le texte de `<sf-tree-item>`. `value` est son identifiant, repris dans les événements de l’arborescence. [référence](#attributs-1) répertorie ses attributs ; vous pouvez aussi les fournir comme champs d’une entrée dans [`items`](#entrées-fournies-par-des-données).

:::example {id="smart-components/tree-item/overview" label="Rubriques du guide" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### Dossier ou fichier

`kind` • valeur par défaut : `folder` • [référence](#attributs-1)

Un dossier contenant des enfants affiche un chevron et une icône de dossier ouvert ou fermé. Un fichier a une icône de document et ne se déplie pas. Voir [Icônes](#icônes) pour les autres types et les icônes déduites des extensions.

:::example {id="smart-components/tree-item/kind" label="Dossier et fichiers"}
:::

#### Icône du nœud

`icon`, `open-icon`, `closed-icon` • [référence](#attributs-1)

`icon="false"` donne une arborescence de rubriques sans icônes de fichier. Définissez les icônes des dossiers avec `open-icon` et `closed-icon` et les chevrons avec `chevron-open-icon` et `chevron-closed-icon`.

:::example {id="smart-components/tree-item/icons" label="Sans icônes ou avec des icônes personnalisées"}
:::

#### Libellé avec lien

`href`, `target`, `rel` • [référence](#attributs-1)

`href` transforme le libellé en lien. `target` et `rel` sont transmis au lien. `Enter` sur le nœud suit le lien.

:::example {id="smart-components/tree-item/link" label="Liens hypertextes"}
:::

#### États du nœud

`open`, `selected`, `active`, `disabled` • [référence](#attributs-1)

`open` déplie une branche. `selected` indique la sélection si `selection` l’autorise. `active` identifie la page active, qui reçoit `aria-current="page"`. Un nœud `disabled` ne se déplie pas et ne répond pas à l’activation ni à la navigation.

:::example {id="smart-components/tree-item/states" label="Branche ouverte, sélection, page active et nœud indisponible"}
:::

#### Piloter un nœud par code

Les actions de nœud renvoient `{outcome: "applied"}` ou `{outcome: "refused"}`. Les raisons de refus comprennent `leaf` pour un fichier ou un noeud sans enfants et `disabled` pour un noeud non disponible.

| Action | Rôle |
|:---|:---|
| `expand()` | Déplie la branche. |
| `collapse()` | Replie la branche. |
| `toggleOpen()` | Inverse l’état de la branche. |
| `activate()` | Comme `Enter` sur une feuille, suit le lien ou émet `sf-tree-item-open`. |
| `focusItem()` | Place le focus sur la ligne du nœud. |

Dans `<sf-tree>`, écoutez les événements de l’arborescence `sf-tree-open` et `sf-tree-toggle` (voir [Événements](#événements)). Le premier exemple les affiche dans le journal. Un nœud autonome émet ses propres événements : `sf-tree-item-open` `{id, value}` et `sf-tree-item-toggle` `{id, open, value}`.

## Variantes

### Icônes

`icons`, `file-types` • valeur par défaut : `all` • [référence](#attributs)

Chaque ligne comporte un chevron et une icône de type. L’icône explicite `icon` est prioritaire. À défaut, `kind` peut valoir `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio` ou `link`. Ensuite vient l’extension du nom (Budget.xlsx correspond à une feuille de calcul), puis l’icône générique de dossier ou de fichier. Une branche utilise un dossier ouvert ou fermé ; une feuille utilise un fichier sauf si elle possède `kind="folder"`.

`icons="all"` (par défaut) affiche l’icône sur chaque ligne. `icons="branches"` la limite aux dossiers. `icons="none"` masque les icônes et conserve les chevrons. `file-types="none"` empêche d’inférer le type à partir de l’extension.

:::example {id="smart-components/tree/icons" label="Icônes par type d’entrée"}
:::

### Taille et retrait des niveaux

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` accepte `1/2`, `1` (par défaut) ou `2` et règle la hauteur de ligne, le texte, les chevrons et les icônes. Le libellé d’un enfant s’aligne sur l’icône du parent. Le retrait correspond à la largeur de la colonne du chevron plus l’écart entre les éléments.

:::example {id="smart-components/tree/sizes" label="Trois tailles"}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), les lignes de l’arbre descendent d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/tree/density" label="Normale et compacte" preview=inline}
:::

### Arborescence statique

`static` • [référence](#attributs)

`static` représente une structure dans le texte de la documentation. Ce mode affiche tous les niveaux d’une liste imbriquée, sans chevrons, sans arrêt `Tab` et sans survol. Les lignes ont la hauteur du texte et les noms sont en chasse fixe. Le retrait correspond à la largeur de l’icône et de son espacement.

:::example {id="smart-components/tree/static" label="Arborescence des dossiers du projet"}
:::

## Comportement

### Données d’une source

`data-sf-source` • `data-sf-fields`

Avec l’attribut `data-sf-source`, l’arbre lit lui-même la source sur le serveur et déplie les branches par de nouvelles lectures. Tant que la première portion est en cours de chargement, une ligne « Chargement… » et `aria-busy` s’affichent. Si la lecture échoue : « Impossible de charger l’arbre » avec « Réessayer » (événement `sf-tree-retry` avec `{id: null}`), « Accès refusé » ou la phrase du serveur ; une réponse sans enregistrements donne un arbre vide, et non une erreur. Sans source, le réglage `loading` et la méthode `loadFailed()` activent la même chose. Pour en savoir plus, voir [Données de la page](/fr/guide/smart-components/data/#données-de-la-page-data-sf-source).

```html
<sf-tree aria-label="Sections" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### Entrées fournies par des données

La propriété `items` accepte un tableau d’entrées. Chaque entrée accepte `id`, `label`, `value`, `href`, `target`, `rel`, `kind` (`folder` ou `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision` et le tableau d’enfants `children`. Les noms en camelCase (`openIcon`) et l’alias `type` de `kind` sont également acceptés. L’identifiant provient de `id`, sinon de `value`, sinon de la position dans l’arborescence. Définissez `items` après l’enregistrement de l’élément.

:::example {id="smart-components/tree/files" label="Résultat"}
:::

### Lignes en classes CSS et grandes arborescences

Le composant crée une liste plate de lignes utilisant le même balisage en classes que [Arborescence standard](/fr/components/navigation/tree/) (`.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container`, `.sf-tree-item-name`), avec `aria-level`, `aria-setsize` et `aria-posinset`. Les éléments `<sf-tree-item>` ne subsistent pas dans l’arborescence. Les icônes sont des glyphes de police et ne nécessitent pas de `<sf-icon>`.

- `id` associe les lignes aux entrées. Fournir un nouveau `items` avec une seule entrée modifiée actualise uniquement sa ligne en place. L’état ouvert ou fermé des branches subsiste après le remplacement de `items`.
- Au-delà de 300 entrées visibles, le composant ne rend que les lignes dans la zone de défilement la plus proche, avec une marge. `sf-tree-window {first, last}` indique la plage rendue. Les mesures sur 2 000 et 10 000 nœuds ont donné un premier rendu en deux images. Déplier une branche, sélectionner une entrée ou se déplacer avec une flèche actualise une à deux lignes, également en deux images.
- Si votre code recherchait des éléments `sf-tree-item` dans l’arborescence, recherchez désormais les lignes `.sf-tree-item[data-value]`.

### Sélection

Utilisez `selection` pour définir ce que fait l’activation d’un élément.

| Valeur | Activation |
|:---|:---|
| `none` (par défaut) | Ouvrez le lien de l’élément ou émettez `sf-tree-open`. |
| `one` | Sélectionnez un élément. |
| `many` | Inverse la sélection de chaque entrée indépendamment. |

`selected` contient l’identifiant de l’entrée courante. `selected-ids` contient tous les éléments sélectionnés dans l’ordre des entrées avec `many`. L’attribut `selected` du nœud ou le champ `selected: true` de l’entrée définit la sélection initiale.

:::example {id="smart-components/tree/selection" label="Résultat"}
:::

### Événements

| Événement | Quand | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | L’utilisateur active une étiquette ou presse `Enter` sur une feuille sans URL. | `id`, `value` |
| `sf-tree-select` | La sélection change. | `ids` (tous les codes sélectionnés), `id` (éléments activés), `selected` |
| `sf-tree-toggle` | Une branche a été dépliée ou repliée. | `id`, `open`, `value` |
| `sf-tree-move` | Des entrées de liste ont été déposées sur un nœud (`accept-records`). | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | Les fichiers sont déposés sur un élément (`accept-files`). | `files`, `parent` |
| `sf-tree-window` | La plage rendue d’une grande arborescence a changé. | `first`, `last` |

Les événements sont émis sur `<sf-tree>`. `detail` contient des données et indique l’identifiant de l’entrée. `onToggle(handler)` s’abonne à `sf-tree-toggle` et transmet l’élément de ligne comme premier argument du gestionnaire.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### Actions

`expand({id})` et `collapse({id})` déplient et replient une branche. `focusEntry({id})` place le focus sur une entrée et la rend au préalable si elle est hors de la zone affichée. Chaque opération renvoie `{outcome: "applied"}` ou `{outcome: "refused"}` en cas d’identifiant inconnu, de feuille ou d’entrée désactivée.

### Déposer sur un nœud

Activez les nœuds comme cibles de dépôt, par exemple dans un gestionnaire de fichiers. L’arborescence met en évidence la cible et signale les éléments déposés ainsi que leur destination. L’application effectue le déplacement ou le transfert.

- `accept-records` autorise le dépôt d’entrées provenant d’une liste, par exemple des lignes de [Tableaux](/fr/sets/view/table/) avec `drag-rows`. Le dépôt émet `sf-tree-move` avec `{ids, parent, before, source}` : `ids` identifie les entrées, `parent` la cible et `source` leur provenance. L’application effectue le déplacement demandé.
- `accept-files` autorise le dépôt de fichiers locaux sur le nœud et émet `sf-tree-attach` avec `{files, parent}`. L’application traite la demande de pièces jointes.

### Premier affichage

En attendant les données, le composant affiche un squelette dérivé de son exemple instantané. Les barres occupent la place des libellés à la hauteur des lignes finales. Le manifeste déclare les données différées avec `"presentation": {"skeleton": {"late": ["items"]}}`. Voir [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/).

## Accessibilité

- Donnez un nom accessible à l’arborescence avec `aria-label` ou `aria-labelledby` sur `<sf-tree>`. Il s’agit d’attributs du balisage serveur. Le rôle reste `tree`.
- L’arborescence forme un seul arrêt `Tab`. Flèche haut et Flèche bas parcourent les entrées visibles. `Home` et `End` atteignent la première ou la dernière. Flèche droite déplie la branche ou passe au premier enfant si elle est ouverte. Flèche gauche replie la branche ou rejoint le parent. Tapez le début d’un libellé pour y placer le focus.
- `Enter` déplie une branche ou active une feuille en suivant son lien ou en émettant `sf-tree-open`. `Space` sélectionne une entrée avec `selection="one"` ou `many`. Déplacer le focus avec les flèches conserve la sélection.
- Chaque `treeitem` prend son nom accessible de l’étiquette. Les nœuds désactivés ont `aria-disabled="true"`, et la page actuelle a `aria-current="page"`.
- Les boutons de branche utilisent les libellés localisés de dépliage et de repli. Pour les remplacer, définissez `open-label` et `close-label` sur un nœud ou son entrée, comme dans les exemples.
- Les entrées sélectionnables exposent `aria-selected`. Avec `selection="many"`, l’arbre expose aussi `aria-multiselectable`.

## Référence

### `<sf-tree>`

#### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `selection` | chaîne de caractères | `none` | `none`, `one`, `many`, `check` | none ouvre l’entrée ou suit son lien ; one sélectionne une entrée ; many inverse chaque sélection indépendamment. check ajoute une case à chaque ligne. Cocher une branche sélectionne tous ses descendants. Une branche partiellement cochée expose aria-checked=mixed ; les autres états sont true et false. |
| `icons` | chaîne de caractères | `all` | `all`, `branches`, `none` | all affiche une icône de type sur chaque ligne, branches la limite aux dossiers et none masque toutes les icônes de type. Le chevron reste visible. |
| `file-types` | chaîne de caractères | `name` | `name`, `none` | Avec name, déduit le type d’une feuille de son extension si kind est absent. Budget.xlsx est une feuille de calcul. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille des lignes : la largeur de la colonne du chevron et l’icône suivent la taille d’icône du palier. La ligne prend la hauteur de contrôle et la police correspondantes. Le retrait d’un niveau correspond à la colonne plus l’espacement. |
| `static` | oui/non | non | — | Structure statique pour la documentation. La liste imbriquée montre tous les niveaux sans rôle tree, chevron, arrêt Tab ni survol. Les lignes ont la hauteur du texte, les noms sont à chasse fixe et peuvent être suivis d’une explication. Classe correspondante : .sf-tree--static. |
| `reorder` | oui/non | non | — | Permet de déposer une entrée avant ou après une autre ligne, ou dans un dossier ou une page. L’arborescence émet move avec {ids, parent, before}. L’application effectue le déplacement. |
| `loading` | oui/non | non | — | Première lecture en cours : à la place d’un arbre vide, une ligne « Chargement… » (sf-empty-state processing inline, mot `loading`) et `aria-busy`. `items` et `load-failed` y mettent fin ; la source sf.data (`data-sf-source`) la pose elle-même. |
| `accept-records` | oui/non | non | — | Accepte des entrées déposées depuis une liste (application/x-sf-records+json). |
| `accept-files` | oui/non | non | — | Accepte des fichiers déposés depuis l’ordinateur. |
| `selected` | chaîne de caractères | vide | — | Identifiant de l’entrée courante. Avec `selection` many, il s’agit de la dernière entrée activée. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `items` | liste d’objets | `[]` | — | Données de l’arborescence sous forme d’entrées avec enfants. À défaut, les enfants `sf-tree-item` déclarés dans le composant sont lus une fois. L’identifiant est id, sinon value, sinon la position dans l’arborescence. |
| `selected-ids` | liste | `[]` | — | Identifiants sélectionnés dans l’ordre des entrées lorsque `selection` vaut many. |

##### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

#### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `expand(args: object)` | objet | Déplie une branche. Refuse les identifiants inconnus, les feuilles et les entrées désactivées. |
| `collapse(args: object)` | objet | Replie la branche. |
| `focusEntry(args: object)` | objet | Place le focus sur l’entrée après avoir rendu sa ligne si elle est hors de la zone affichée. |
| `expandAll()` | objet | Déplie toutes les branches disponibles. Chaque branche dépliée émet toggle. |
| `collapseAll()` | objet | Replie toutes les branches ouvertes. |
| `loadFailed(args: object)` | objet | La première lecture a échoué et il n’y a rien à montrer : à la place d’un arbre vide, une erreur, comme pour sf-list (sf-empty-state). `error` : source indisponible, « Réessayer » envoie `retry {id: null}` ; `no-access` : accès refusé ; `refused` : phrase de l’hôte (`text`), rien à cliquer. Les `items` suivants l’effacent. La source sf.data (`data-sf-source`) l’appelle elle-même. |
| `onToggle(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à sf-tree-toggle pour toutes les entrées. Il reçoit (element, detail, event). |

#### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | L’utilisateur a activé le libellé ou appuyé sur Entrée sur une feuille sans lien. |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | La sélection a changé : ids contient tous les identifiants sélectionnés, id désigne l’entrée modifiée et selected indique son nouvel état. |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | La branche s’est ouverte ou s’est fermée. |
| `sf-tree-retry` | `{ id: any, value: string }` | « Réessayer » (vocabulaire §5, `retry`) : sur la ligne d’erreur d’une branche à chargement différé, `{id, value}` ; la branche rétablit « Chargement… », et l’hôte recharge ses enfants et fournit de nouveaux `items`. Dans l’erreur de tout l’arbre (`load-failed error`), `{id: null, value: null}` ; l’arbre affiche la ligne de chargement et l’hôte relit l’arbre (la source sf.data fait l’un et l’autre elle-même). Annuler l’événement laisse la ligne d’erreur ou l’erreur. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | Des entrées d’une liste ont été déposées sur un nœud, ou un nœud a été déplacé. L’application traite la demande de déplacement vers parent (null pour le premier niveau), avant before (null pour la fin). |
| `sf-tree-attach` | `{ files: array, parent: any }` | Des fichiers ont été déposés sur un nœud. L’application reçoit une demande de pièces jointes et gère le transfert. |
| `sf-tree-window` | `{ first: number, last: number }` | Lorsque plus de 300 entrées sont visibles, indique lesquelles ont été rendues. |

#### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tree>`, contrat `smart.tree`, version `2.7.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Le serveur réserve de l’espace avec un squelette de menu (`data-sf-skeleton="menu"`). Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Annoncé comme une arborescence nommée. Fournissez un libellé ou `aria-label`. Commandes : `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Espace` et recherche par saisie. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `label` | chaîne de caractères | vide | — | Nom du nœud. À défaut, utilise le texte du nœud. |
| `href` | chaîne de caractères | vide | — | — |
| `target` | chaîne de caractères | vide | — | — |
| `rel` | chaîne de caractères | vide | — | — |
| `kind` | chaîne de caractères | vide | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | Type de fichier du noyau utilisé pour l’icône. Sans valeur, un nœud avec enfants est un dossier et une feuille déduit son type de l’extension du nom. kind=folder représente un dossier vide. |
| `value` | chaîne de caractères | vide | — | Identifiant du nœud, utilisé comme `data-value` de sa ligne et transmis par ses événements. |
| `disabled` | oui/non | non | — | — |
| `has-children` | oui/non | non | — | Branche dont les enfants restent à charger. Le chevron apparaît et l’événement toggle à l’ouverture indique que l’application peut les charger. |
| `open-icon` | chaîne de caractères | `folder_open` | — | — |
| `closed-icon` | chaîne de caractères | `folder` | — | — |
| `icon` | chaîne de caractères | vide | — | Nom de l’icône, ou false pour la masquer. À défaut, le type, l’extension du nom et la place du nœud déterminent l’icône. |
| `chevron-open-icon` | chaîne de caractères | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | chaîne de caractères | `chevron_right` | — | — |
| `open-label` | chaîne de caractères | — | — | Nom accessible du chevron lorsque la branche est fermée |
| `close-label` | chaîne de caractères | — | — | Nom accessible du chevron lorsque la branche est ouverte |
| `item-class` | chaîne de caractères | vide | — | Classes du cadre de la ligne |
| `container-class` | chaîne de caractères | vide | — | Classes de la ligne |
| `name-class` | chaîne de caractères | vide | — | Classes du libellé de la ligne |
| `open` | oui/non | non | — | La branche est ouverte |
| `selected` | oui/non | non | — | — |
| `active` | oui/non | non | — | L’entrée ou le lien représente la page active : `aria-current`. |
| `items-data` | liste d’objets | `[]` | — | Enfants du nœud sous forme de données (format `sf-tree`). À défaut, lit une fois les enfants déclarés dans le balisage. |

##### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

#### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `expand()` | objet | Ouvre la branche ; refusé pour un fichier, une feuille ou un noeud désactivé |
| `collapse()` | objet | Ferme la branche |
| `toggleOpen()` | objet | Ouvre une branche fermée, ferme une branche ouverte |
| `activate()` | objet | Comme la touche Entrée sur une feuille, suit son lien ou émet open. |
| `focusItem()` | objet | Place le focus sur la ligne du nœud. |
| `setOpen(open?: boolean)` | objet | Ouvre ou ferme la branche et émet `sf-tree-item-toggle`. Cette opération sert à `expand`, `collapse` et `toggle-open`. Elle refuse les fichiers, les feuilles et les entrées désactivées. Si l’état est déjà atteint, elle aboutit sans émettre d’événement. |
| `onToggle(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à sf-tree-item-toggle. Il reçoit (open, detail, event). Un argument qui n’est pas une fonction est ignoré. |

#### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | Un clic sur le libellé ou Entrée sur une feuille sans lien déclenche open `{id}`. |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | Une branche a été ouverte ou fermée. Le nom DOM `sf-tree-item-toggle` reste inchangé. |

#### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tree-item>`, contrat `smart.tree-item`, version `1.4.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement, le serveur réserve une ligne avec `data-sf-skeleton="line"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Annoncé comme une entrée d’arborescence. Fournissez un libellé ou `aria-label`. Commandes clavier : `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter` et `Espace`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## Voir aussi

- [Arborescence en classes CSS](/fr/components/navigation/tree/) reproduit cette arborescence en HTML statique.
- [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/) affiche le chemin vers la page actuelle.
