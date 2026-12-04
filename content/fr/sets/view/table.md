---
title: "Tableau"
description: "Présentez une collection du serveur dans un tableau avec recherche, filtres, sélection, actions, réglages des colonnes et pagination."
---

# Tableau

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

Cette vue présente les produits, commandes ou utilisateurs d’une application dans un tableau. La recherche et les filtres apparaissent au-dessus ; la sélection et les actions figurent dans les lignes, et la pagination en dessous. Chaque utilisateur peut personnaliser les colonnes. Ce format convient aux longues listes administratives où l’on compare plusieurs enregistrements. L’application fournit les données, contrôle les droits et exécute les actions. `<sf-view-table>` affiche les données reçues et signale les intentions de l’utilisateur. `<sf-view>` entoure le tableau et le relie au port de l’hôte. Les deux composants appartiennent au kit `view`.

**Composant du kit `view`.** Il est distribué avec [SIMAI View](/fr/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Vues de données](/fr/sets/view/#version-du-kit).

## Exemple

:::example {id="smart-components/table/overview" label="Collection de projets"}
:::

## Utilisation

### Charger le kit

Le kit `view` fournit `<sf-view-table>` et `<sf-view>` sous licence Pro (PolyForm Small Business 1.0.0 ou PolyForm Noncommercial 1.0.0, licence commerciale SIMAI sur demande). Pour les charger, ajoutez une ligne au script du noyau :

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

L’ensemble comprend également [`<sf-view-properties>`](/fr/sets/view/properties/), le tableau, les cartes et le calendrier. Voir [Charger le kit](/fr/sets/connect/). Les projets épinglés à l’héritage `pro` chargent leurs copies comme décrit sous [Pro](/fr/pro/).

### Nom et paramètres de la clé

`aria-label` fournit le nom accessible requis pour la région de la table. `table-settings-key` identifie les paramètres de la colonne user. Sans cela, l’élément `id` sert de clé. Sans `id`, le numéro d’instance de la page est utilisé. Définissez une clé explicite pour une table utilisée sur plusieurs pages.

### Colonnes et lignes

Les données de fourniture avec les méthodes. `setColumns(columns)` définit les colonnes que l’application permet, `setRows(rows)` définit les enregistrements courants, `setTableData(patch)` met à jour plusieurs parties à la fois, et `addRows(rows)` ajoute la page suivante dans le mode Afficher plus. Chaque colonne a besoin d’un `key` stable et chaque ligne d’un `id` stable.

Une colonne avec `sortable: true` supporte le tri en cliquant sur son en-tête. La table émet `sf-view-table-sort-change` avec `{key, direction}` (`asc`, `desc` ou `null`). L’application charge les enregistrements triés et reflète l’état de tri par `setSort(key, direction)`.

### État des données

`data-state` ou `setDataState(state)` indique l’état des données : `loading`, `populated`, `empty` ou `error`. Par défaut (`auto`), la présence de lignes détermine si la table est remplie ou vide. Pendant un rechargement, les lignes déjà affichées restent visibles en grisé. Dans l’état `error`, le bouton de nouvelle tentative émet `sf-view-table-refresh`. Personnalisez les messages avec `loading-text`, `empty-text`, `error-text` et `retry-text` ; sinon, le composant les affiche dans la langue de la page. Pendant l’affichage du squelette, le lecteur d’écran annonce `loading-text`, qui reste invisible à l’écran.

### Parties de coques

Les fonctions de la table de contrôle des attributs booléens : `toolbar` pour la barre d’outils, `selectable` pour la sélection et les actions en vrac, `settings` pour les paramètres de colonne, `actions` pour les actions en ligne et Create, et `row-actions` pour la colonne des actions en ligne seule, gardant Create. `pagin` permet la pagination intégrée. `pagination-total`, `pagination-page-size`, et `page-sizes` définissez les enregistrements totaux, la taille de la page et les tailles disponibles. Les événements `sf-pagination-change`, `sf-pagination-size-change` et `sf-pagination-load-more` proviennent de [Pagination](/fr/smart/navigation/pagination/). `vertical-scroll="page"` permet à la page de gérer le défilement. `context-menu-columns` (1–4) divise le menu des paramètres en colonnes.

Pour `<sf-view>`, l’attribut `chrome` énumère ses propres parties: `toolbar`, `pagination`, `select`, `settings`. Tous sont activés par défaut. `toolbar` est la ligne de recherche de fallback de vue. Lorsque l’emplacement `content` contient une barre d’outils personnalisée `<sf-view-table>`, la ligne de fallback reste cachée. Sans `toolbar` dans `chrome`, la vue définit `layout="table"` sur la table. Une liste d’écran étroit conserve `layout="auto"` directement sur la table.

La région de la vue prend le nom défini par `aria-label` sur `<sf-view>`, ou « Vue de données » par défaut. La pagination avec le total apparaît après la première réponse de l’application. Elle reste masquée pendant le chargement initial, en cas d’erreur ou si l’accès est refusé.

### Recherche et filtre

La recherche émet `sf-view-table-search-change` avec une chaîne de requête dans `event.detail.search` après une pause de saisie. `setFilterFields(fields)` fournit les champs autorisés et les opérateurs de filtres. Appliquer un filtre émet `sf-view-table-filter-change`. Son `event.detail` contient le template (`templateKey`, `templateLabel`), les valeurs `values`, et les étiquettes `tags`. `getFilterPayload()` retourne cet objet à tout moment.

Les options `multi-select` et `single-select` peuvent afficher des étiquettes colorées comme des cellules de table. Utilisez `templateParams: {badge: true}` avec un schéma de cadre ou une couleur hexagonale dans `option.color` et une icône dans `option.icon`.

Le filtre de champ de fichier offre des catégories d’images, de documents, d’archives et d’autres fichiers. Le filtre de champ de couleur affiche des images de palettes. Les deux soumettent des valeurs sélectionnées avec `in`. L’application définit le contenu de chaque catégorie. Les couleurs sans palette utilisent la recherche de texte.

Les rendeurs partagés affichent les cellules de colonne et les contrôles de filtre par type de propriété. Voir [Champs par type de propriété](/fr/guide/smart-components/field-renderers/).

### Actions et création

Une action en ligne ou en vrac émet `sf-view-table-apply` avec `{action, scope, ids, revisions}`. `scope` est `entry` pour une ligne ou `selection` pour les lignes sélectionnées. `revisions` maps enregistre les IDs à des révisions. La vue utilise le catalogue de table pour les actions en ligne intégrées `view` (eye), `edit` (pencil), et `delete`. Suppression utilise la couleur d’erreur même si l’hôte l’omission de son catalogue. `setBulkActions(actions)` fournit des actions en vrac, désactivées jusqu’à ce qu’au moins une ligne soit sélectionnée. `getSelectedRecordIds()` retourne les IDs sélectionnés.

Créer émet `sf-view-table-create` avec `{item: null}`. `setCreateItems([{id, name}])` ajoute un menu et une sélection arrive comme `{item: id}`. `setToolbarActions(items)` ajoute des actions personnalisées au menu de la barre d’outils. Sélectionner un émet un `sf-view-table-toolbar-action` annulable avec `{action, href}`. Sauf si la page appelle `preventDefault()`, le composant suit le même site `href`.

Dans `<sf-view>`, la capacité de l’adaptateur `create-record` permet de créer. Le port n’a pas de permission d’utilisation séparée pour la création. L’hôte déclare `create-record` dans l’adaptateur construit pour cet utilisateur et répond à `view.create_record` non autorisé avec `refused`.

### Tableau ou liste

`layout` sélectionne la disposition de l’enregistrement: `table` pour une table (par défaut), `list` pour une liste compacte, ou `auto` pour une table qui passe à une liste lorsque son conteneur est plus étroit que `list-below`. Ouverture d’un panneau latéral peut restreindre le conteneur assez pour déclencher la liste. `<sf-view>` avec une barre d’outils se définit `auto` sur sa table. Une liste intégrée sans barre d’outils reste en mode table, et un `layout` explicite sur `<sf-view-table>` est conservé.

Chaque enregistrement de liste compact est un bloc avec une case à cocher optionnelle (`selectable`), un titre, plusieurs champs marqués et un menu de ligne. La colonne avec `role: 'title'` fournit le titre, tombant à la première colonne de données. Les champs sont classés par `priority`, les valeurs inférieures d’abord. Les colonnes sans `priority` suivent dans leur ordre d’origine. `list-fields` définit le nombre de champs (par défaut trois). Ouvrez l’enregistrement pour ses autres détails comme vous le feriez depuis une ligne de table.

:::example {id="smart-components/table/list" label="Liste d’emballage comportant deux champs de priorité"}
:::

La barre d’outils de la liste s’adapte sur une ligne avec des boutons de recherche et d’icône pour le filtrage, le tri (lorsqu’il existe des colonnes triables) et la création. Le bouton filtre affiche le nombre de conditions actives. Chaque condition apparaît comme une étiquette amovible dans une ligne défilante horizontalement ci-dessous.

### Arborescence

Un adaptateur déclarant `tree` retourne un arbre, et `<sf-view>` affiche des enregistrements par niveau. La réponse de requête contient `tree: {mode: 'tree', parent: null}` et des enregistrements pour le niveau racine. Chaque enregistrement comprend `has_children`. Élargir un noeud soulève `tree.expand` avec son `id`. L’adaptateur renvoie des enfants avec `tree.parent` égal à celui `id`. Les niveaux longs sont paginés : `tree.has_next` et `tree.cursor` appendice Afficher plus à la fin d’un niveau pour demander sa page suivante. Trees omit pagination standard. Mode `flat` affiche une liste régulière. `flattened` affiche des résultats de recherche ou de filtrage d’arborescence avec un chemin `path` depuis la racine au-dessous de chaque titre de liste compacte.

L’arborescence occupe la colonne de titre (`role: 'title'`) ou, à défaut, la première colonne de données. Chaque ligne est indentée selon sa profondeur. Un nœud avec des enfants possède un bouton de dépliage. L’icône provient de `icon` et `icon_expanded` sur l’enregistrement ; par défaut, un dossier représente une branche et un document, une feuille. Les champs `icon` et `icon_expanded` sont disponibles depuis la version 1.9.0 du port.

La capacité `tree-move` permet les déplacements de nœuds. La sélection `move` d’un enregistrement `actions` ouvre un sélecteur de destination. La vue demande l’adaptateur pour les parents autorisés via `node.targets`, n’affiche que les destinations (y compris la racine quand elle est autorisée), et envoie `node.move` avec le nouveau `parent`, la position `index` si la réorganisation est autorisée, et la révision de l’enregistrement. `create` crée un enregistrement enfant en envoyant `view.create_record` avec `parent`. Chaque action n’apparaît que pour les enregistrements listant dans `actions`.

`<sf-view-table>` affiche l’arbre. C’est `<sf-view>` qui renseigne les lignes avec `__tree`. Un clic sur un nœud émet `sf-view-table-expand` avec `{id, expanded}` ; « Afficher plus » émet `sf-view-table-load-more` avec `{direction, parent, cursor}`. La vue traite les deux et transmet les intentions de l’arbre dans l’événement `sf-data-view-tree` avec `{intent, payload}`. Depuis le code, utilisez les méthodes `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)` et `openMoveDialog(record)` de la vue.

### Largeurs et ordre des colonnes

**Largeur.** Faites glisser la séparation entre deux en-têtes. Une poignée invisible élargit la zone de saisie ; le pointeur devient `col-resize` et une ligne matérialise le bord de la colonne au survol et pendant le déplacement. La poignée est un bouton nommé « Modifier la largeur de la colonne : … ». Atteignez-le avec `Tab`, puis réglez la largeur avec `ArrowLeft` et `ArrowRight`. Les bornes sont définies par `minWidth` et `maxWidth` sur la colonne.

**Commander.** Faites glisser un en-tête de colonne pour le réorganiser. La colonne traînée dims sur toutes les lignes et un contour en tirets de hauteur complète marque la destination. Les colonnes pinnées peuvent se déplacer uniquement dans le groupe épinglé, et d’autres colonnes dans le groupe non épinglé. La dépose d’une colonne ne déclenche pas le tri des en-têtes.

Le chargement des têtes utilise `SF.Sortable.attach` (voir [Colonnes du tableau](/fr/smart/editor/sortable/#colonnes-de-tableau-sf-sortable-attach)). Le tableau charge `sf-sortable` sur la première traînée. Chaque changement de largeur ou de commande émet `sf-view-table-save` avec `kind: 'columns'`, comme décrit ci-dessous.

### Faites glisser les lignes et les fichiers

- `drag-rows` permet aux utilisateurs de sortir un enregistrement de la table, ou de tous les enregistrements sélectionnés si la ligne traînée est sélectionnée. Lancer un glisser émet `sf-view-table-rows-drag` avec `{ids, source}`. Un [Arbre](/fr/smart/navigation/tree/) avec `accept-records` peut accepter les enregistrements, par exemple pour les déplacer dans des dossiers.
- `row-reorder` permet de déplacer les lignes par glisser-déposer. Un repère indique le point d’insertion. Au relâchement, `sf-view-table-move` fournit dans `{ids, before, order}` les identifiants déplacés, la ligne qui les suit (`null` pour la fin) et le nouvel ordre complet. Si l’ordre reste identique, aucun événement n’est émis. L’application enregistre l’ordre ; dans `<sf-view>`, elle utilise le port hôte ([Réorganiser les lignes et éditer les cellules](#réorganiser-les-lignes-et-éditer-les-cellules)).
- `accept-files` sur `<sf-view>` permet de déposer des fichiers de l’ordinateur user. Une zone de dépôt apparaît pendant la traînée, et la chute émet `sf-data-view-files-drop` avec `{files}`. L’application charge les fichiers.

### Cellules à cocher

Avec `inline-edit`, une cellule booléenne dans une colonne avec `type: 'boolean'` devient une case à cocher lorsque son enregistrement liste ce champ colonne , dans `editable`. L’application contrôle la modifiabilité par enregistrement:

```js
table.setColumns([
  {key: 'title', label: 'Nom'},
  {key: 'published', label: 'Publié', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: 'Rapport trimestriel', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: 'Brouillon', published: false, editable: []}
]);
```

Cocher la case émet `sf-view-table-cell-set` avec `{id, key, value, revision}`. La case est désactivée pendant la requête. La valeur affichée après la réponse vient de l’application, qui assure aussi son enregistrement. Dans `<sf-view>`, la modification passe par le port hôte ([Réorganiser les lignes et éditer les cellules](#réorganiser-les-lignes-et-éditer-les-cellules)).

Par défaut, les actions apparaissent sur la ligne survolée, sur celle qui a le focus ou sur la ligne courante (`row-actions-visible="hover"`). `always` les affiche sur toutes les lignes.

### États vides

Lorsqu’une réponse ne contient pas de lignes, la table affiche un [État vide](/fr/smart/feedback/empty-state/) à sa taille propre. Elle distingue l’accès refusé (`refused`), les erreurs avec Retry, aucune correspondance avec un bouton pour effacer la recherche active, les filtres ou les deux, et aucun enregistrement avec Create quand il est permis. Elle montre un squelette pendant le chargement. `empty-text` et `error-text` remplacent les positions de non-enregistrements et d’erreurs. La fente `empty` remplace le bloc entier pour n’importe quelle raison, y compris les erreurs, ainsi le texte intégré et Retry sont omis.

Sur son premier rendu, la table supprime l’élément slotté du document. Une recherche `id` ultérieure renvoie `null`, y compris après `customElements.whenDefined('sf-view')`. Capturez la référence de l’élément au niveau supérieur du script à la fin du `body`, avant que le code de paquet ne charge. Mettez à jour le `sf-data-view-state`. La table écrit la raison à `emptyContext` avant que la vue des données ne émette l’événement.

| `detail.state` | Contenu du `table.emptyContext` |
|:---|:---|
| `empty` | `{kind, reset}` : `kind` accepte `no-access`, `nothing-found` ou `no-data` ; `reset` sur `nothing-found` accepte `search`, `filters` ou `both`. |
| `error` | `{caused}`: `true` lorsque l’utilisateur , recherche ou filtre a causé l’erreur |

La table traite directement les actions `retry`, `create` et `reset-query` portant `id` dans l’emplacement. Elle relance la requête, demande la création (avec le même contrôle de capacité `create-record` que le bouton de la barre d’outils) ou efface la cible de `reset`. Le code de la page peut donc se dispenser d’une seconde requête.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="Décisions">
  <sf-view-table slot="content" aria-label="Décisions">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // Juste avant que le code arrive.
  const words = {
    'no-data': ['Pas encore de décision.', [{id: 'create', text: 'Nouveau'}]],
    'nothing-found': ['Aucune solution trouvée', [{id: 'reset-query', text: 'Effacer la recherche', appearance: 'outline'}]],
    'no-access': ['Pas d’accès aux solutions', []],
    error: ['Impossible de télécharger les décisions', [{id: 'retry', text: 'Réessayer', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

Une table autonome sans `<sf-view>` ne montre que les états de non-enregistrement et d’erreur. Voir [État vide](/fr/guide/smart-components/data/#état-vide).

### Déroulement sur une page de liste

Sur `<sf-view-table>`, `vertical-scroll` détermine le défilement vertical : `self` fait défiler la table dans son cadre, `page` fait défiler la page. Sauf indication contraire de l’application, la vue applique `page` à la table. Sa hauteur s’adapte alors aux lignes et seule la page défile verticalement. Le défilement horizontal reste propre à la table, avec une barre fixée au bas de la fenêtre. La barre d’outils se fixe en haut et l’en-tête de la table, juste en dessous. Dans les réglages de la table, onglet « Vue », l’option « Épingler le filtre et l’en-tête » commande ce comportement ; elle est activée par défaut.

### Vue personnelle

Définir `preferences-key` sur `<sf-view>`, habituellement au nom de la collection, pour stocker la mise en page, le tri et la taille de la page comme un [Type personnel](/fr/guide/smart-components/view-preferences/) sous `sf-table/<preferences-key>`. Ces préférences s’appliquent avant la première requête, de sorte qu’il envoie le tri et la taille de la page de l’utilisateur et la première peinture contenant des colonnes de données utilise déjà leur mise en page. Le squelette initial n’a pas de colonnes de données. Sans clé, les préférences ne sont pas sauvegardées. La table déclare cinq champs de valeurs, `columnSettings`, `widths`, `view`, `sort` et `pageSize`, dans son manifeste (`persistence.view_preference`). Le serveur peut intégrer les cinq pour la première peinture. Voir la référence `<sf-view-table>` ci-dessous et [Vue personnelle → Champs de valeur](/fr/guide/smart-components/view-preferences/#champs-de-valeur).

### Préréglages et paramètres de colonnes

Les modifications émettent `sf-view-table-save` avec `kind: 'columns'`, `reason`, `tableSettingsKey` et la totalité du `columnSettings`. Une table autonome les envoie à l’application, qui les restaure sur la charge suivante via `setTableSettings(settings)`. Dans `<sf-view>`, les modifications écrivent toujours à la couche personnelle de l’utilisateur via `settings.save_personal` avec `base_revision` défini à la révision de la couche `data.column_settings.layers.personal`. Si l’hôte n’a pas fourni cette couche, la vue utilise la révision de `data.column_settings.target`. Sans qu’elle réponde `unavailable` localement. Inclure une couche personnelle avec une révision ou une version de `target` dans la réponse de la requête.

Outre `answer`, la réponse `conflict` fournit la révision actuelle de la couche (`current_revision`) et ses colonnes après modification (`columns`). La vue affiche `message` dans une notification et actualise sa révision de référence. Elle utilise les réglages de colonnes de `data.column_settings` si l’hôte les a transmis, sinon `current_revision` et `columns`. À défaut, elle recharge la liste pour récupérer la couche et sa révision. L’écriture suivante depuis cet appareil utilise ainsi la nouvelle révision.

Utilisez `saveColumnSettings(columnSettings, {shared, base_revision})` pour enregistrer la mise en page du code. `shared: true` écrit dans le calque partagé via `settings.save_shared` (qui requiert `shared-column-settings`). Sinon, il écrit dans le calque personnel. Seul le code de page peut enregistrer le calque partagé avec cet appel parce que la table n’offre pas de sélecteur de calque. `base_revision` remplace la révision lue ailleurs depuis le calque. Comme Reset dans les paramètres de la table, `resetColumnSettings()` écrit une mise en page vide `{}` contre la révision du calque personnel. L’hôte détermine les valeurs par défaut. Voir [Vue personnelle → Disposition de la table](/fr/guide/smart-components/view-preferences/#préférences-de-mise-en-page-de-la-table-et-calque-de-port) pour la persistance. `setTemplates(templates)` fournit des vues sauvegardées. Modifications sur l’onglet Présets émettent `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`), et `sf-view-table-template-delete` (`{key}`, une fois par préréglage). `sf-view-table-template-save` porte un préréglage unique du formulaire ou un tableau lorsque Apply modifie plusieurs présets. `<sf-view>` enregistre chaque préréglage avec `key` dans une intention distincte `view.save`.

Pour enregistrer une vue partagée, le code de la page émet `sf-data-view-saved-view-intent` sur `<sf-view>` avec `{key, label, revision, roles}` (`revision` et `roles` sont facultatifs). La vue transmet à l’hôte `view.save_shared` avec la requête courante, les colonnes et les réglages. Cette opération demande la capacité `shared-saved-views` et un port de version 1.1.0 ou ultérieure. Avec le port 1.0.0, la vue répond elle-même `unavailable`. `saveView({key, label, level: 'shared'})` effectue la même opération.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: 'En retard'},
}));
```

### Port hôte

`<sf-view-table>` reçoit les données par ses méthodes et exprime les intentions par des événements. Il ne possède aucune méthode `setHostPort()`. Connectez l’adaptateur de l’application à `<sf-view>` : `setHostPort(host)` accepte un objet contenant `version`, `capabilities` et une méthode `raise(intent, payload, {signal})` qui renvoie `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`. `<sf-view>` utilise le port `simai.dataview-port` en version 1.16.0 et accepte les adaptateurs de 1.0.0 à 1.16.0. Le manifeste `<sf-view-table>` indique la version 1.0.0 du port. Si aucun adaptateur n’a été fourni, `<sf-view>` en demande un une fois via `sf-host-port-request`.

L’hôte déclare ses capacités dans `capabilities`. La vue propose les actions correspondantes. Il en va de même pour la création d’un enregistrement (`create-record`) et les réglages personnels des colonnes (`personal-column-settings`) : à partir du port 1.10.0, le bouton de création et les réglages n’apparaissent que si l’hôte déclare ces capacités. Les versions antérieures les proposent par défaut. Depuis la version 1.11.0, l’écriture d’une valeur booléenne dans une cellule (`inline-edit`) et le déplacement des lignes (`row-reorder`) nécessitent aussi une déclaration. La version 1.12.0 précise le format des réponses (`sequence`, contenu d’un conflit et motifs reconnus), sans ajouter de capacités ni d’intentions. `column_settings` est requis uniquement si l’hôte déclare `personal-column-settings` ou `shared-column-settings` ; sinon, il peut omettre `column_settings` et la vue affiche directement les colonnes. La version 1.16.0 ajoute les niveaux des vues enregistrées et l’état personnel. Le menu regroupe les vues par niveau : `system` pour les vues du produit, `shared` pour les vues partagées et `personal` pour les vues personnelles. La modification d’une vue système crée une vue personnelle ; le port ne permet pas d’écraser la vue système. Si l’hôte déclare `personal-preferences`, sa première réponse à `query.change` contient `data.preferences` (taille de page, ouverture du panneau de vue, dernière vue ouverte et révision). `preferences.save` transmet ensuite uniquement les modifications. Pour les visiteurs sans cette capacité, la vue conserve cet état dans le navigateur. Ces ajouts sont facultatifs. Sur la table seule, `creatable`, `settings-menu` et `filter-templates` commandent les mêmes éléments.

L’adaptateur retourne une enveloppe avec des données dans `data`. Le port décrit l’enveloppe (`answer`) et chaque intention des données de réponse (`answer_data`). L’adaptateur transmet l’intention au serveur et retourne son enveloppe inchangée. Le serveur choisit `applied`, `conflict` ou `refused`. L’adaptateur convertit les erreurs HTTP en `unavailable`. Pour des intentions non prises en charge, le serveur retourne `unavailable` avec raison `capability-not-provided`.

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

L’application gère le transport, les sessions et la protection contre la contrefaçon de demandes croisées (CSRF). Le port définit l’intention, son `payload` et l’enveloppe de réponse.

- `answer` vaut `applied`, `conflict`, `refused` ou `unavailable` ; `message` est le texte destiné à l’utilisateur. Si l’accès à la liste est refusé (`refused`) ou si elle est indisponible (`unavailable`) et que la réponse à `query.change` contient un `message` non vide, la table utilise ce texte pour le titre de l’état vide (« Accès refusé ») ou de l’état d’erreur. La région d’état annonce le même texte, affiché sans interpréter de balisage. `unavailable` avec `message` supprime la notification d’erreur : l’état explique déjà la situation, par exemple « Préparation de la liste… ». Sans `message`, la vue affiche son message (« Données temporairement indisponibles ») et une notification.

Un refus (`refused`) signifie que l’accès est refusé seulement lorsque `reason` est absent ou est `forbidden`, `access_denied`, `scope_denied`, ou une raison d’hôte se terminant par `_access_denied` ou `_scope_denied`. Cela supprime les lignes, la barre d’outils, la sélection et Créer. D’autres raisons indiquent un problème de requête, par exemple `query_invalid` pour une recherche trop longue ou un filtre invalide. La liste affiche l’hôte `message` ou --Demande échouée, - , gardant la barre d’outils, la recherche et les filtres disponibles pour la correction. Il n’y a pas de notification de recouvrement.
- `reason` est une raison de refus ou d’indisponibilité lisible par la machine. L’hôte peut ajouter ses propres chaînes. En l’absence de `message` fourni par l’hôte, la vue utilise des messages localisés pour les raisons du port ci-dessous. Le message de l’hôte est prioritaire.

  | `reason` | Message de la vue |
  |:---|:---|
  | `capability-not-provided` | L’hôte ne prend pas en charge cette action. |
  | `confirm_required` | Confirmez d’abord cette action. |
  | `not-confirmed` | Action annulée. |
  | `port-not-connected` | Aucune source de données connectée. |
  | `no-base-revision` | Impossible d’enregistrer les réglages sans connaître leur version actuelle. Actualisez la vue. |
  | `record_invalid` | Enregistrement introuvable. |
  | `forbidden` | Droits insuffisants pour cette action. |
  | `stale-revision` | Les données ont changé. Actualisez la vue et réessayez. |

Pour d’autres raisons, la vue utilise un message générique basé sur le type de réponse, par exemple « Action refusée » pour `refused`.
- `sequence` dans une réponse `query.change` ou `query.count` fait écho au numéro de requête. La vue rejette les réponses aux requêtes périmées. Le cas de conformité `query-answer-names-its-sequence` vérifie cela.
- En cas de conflit, `current_revision` (la révision attendue pour l’écriture) se trouve à côté de `answer`, en dehors de `data`. Un conflit sur les réglages des colonnes contient également `columns`, les colonnes actuelles de la couche. Un conflit sur une action groupée contient `conflicts`, avec une entrée `{id, current_revision}` pour chaque enregistrement périmé. Sans `current_revision`, la vue recharge la liste.
- `data` contient les données du port : `columns`, `records`, `total`, `has_next`, `echo`, `column_settings` et les autres champs de son contrat. Les réglages de colonnes sont obligatoires uniquement pour les hôtes qui proposent des réglages personnels ou partagés. La vue traite comme une erreur toute réponse à une requête (`query.change`) dépourvue de `data`. Chaque réponse doit fournir `records` et `echo`. La première doit aussi transmettre `columns` : la vue conserve ces colonnes jusqu’à ce qu’une réponse les remplace. `total` est obligatoire sauf si l’hôte déclare `count-on-request`. Avec cette capacité, l’hôte peut éviter de compter les enregistrements et envoyer `has_next` à la place de `total`. Après une modification, l’hôte peut renvoyer uniquement les enregistrements modifiés dans `data.records` ou omettre `data` pour que la vue recharge la liste.
- Un refus motivé `confirm_required` comprend `data.confirm` avec `digest` et `summary`. La vue demande confirmation et répète l’intention avec confirmation jointe.

La première requête `query.change` s’exécute dès que `setHostPort()` reçoit l’adaptateur, avec `reason: 'host-connected'`. Son `payload` est `{sequence, query, reason}`, et la vue `query` contient toujours cinq champs. Les cas de conformité n’envoient que les champs qu’ils exercent (par exemple `page` et `per_page`), de sorte que l’hôte fournit des valeurs par défaut pour les valeurs manquantes.

| Champ `query` | Contenu attendu |
|:---|:---|
| `search` | Recherche de chaîne, vide par défaut |
| `filters` | Objet de valeurs de filtre, par défaut `{}` |
| `sort` | Array de `[{key, direction}]`, ou un tableau vide quand non trié |
| `page` | Page numéro, à partir de 1 |
| `per_page` | Taille de la page, par défaut 25 |

La pagination propose les tailles de `page-sizes` : 10, 20, 30 et 40 par défaut. La vue y ajoute la taille courante ; 25 reste donc disponible si elle est active. Pour proposer d’autres tailles, placez votre propre pagination dans l’emplacement : `<sf-pagination slot="pagination" page-sizes="25,50,100">`. `page-sizes` sur `<sf-view-table>` à l’intérieur de la vue reste sans effet.

Recherche, filtrage et tri de réinitialisation `page` à 1. `reason` identifie le déclencheur de la requête: `search`, `filter`, `sort`, `page-change`, `page-size-change`, `show-more`, `retry`, ou `after-write` (recharge après une mutation).

Les actions en ligne se présentent comme suit.

| Sélection de l’utilisateur | Objet |
|:---|:---|
| `view` pour un enregistrement | `record.open` |
| Une autre action pour un enregistrement | `record.mutate` avec la révision de l’enregistrement dans `revisions`, clé par l’ID de l’enregistrement comme une chaîne: `{"1": "r1"}` |
| Action de la barre d’outils de sélection ou sur plusieurs enregistrements ensemble | `bulk.apply_selected` |
| Créer le bouton | `view.create_record` |
| Case à cocher (capacité `inline-edit`) | `record.set` |
| Traîner des lignes dans une liste plate (capacité `row-reorder`) | `record.reorder` |

Si une action de ligne (`sf-view-table-apply`) ne figure pas dans `actions` sur l’enregistrement, la vue répond `action-not-allowed` sans interroger l’hôte. Une action groupée (`sf-pagination-apply` depuis la barre de sélection) passe toujours par `bulk.apply_selected`, même pour une seule ligne. Son identifiant, par exemple `bulk_delete`, peut être absent de `actions` : le contrôle des droits revient à l’hôte. La vue vérifie que chaque enregistrement sélectionné figure dans la réponse courante et joint sa révision. Elle rejette localement tout enregistrement absent. Seules les actions `view`, `edit` et `delete` ont un libellé fourni. Pour ses propres actions, l’application transmet les libellés et les icônes dans le catalogue `data.row_actions: [{id, label, icon}]` de la réponse. Une action sans entrée dans le catalogue affiche « Action » et la console signale son identifiant. L’application assure la navigation après `record.open` et `view.create_record`.

La page fournit les champs de filtre. La table affiche le bouton « Filtrer » si des champs sont définis, s’il existe des modèles enregistrés ou si un filtre est actif. La page insère `<sf-view-table>` dans l’emplacement `content` de la vue, puis appelle `setFilterFields(fields)` (voir [Recherche et filtre](#recherche-et-filtre)). La vue transmet le filtre appliqué à l’hôte dans `query.filters`.

Rappeler `setHostPort()` remplace l’adaptateur et recharge la liste. Si `raise` lève une exception ou si `signal` interrompt la requête, la vue affiche une erreur. Elle ignore les réponses périmées. Un refus `refused` sur `query.change` signifie que l’accès est refusé : la vue masque les anciennes lignes, la pagination, la barre d’outils (recherche, filtre et création) et la sélection. Elle affiche `message` en notification, en dehors du bloc « Accès refusé ». La prochaine réponse `applied` rétablit les outils et la sélection définis par l’auteur. En cas de `unavailable`, la vue affiche sa propre erreur et ignore `message`. Chaque réponse peut indiquer son `sequence`, même dans les états `refused` et `unavailable`. Sans cet identifiant, la vue associe la réponse à la requête courante.

Le port de la carte d’enregistrement (`<sf-view-properties>`) renvoie l’enregistrement directement dans la réponse sans `data`.

Le port définit l’intégration indépendamment de le composant.

| Section portuaire | Sommaire |
|:---|:---|
| Données | Colonnes, enregistrements avec révisions, actions autorisées et champs modifiables en ligne (`editable`), nombre total, écho de requête et paramètres de colonnes en couches |
| Écho de requête | Ce que l’utilisateur a sélectionné, ce que l’application a appliqué ou rejeté, recherche, tri, fenêtre et valeurs perdues lors du changement de vue |
| Intentions | Demandes, actions d’enregistrement, modifications en ligne, réorganisation des enregistrements, actions en vrac sur des enregistrements sélectionnés ou filtrés, paramètres personnels et partagés, préréglages et création |
| Capacités | L’application déclare support pour les vues sauvegardées, les paramètres de colonnes partagées, les actions en vrac filtrées, les actions d’enregistrement, la création, les paramètres de colonnes personnelles, les modifications en ligne et la réorganisation des lignes. |
| Réglages | Les calques `package`, `shared` et `personal`. Les écritures utilisent la révision des calques. La réinitialisation écrit une mise en page vide `{}` contre cette révision. |
| Vocabulaire des colonnes | Visibilité, ordre, largeur, largeur minimale, priorité lorsque l’espace est limité et rainure |

Chaque enregistrement fournit les actions que l’application autorise pour celui-ci. La vue propose uniquement ces actions. La version actuelle est [Port 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) avec son [Ensemble de contrôles](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json) ; les versions antérieures restent disponibles au même endroit. Une application peut déclarer sa compatibilité avec une version du port après avoir réussi tous les tests correspondants. Les règles d’intégration figurent dans [norme du port hôte](/fr/guide/standards/map/#port-hôte-simai-composite-host-port).

### Questions et événements pour le code de page

`changeQuery(patch, reason)` fusionne `patch` dans la requête courante et recharge la liste. `patch` contient les champs `query` `search`, `filters`, `sort`, `page` et `per_page`. `reason` est envoyé à l’hôte dans `payload.reason` et par défaut dans `query-change`. Seulement `page-change`, `page-size-change` et `show-more` préserver `page`. D’autres raisons la réinitialisent dans 1. `search` et `filter` marquent les requêtes initiées par l’utilisateur afin que les erreurs soient annoncées immédiatement. L’entrée de recherche de la barre d’outils reflète la requête quel que soit son origine. Par exemple, après `changeQuery({search: 'contrat'})` elle affiche le texte de recherche spécifié. `refresh(reason)` répète la requête courante.

| Événement | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`: `state` est `loading`, `populated`, `empty`, ou `error`. `message` contient le texte de notification de chargement, d’erreur ou d’hôte pour les lecteurs d’écran. |
| `sf-data-view-answer` | Réponse de l’hôte à toute intention : `{intent, answer, reason, message, data, sequence, effects, instance_id}`. Les champs omis de la réponse sont absents. |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`. La vue répond par `resetColumnSettings()`. |

### Exemple : Connectez une application

Dans cet exemple, `<sf-view>` communique avec l’application via le port hôte. Quelques lignes de JavaScript simulent les enregistrements et le délai de réponse. Sur votre page, `raise()` transmet les mêmes intentions au serveur et renvoie sa réponse dans la même enveloppe. Le sélecteur au-dessus de la table simule trois réponses : des données, un refus d’accès ou une panne du serveur. En cas de refus, la vue masque les lignes, la pagination et la barre d’outils, affiche le bloc « Accès refusé » et présente `message` dans une notification. En cas de panne, elle propose « Réessayer ».

:::example {id="smart-components/table/application" label="Vue reliée à l’application"}
:::

L’adaptateur exemple fonctionne comme suit:

- Il déclare la version de port `1.12.0` et les capacités `row-actions` et `personal-column-settings`. La vue cache les fonctionnalités non déclarées et n’envoie pas leurs intentions.
- Pour une intention non soutenue, il renvoie `unavailable` avec raison `capability-not-provided`. Les réponses aux requêtes, y compris les refus et les erreurs, font écho à la requête `sequence`.
- Pour `query.change` il retourne `applied` avec `data`: colonnes, enregistrements de pages, `total`, écho de requête, `row_actions` catalogue d’action, et paramètres de colonne avec le calque personnel.
- Il place les valeurs d’enregistrement directement sous les touches de colonne : `{id, revision, actions, name, owner, status, updated_at}`.
- Pour `record.mutate`, il ne retourne que les enregistrements modifiés, de sorte que la vue redessine ces lignes.
- Pour `settings.save_personal` il vérifie `base_revision` contre la révision de la couche personnelle et renvoie `conflict` sur l’inadéquation.
- Il rend les dates de cellules en utilisant `formatFieldValue(field, value)` sur le même objet (voir [Champs par type de propriété](/fr/guide/smart-components/field-renderers/)). Sans cela, la cellule conserve la valeur brute `2026-10-01T09:00:00Z`.

Enregistrez et interrogez les champs écho :

| Champ | Contenu attendu |
|:---|:---|
| `id`, `revision` | ID d’enregistrement et révision. La révision est incluse dans `revisions` pour `record.mutate`. |
| `actions` | Actions autorisées dans ce dossier particulier |
| `<Clé de colonne>` | Valeur de la cellule, avec le type spécifié par la colonne , `property_type` |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | Partie de la requête appliquée |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | Filtre sélectionné, filtre appliqué et champs rejetés |

### Réorganiser les lignes et éditer les cellules

Le port 1.11.0 ajoute les deux capacités en tant que fonctionnalités optionnelles. Les hôtes déclarant 1.10.0 continuent à fonctionner et ne sont pas proposés. Sur 1.11.0, activez-les dans `capabilities`.

**Modification dans une cellule (`inline-edit`).** Un enregistrement peut renseigner dans `editable` les clés des champs que l’utilisateur peut modifier sur place. Par défaut, aucun champ n’est modifiable. La vue définit `inline-edit` sur sa table ; un champ booléen de `editable` devient alors une case à cocher. Un clic émet l’intention `record.set` :

| Champ | Contenu attendu |
|:---|:---|
| `record_id` | Enregistrez l’ID, une chaîne ou un entier |
| `key` | Clé de champ |
| `value` | Nouvelle valeur, soit `true` ou `false` |
| `revision` | Dernière révision des dossiers observée |
| `confirm` | Confirmation digest si l’hôte le demande |

Une réponse `applied` peut inclure l’enregistrement courant dans `data.records`, et la vue redessine seulement cette ligne. Sinon, elle recharge la liste. Si une écriture affecte d’autres enregistrements, par exemple en faisant un champ requis, l’hôte peut initialement la refuser avec la raison `confirm_required` et `data.confirm`. La vue demande confirmation et répète l’intention avec `confirm`. Toute réponse autre que `applied` (`conflict`, `refused`, `unavailable`) laisse la valeur stockée dans la cellule.

**Réorganisation de la rotation (`row-reorder`).** Ceci ne s’applique qu’aux listes plates. Les mouvements d’arbres utilisent `node.move`. La vue définit `row-reorder` sur la table, montre immédiatement le nouvel ordre et soulève `record.reorder`:

| Champ | Contenu attendu |
|:---|:---|
| `record_ids` | IDs d’enregistrement déplacés dans l’ordre de glisser, au moins un, sans duplicata |
| `before` | Enregistrer à insérer avant, ou `null` pour la fin |
| `revision` | Révision du premier enregistrement déplacé |
| `confirm` | Confirmation digest si l’hôte le demande |

Une réponse `applied` peut inclure des enregistrements déplacés dans `data.records`. Sinon, la vue recharge la liste. Toute autre réponse, telle que `conflict` avec la révision en cours, restaure l’ordre précédent.

Le kit de conformité du port 1.12.0 a 44 cas. Trois modifications en ligne de couverture renvoient un enregistrement, des modifications confirmées et un ré-ordre contre une révision en panne. `query-answer-names-its-sequence` vérifie qu’une réponse à la requête identifie son `sequence`.

### Validation du serveur

Revalider les ID d’enregistrement, les actions, le tri, les filtres et les limites sur le serveur même lorsque le composant les a fournis.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## Accessibilité

- La table est une région nommée (`role="region"`). Définissez `aria-label` pour identifier la collection. `<sf-view>` nécessite son propre nom.
- Chaque action et menu icon-only a un nom accessible. `Escape` ferme les menus, les filtres et les dialogues de paramètres et restaure la mise au point au déclencheur.
- Utilisez `ArrowLeft` et `ArrowRight` sur le bouton de redimensionnement de la colonne pour changer sa largeur.
- L’arbre est une table avec rôle `treegrid`. Les lignes exposent leur niveau, position parmi les frères et sœurs, et état élargi. Sur une ligne, `ArrowRight` élargit un noeud effondré et `ArrowLeft` effondre un noeud exponentiel. Le toggle est nommé Expand ou Collapse.
- La liste compacte utilise le nom de la table. Les boutons de l’icône de barre d’outils ont des noms accessibles, et Filtre annonce également le nombre de conditions actives.
- Mettre à jour les données préserve la focalisation. Le chargement est annoncé comme un état et une erreur comme un message urgent.
- Pour les écrans étroits, ajustez la visibilité et la priorité des colonnes tout en préservant le texte lisible et les tailles cibles utilisables.

## Référence de l’API

Cette référence provient des manifestes de composants dans le paquet `view`, release `view-576ff3348e33`, construit sur la publication Framework `ui-da57c86bfa12`. Il met à jour avec la publication. Pour corriger une description, mettre à jour le manifeste.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

### `<sf-view>`

| | |
|:---|:---|
| Balise | `<sf-view>` |
| Objet | Vue des données gérées par l’élément avec une barre d’outils, une zone de contenu et une pagination autour d’un port de données dédié. |
| Contrat | `smart.view`, version `1.41.1` |
| Distribution | paquet `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur écrit `data-sf-skeleton="rows"` et rend son propre squelette pendant les chargements de données (voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

#### Attributs

- `template` — `string`. Par défaut: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `chrome` — `string`, par défaut `toolbar pagination select settings`. Liste des éléments à afficher, séparés par des espaces. `toolbar` et `pagination` appartiennent à la vue. `select` et `settings` correspondent aux colonnes de cases à cocher et de réglages de la table. La première alimente les actions groupées ; la seconde ouvre les réglages des colonnes. Une liste intégrée omet les deux par défaut. Une valeur vide masque tous ces éléments, par exemple dans une liste dont le conteneur fournit déjà le titre. La sélection peut être activée seule. `status` reste toujours disponible : en cas d’échec du chargement, une liste sans état d’erreur paraîtrait simplement vide. Depuis `sf-view` 1.32.0, `toolbar` peut contenir `search`, `filter` (avec signet et champs) et `look` (« Vue » et, pour la table, « Colonnes »). `pagination` peut contenir `page-size` (« 10 par page ▾ »). Sans indication particulière, tous les éléments internes restent visibles. Dès qu’un élément est nommé, seuls ceux qui sont énumérés apparaissent. Ainsi, `chrome="toolbar search pagination"` affiche uniquement la recherche dans l’en-tête et masque le choix de taille de page dans le pied de page. La même liste peut se transmettre dans le document de vue via `head.chrome` (éléments seuls), ou via `view.chrome = [...]` ou `view.setChrome([...])`. Le bouton « Filtrer » disparaît également si l’hôte ne décrit aucun champ de filtre.
- `head` — `string`, vide par défaut. Valeurs : vide ou `list`. Définit l’en-tête de la liste. Une valeur vide conserve la barre d’outils habituelle de la table. `list` affiche une ligne de titre avec le nom de la liste, le menu des vues, le mode de présentation via `sf-segmented`, « Colonnes » pour une table, « Vue » et le menu « ⋯ » si `describe().permissions` le permet. La ligne suivante contient « Filtrer » avec signet, les champs du filtre, « Effacer », la recherche (jusqu’à 20rem) et le menu « Créer ». Sur téléphone, une icône ouvre le choix du mode. L’en-tête affiche « Filtrer », la recherche et « + ». Les champs de filtre défilent horizontalement sur une ligne et les fenêtres s’ouvrent en panneaux inférieurs. Cet en-tête apparaît lorsque `chrome` inclut `toolbar`. La table masque alors sa propre barre et son bouton de réglages, mais conserve les menus de ligne.
- `heading` — `string`. Vide par défaut. Liste nom dans la ligne de titre de l’en-tête de la liste (`head="list"`). Par défaut dans la vue `aria-label`.
- `row-cap` — `integer`, par défaut `0`. Valeurs : 0 ou plus. Nombre maximal de lignes visibles dans une liste intégrée. Si certaines lignes sont masquées, une action « Tout afficher » apparaît. Zéro affiche toutes les lignes, comme sur une page de liste. Ce réglage est indépendant de la pagination de l’application (`page-size`) : il limite uniquement les lignes déjà présentes sur la page courante.
- `expected-columns` — `integer`. Par défaut: `4`. Valeurs: 1 ou plus. Nombre de colonnes squelettes avant la première réponse de l’application. Ceci décrit la forme de chargement seulement. Les colonnes réelles viennent dans la réponse. La page ou le serveur peut fournir le nombre prévu pour éviter un décalage de mise en page.
- `list-shape` — `string`. Vide par défaut. Conseil d’hôte pour la forme d’enregistrement de liste compacte sur les téléphones. Donnez le nombre de lignes par partie, en commençant par le titre, séparé par des espaces ou des virgules. Par exemple,         , 1 2 1 , réserve une ligne de titre et trois zones de champ, une couvrant deux lignes. Sans un indice, le squelette utilise une ligne pour chaque champ de titre et `list-fields`. Les valeurs courtes partagent des lignes en groupes de deux ou trois. Pour un titre et trois champs courts sur deux lignes,    , 1 1 , donne 85 px à 390 px de largeur au lieu de 109 px sans indice. Supporte jusqu’à 12 parties avec 1 à 8 lignes chacune. `resource` signifie une ligne de liste de ressources avec un titre et un sous-titre. D’autres valeurs utilisent la valeur par défaut. Lire depuis la vue ou son `sf-view-table`.
- `port-owner` — `string`. Vide par défaut. Composant composite contenant la liste. Inclus dans la requête de port afin que l’application connaisse le contexte. Identifie le composite, permettant la même valeur de liste dans d’autres emplacements.
- `port-record` — `string`. Vide par défaut. Enregistrement affiché par le composite contenant, inclus dans la requête de port de l’application.
- `port-group` — `string`. Vide par défaut. Grouper à l’intérieur du composite représenté par cette liste, inclus dans la requête de port d’application.
- `size` — `string`. Par défaut: `1`. Valeurs: `1/2`, `1`. Taille du bouton et du champ, également utilisés par la table, pagination, et barre de sélection: `1` ou le compact `1/2` utilisé dans les interfaces admin.
- `layout` — `string`. Par défaut: `auto`. Valeurs: `auto`, `table`, `list`, `board`, `cards`, `calendar`. Mode d’affichage des enregistrements: `auto` utilise une table où l’espace permet et une liste ci-dessous `list-below`. `table` et `list` vont aussi directement à la table. `board` affiche `sf-view-board` colonnes (`kanban` est lue comme `board`), `cards` affiche une grille `sf-view-cards`, et `calendar` affiche un `sf-view-calendar` mois, semaine, jour, ou liste. Un `layout` explicite sur la table est conservé. Une vue intégrée sans barre d’outils ou cet attribut reste en mode table.
- `layout-switch` — `boolean`, par défaut `false`. Sélecteur liste/table dans la barre d’outils (`layout-switch` sur `sf-view-table`). Le choix est conservé sous `preferences-key` et dans les réglages de la vue enregistrée (`settings.layout`), puis rétabli à sa réouverture. En dessous de `list-below`, seule la liste apparaît. Le sélecteur est également absent des vues sans barre d’outils.
- `list-below` — `number`. Par défaut: `600`. Largeur du conteneur de table en pixels au-dessous de laquelle `auto` affiche une liste (`list-below` sur `sf-view-table`).
- `quick-actions` — `string`. Videz par défaut. Jusqu’à trois ID d’action de ligne à afficher sous forme de boutons d’icônes (`quick-actions` sur `sf-view-table`). Les actions restantes entrent dans More. Les ID proviennent des actions de ligne de l’application et des icônes de `row_actions`.
- `row-open` — `string`. Par défaut: `title`. Valeurs: `title`, `row`. `row`: en cliquant sur une ligne en dehors de ses commandes, l’enregistrement s’ouvre par `record.open`, comme son titre (`row-open` sur `sf-view-table`).
- `column-search-placeholder` — `string`. Vide par défaut. Transféré comme colonne-recherche-placeholder à la table. Par défaut à son étiquette dans la langue de la page.
- `column-search-empty-text` — `string`. Vide par défaut. Transféré en texte colonne-recherche-vide-texte à la table. Par défaut à son étiquette dans le langage de la page.
- `column-move-label` — `string`. Vide par défaut. Transféré comme colonne-move-label à la table. Par défaut à son étiquette dans le langage de la page.
- `filter-apply-text` — `string`. Vide par défaut. Transféré en texte filtre-application à la table. Par défaut à son étiquette dans le langage de la page.
- `show-more-text` — `string`. Vide par défaut. Transféré comme show-more-text au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `selected-label` — `string`. Vide par défaut. Transféré comme étiquette sélectionnée au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `total-label` — `string`. Vide par défaut. Transféré comme étiquette totale au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `pages-label` — `string`. Vide par défaut. Transféré comme étiquette pages au composant pagination. Par défaut à son étiquette dans le langage page.
- `first-label` — `string`. Vide par défaut. Transféré en premier-label au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `previous-label` — `string`. Vide par défaut. Transféré comme pré-étiquette à le composant pagination. Par défaut à son étiquette dans le langage de la page.
- `page-label` — `string`. Vide par défaut. Transféré comme page-étiquette à le composant pagination. Par défaut à son étiquette dans la langue de la page.
- `next-label` — `string`. Vide par défaut. Transféré comme label suivant au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `last-label` — `string`. Vide par défaut. Transféré en dernier-étiquette à le composant pagination. Par défaut à son étiquette dans le langage de la page.
- `page-field-label` — `string`. Vide par défaut. Transféré comme page-champ-label à le composant pagination. Par défaut à son étiquette dans la langue de la page.
- `action-choose-label` — `string`. Vide par défaut. Transféré comme action-choisir-label à le composant pagination. Par défaut à son étiquette dans le langage de la page.
- `actions-label` — `string`. Vide par défaut. Transféré comme action-label au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `actions-region-label` — `string`. Vide par défaut. Transféré comme action-region-label à le composant pagination. Par défaut à son étiquette dans le langage de la page.
- `clear-selection-label` — `string`. Vide par défaut. Transféré comme un signe clair de sélection au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `page-size-label` — `string`. Vide par défaut. Transféré comme page-size-label au composant pagination. Par défaut à son étiquette dans le langage de la page.
- `pagination-aria-label` — `string`. Vide par défaut. Transféré comme aria-label à le composant pagination. La vue ès aria-label nomme la vue.
- `paging` — `string`. Par défaut: `both`. Valeurs: `pages`, `more`, `both`, `endless`. Mode de chargement de page: `pages` pour les numéros de page seulement, `more` pour la largeur complète Afficher plus de boutons sous la dernière ligne, `both` (par défaut) pour le bouton suivi de numéros de page et une plage comme « 1–20 sur 48 », ou `endless` pour le chargement automatique à la fin de la liste (disponible mais découragé pour les tables). Le choix de l’utilisateur sous Apparence est stocké par vue. La vue `layouts.table.paging` remplace cet attribut.
- `preferences-key` — `string`. Vide par défaut. Clé pour cette liste.Son image personnelle (SF.Preferences, `sf-table/<key>`): mise en page de la table, ordre de tri et taille de la page. Appliquée avant la première peinture et la requête. Habituellement le nom de la collection.
- `accept-files` — `boolean`. Par défaut: `false`. Permet de faire tomber les fichiers du bureau. La vue affiche une zone de dépôt pendant la traînée et émet sf-data-view-files-drop {files} sur la goutte. L’application télécharge les fichiers.
- `collection` — `string`. Vide par défaut. ID de la collection d’applications. Fournit la touche de préférence de la vue par défaut (composant.json settings.collection).
- `current` — `string`. Vide par défaut. ID de l’enregistrement ouvert sur la page. Sa ligne a `aria-current`. Définir cette valeur n’émet aucun événement (composant.json settings.current).
- `record-card` — `string`, vide par défaut. `id` du panneau `sf-view-properties` de la page. Un enregistrement ouvert depuis la liste ou le tableau s’affiche dans ce panneau à côté de la liste. La navigation suit l’ordre de la vue (`recordBeside`) et la fermeture rétablit le focus. Avec une valeur vide, la vue utilise `record.open` de l’hôte.
- `aria-label` — `string`. Par défaut: `Communication des données`.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### Propriétés du document de mise en page

Un nœud de type `smart.view` dans le [document de mise en page](/fr/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepte les éléments suivants :

- propriétés : `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

Les propriétés reprennent les valeurs et les types des attributs correspondants. Fournissez une chaîne pour un attribut de type chaîne (`"size": "1"` et non `1` ; un nombre est rejeté avec le diagnostic `schema_enum` ou `schema_type`). Utilisez `true` ou `false` pour un booléen.

#### Méthodes

- `refresh(args?: object|string)` — Renvoie `object`. Demande le résultat actuel défini avec un nouveau numéro de séquence.
- `changeQuery(args: object)` — Retourne `object`. Recherche, filtres, tri ou la fenêtre demandée.
- `openView(args: object|string)` — Retourne `object`. Ouvre une vue sauvegardée.
- `saveView(args: object)` — Retourne `object`. Enregistrer une vue personnelle ou partagée en utilisant view.save ou view.save_shared sur le port 1.1.0 ou plus tard. Lance TypeErreur sans clé et étiquette ou pour un niveau non pris en charge.
- `deleteView(args: object|string)` — Retourne `object`. Supprime une vue sauvegardée.
- `applyUnderFilter(args: object)` — Retourne `object`. Applique une action de brous.apply_under_filter à tous les enregistrements correspondant aux filtres actuels. Lance TypeErreur si confirméTotal diffère du total actuel.
- `resetColumnSettings()` — Retourne `object`. Réinitialise la mise en page de la colonne user=s en écrivant un calque personnel vide contre sa révision. L’application fournit les valeurs par défaut.
- `clearSelection()` — Retourne `object`. L’action `clear-selection`.
- `notify(args: object)` — Retourne `object`. Affiche une notification sur la carte ou la vide avec un texte vide. Refuss, conflits et non-disponibilité de l’application l’affichent automatiquement.
- `applyProjection(data: object)` — Retourne `null`. Affiche la réponse de l’application dans les trois emplacements.
- `saveColumnSettings(columnSettings: object, options?: object)` — Retours `object`. Ecrit les paramètres personnels ou partagés de la colonne contre leur révision via `settings.save_personal` ou `settings.save_shared`. Utilise la révision de base fournie, puis la révision de calque, puis la révision de cible de port. Au conflit, lit `current_revision` et les colonnes de calques à côté `answer`, comme requis par `simai.dataview-port` 1.12.0. Lire aussi `data.current_revision` et `data.column_settings`. Sans révision dans la réponse de conflit, recharge la liste.
- `setHostPort(host: object)` — Retourne `object`. Connecte un adaptateur d’application spécifique.
- `updateRecord(id: string|integer, patch?: object)` — Retourne `boolean`. Remplace localement une ligne sans requête. Les réponses contenant uniquement des enregistrements utilisent ce chemin automatiquement.
- `expandNode(id: string|integer)` — Retours `object`. Expand un noeud signalé pour avoir des enfants, en utilisant des données mises en cache ou en les demandant via arbore.expand.
- `collapseNode(id: string|integer)` — Retourne `null`. Effondre localement un noeud ouvert.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` — Retourne `object`. Charge la page suivante à un niveau : les nœuds racine utilisent une requête, les enfants utilisent arbore.expand avec le curseur parent.
- `openMoveDialog(record: object)` — Retours `object`. Demande de destinations autorisées via node.targets, permet à l’utilisateur de choisir un, et déplace l’enregistrement via node.move.

#### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-view-open` — `detail`: `{ id: any }`. L’action de la ligne de vue demande l’ouverture `{id}`. Cette requête est annulable. Si elle est acceptée, elle est suivie par l’application . `record.open`.
- `sf-view-deleted` — `detail`: `{ ids: array }` Notification après une suppression réussie: `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. Incendie après chaque réponse de port sur laquelle la vue agit, y compris les réponses locales pour les ports manquants, les capacités non déclarées et les actions non autorisées. Le code de page peut observer les résultats sans envelopper le port. Tous les champs de la réponse d’application originale passent à travers inchangé.
- `sf-view-state` — `detail`: `{ state: string, message: string, instance_id: string }`. Incendies sur chaque changement d’état de données (chargement, population, vide, erreur), avec le texte annoncé par la région en direct pour les pages affichant l’état ailleurs.
- `sf-view-tree` — `detail`: `{ intent: string, payload?: object }`. Les intentions déclarées du port d’arbre, `{intent, payload}`. L’héritage `sf-table-tree-intent` brûle une fois jusqu’au 2027-01-01 (aliases.json).
- `sf-view-files-drop` — `detail`: `{ files: array }`. Les fichiers de bureau ont été supprimés sur une vue avec des fichiers acceptés. L’application les télécharge indépendamment du port.
- `sf-pagination-count` — `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. Pagination demande un nombre total, la dernière page, ou une action filtrée alors que le nombre est inconnu. La vue lance des questions.count. L’application n’a pas besoin de gérer cet événement.
- `sf-view-save` — `detail` : `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. La page émet cet événement sur la vue pour enregistrer une vue partagée (vocabulaire 1.1.5, §9 `save`, `kind: view` ; port 1.1.0 ou ultérieur). La vue transmet `view.save_shared` avec la clé et le nom reçus dans l’événement. Les autres vues restent intactes. Les anciens noms `sf-view-saved-view-intent` et `sf-data-view-saved-view-intent` restent pris en charge jusqu’au 2027-01-01 et sont signalés dans `SF.deprecations`.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`. Evénement de table géré par la vue: une ligne ou une action en vrac a été sélectionnée. La vue vérifie les actions autorisées dans la ligne et envoie l’enregistrement.open (view), record.mutate (single range), ou group.apply_selected avec des révisions.
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. Evénement de table géré par la vue: une colonne a été redimensionnée, réorganisée, épinglée ou cachée. La vue écrit setings.save_personal. Sa table n’envoie aucune cible et n’offre aucun sélecteur de calque. Le code de page enregistre le calque partagé via saveColumnSettings(settings, {shared: true}).
- `sf-table-column-settings-reset` — `detail`: `{ target: string, tableSettingsKey: string|null }`. Événement de table géré par la vue: l’utilisateur a demandé des colonnes par défaut. La vue appelle resetColumnSettings pour écrire un calque personnel vide contre sa révision. L’application fournit des valeurs par défaut.
- `sf-table-create-intent` — `detail`: `{ item: string|null }`. Evénement de table géré par la vue: Créer ou un élément dans son menu a été sélectionné. Envoie view.create_record avec le détail inchangé.
- `sf-table-query-intent` — `detail`: `{ reason: any, context: object, sequence: integer }`. Evénement de table géré par la vue: le port d’entrée contextuel de la table a changé. La vue recharge en utilisant son propre numéro de requête.change et séquence.
- `sf-table-template-delete` — `detail`: `{ key: string }`. Evénement de table géré par la vue: un preset sauvegardé a été supprimé sur l’onglet Presets. Envoie view.delete avec sa clé, une fois par preset.
- `sf-table-template-save` — `detail`: `{ templates: array }`. Evénement de table géré par la vue: les préréglages de filtre ont été enregistrés (détail {templates}). Chaque préréglage avec une clé devient un saveView séparé (view.save) en utilisant la clé, l’étiquette, la révision, le niveau, les rôles, la mise en page et les paramètres.
- `sf-table-template-select` — `detail`: `{ key: string }`. Evénement de table géré par la vue: un préréglage différent a été appliqué sur l’onglet Présets. Envoie view.open avec sa clé et restaure ses champs de filtre enregistrés.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Demande un port d’application depuis la page une fois par connexion alors qu’aucun n’est joint. Les composants acceptant `setHostPort` suivent cette convention de sorte qu’un composant d’intégration n’a pas besoin de localiser l’élément et d’appeler une méthode. Répondez en appelant `setHostPort` sur la cible d’événement immédiatement ou ultérieurement.
- `sf-view-list-open` — `detail`: `{ reason: "row-cap", query: object }`. Demande la liste complète lorsqu’une limite de ligne cache certains enregistrements. Comprend la requête afin que l’application puisse ouvrir la vue complète avec les mêmes enregistrements. Le composant ne construit pas une URL.
- `sf-table-cell-set` — `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. Evénement de table géré par la vue: une case à cocher cellule a été toggled. Envoie record.set via simai.dataview-port 1.11.0 (inline-edit) avec record_id, clé, valeur et révision. Restaurer la case à cocher si la réponse n’est pas appliquée.
- `sf-table-rows-reorder` — `detail`: `{ ids: array, before: string|null, order: array }`. Evénement de table géré par la vue: les lignes ont été réordonnées par drag. La vue affiche immédiatement le nouvel ordre et envoie record.reorder via simai.dataview-port 1.11.0 (rorisation de la ligne).
- `sf-view-display-change` — `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. Sélection annulable d’un nouveau mode d’affichage dans l’en-tête de la liste (`head="list"`). Sauf annulation, la vue écrit `data-display`, change la mise en page (`switchLayout`, de la table au tableau Kanban ou inversement, tout en conservant la sélection et la fiche ouverte), et demande la nouvelle mise en page de l’hôte une fois avec `query.view {id, type}`. Les modes non pris en charge sont désactivés.
- `sf-view-settings-open` — `detail`: `{ id: "rights" | "export" | "record-field-add" }`. L’en-tête de la liste a demandé un paramètre géré par l’hôte : accès aux permissions ou exportation via le menu « ⋯ », ou « Ajouter un champ » dans les paramètres de champ d’enregistrement. L’hôte ouvre la page demandée.

#### Accessibilité

- Rôle: région (`region`).
- Un nom accessible est obligatoire.
- Clés : contrôles standard des formulaires et composants imbriqués.
- Focus: Mettre à jour les données préserve la focalisation.

#### Balisage minimal

```html
<sf-view aria-label="Enregistrements"><sf-view-table slot="content" aria-label="Enregistrements"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### Source

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| Balise | `<sf-view-table>` |
| Objet | Vue complète de la collection avec serveur avec recherche, filtres, paramètres de table, actions en rangée et en vrac, et pagination. |
| Contrat | `smart.view-table`, version `1.40.1` |
| Distribution | paquet `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur écrit `data-sf-skeleton="rows"` et rend son propre squelette pendant les chargements de données (voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

#### Attributs

- `template` — `string`. Par défaut: `default`. Valeurs: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `selectable` — `boolean`. Par défaut: `true`.
- `settings` — `boolean`. Par défaut: `true`.
- `actions` — `boolean`. Par défaut: `true`.
- `row-actions` — `boolean`. Par défaut: `true`.
- `creatable` — `boolean`. Par défaut: `true`. Créer et son menu de types à l’intérieur `actions`. La vue des données la désactive pour le port 1.10.0 hôtes sans `create-record`. Ce paramètre de table historique appartient désormais au conteneur (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Il reste disponible jusqu’au 2027-01-01. Une table autonome rapporte son utilisation une fois dans `SF.deprecations`.
- `filter-templates` — `boolean`. Par défaut: `true`. Enregistrer le filtre comme bouton prédéfini. La vue des données le désactive lorsque l’hôte ne stocke pas les vues sauvegardées. Ce paramètre de table hérité appartient désormais au conteneur (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Il reste disponible jusqu’au 2027-01-01. Une table autonome rapporte son utilisation une fois dans `SF.deprecations`.
- `settings-menu` — `boolean`. Par défaut: `true`. engrenage dans l’en-tête de la colonne de paramètres qui ouvre les paramètres de colonne. Sans elle, la colonne contient toujours chaque menu de ligne. La vue des données la désactive pour le port 1.10.0 hôtes sans `personal-column-settings`.
- `pagin` — `boolean`, par défaut `false`. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `filter-text` — `string`. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `clear-text` — `string`. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `search-placeholder` — `string`. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `create-text` — `string`. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `pagination-total` — `integer`, par défaut `10`. Valeurs : 0 ou plus. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `pagination-page-size` — `integer`, par défaut `10`. Valeurs : de 1 à 100. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `page-sizes` — `string`, par défaut `10,20,30,40`. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `context-menu-columns` — `integer`. Par défaut: `1`. Valeurs: 1–4. Nombre de colonnes dans le menu de paramètres. Par défaut à une à moins que l’application ne demande plus. Les versions plus anciennes lisent cette entrée directement, empêchant la valeur déclarée par défaut et l’application d’atteindre le menu.
- `remember-widths` — `boolean`. Par défaut: `false`. Souvenez-vous des largeurs de colonnes comme vue personnelle (SF.Preferences sous préférences-clé ou tables-settings-key) lorsque l’application ne les stocke pas. Double-cliquez sur un bord de colonne pour effacer sa largeur.
- `table-settings-key` — `string`. Vide par défaut. Longueur minimum: 1. La clé identifiant les paramètres enregistrés de la table. Vide revient à l’ID de l’élément, puis l’ID de l’instance, en gardant chaque paramètre de la table séparé. Une clé partagée par défaut écraserait les autres paramètres de la table.
- `data-state` — `string`. Par défaut: `auto`. Valeurs: `auto`, `loading`, `ready`, `populated`, `empty`, `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`. Vide par défaut.
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` — `boolean`. Par défaut: `true`. Affiche la barre d’outils intégrée. Un composite peut fournir sa propre emplacement de barre d’outils. Ce réglage de table historique appartient maintenant au conteneur (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Il reste disponible jusqu’au 2027-01-01. Une table autonome rapporte son utilisation une fois dans `SF.deprecations`.
- `stripes` — `boolean`. Par défaut: `false`. Alterner les lignes pour un large rapport en lecture seule, choisi par son auteur. Les paramètres d’apparence personnelle ne proposent plus cette option. La table fournit ses propres diviseurs de lignes, le remplissage en mode stationnaire et le remplissage de sélection.
- `pin-column-label` — `string`. Étiquette et bout d’outils pour la colonne Pin.
- `unpin-column-label` — `string`. Étiquette et tooltip pour la colonne Unpin.
- `column-move-label` — `string`. Nom accessible pour la poignée de réordre de colonne dans les paramètres. L’étiquette de colonne est annexée.
- `column-search-placeholder` — `string`. Nom du titulaire et nom accessible du champ de recherche au-dessus de la liste des paramètres de colonne.
- `column-search-empty-text` — `string`. Message affiché à la place de la liste des paramètres de la colonne lorsqu’aucun champ ne correspond.
- `vertical-scroll` — `string`. Par défaut: `self`. Valeurs: `self`, `page`. Choisissez si la table ou la page défile verticalement. Accepte l’une des deux chaînes.
- `filter-apply-text` — `string`. Libellé du bouton d’application du filtre. En présence d’un brouillon, il inclut le nombre de conditions qui changeraient. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `layout` — `string`. Par défaut: `auto`. Valeurs: `auto`, `table`, `list`. Affiche une table, une liste compacte ou `auto` (par défaut depuis 1.19.0), qui passe de table à liste ci-dessous `list-below` px de largeur du conteneur. `table` utilise toujours une table avec défilement horizontal et une première colonne fixe dans des conteneurs étroits. Avec `layout-switch`, le choix de l’utilisateur a priorité.
- `layout-switch` — `boolean`, par défaut `false`. Sélecteur liste/table (`sf-segmented` à deux icônes) avant « Créer » dans la barre d’outils. Le choix persiste dans les réglages de la table (`preferences-key`, `table-settings-key` ou `remember-widths`, sinon pour la page) et dans ceux de la vue enregistrée. Dans ce cas, `layout="table"` s’interprète comme `auto`. En dessous de `list-below`, seule la liste reste visible. Le conteneur gère désormais ce réglage via `sf-view`, `sf-pagination` et `sf-bulk-actions`. L’ancien réglage fonctionne jusqu’au 2027-01-01 ; une table autonome signale son utilisation une fois dans `SF.deprecations`.
- `list-below` — `number`. Par défaut: `600`. Largeur du conteneur en pixels au-dessous desquels le mode automatique utilise une liste compacte.
- `list-fields` — `number`. Par défaut: `3`. Nombre de champs sous le titre dans un enregistrement de liste compact, sélectionné par priorité de colonne.
- `quick-actions` — `string`. Videz par défaut. Jusqu’à trois identifiants d’action de ligne séparés par des virgules pour afficher comme boutons d’icône toujours visibles. Les actions restantes apparaissent sous Plus (`more_horiz`) à la place de l’icône du menu. Au-dessous de 37.5rem, les actions rapides se déplacent également dans le menu. Une action sans icône se traduit par un bouton texte.
- `row-open` — `string`. Par défaut: `title`. Valeurs: `title`, `row`. Activation de la ligne. `title` ouvre l’enregistrement depuis le lien titre, un double-clic, ou Entrée. Avec `row`, cliquer n’importe où sauf une commande de ligne ouvre l’enregistrement via la même intention de vue (`sf-view-table-apply view`) dans les modes table et liste.
- `size` — `string`. Par défaut: `1`. Valeurs: `1/2`, `1`. Taille du bouton et de la ligne: `1` ou compact `1/2` (32 boutons px, 14/20 texte). `size="1"` sur un élément à l’intérieur de la table prend la taille de la table.
- `preferences-key` — `string`. Vide par défaut. Clé pour la mise en page de la table personnelle (SF.Preferences, `sf-table/<key>`): ordre, visibilité, pinning et largeurs. La vue des données fait avancer sa propre clé. Retourne à la touche de réglage de la table. Sans aucune des deux touches, la table ne persiste pas la mise en page.
- `row-actions-visible` — `string`. Par défaut: `hover`. Valeurs: `hover`, `always`. Où apparaissent les boutons d’action de ligne: sur les lignes hovered, focalisées, ou courantes (hover, par défaut), ou sur chaque ligne (toujours).
- `drag-rows` — `boolean`. Par défaut: `false`. Permet de faire glisser les lignes en tant qu’enregistrements (application/x-sf-records+json). Le fait de faire glisser une ligne sélectionnée porte la sélection entière. Sinon, il ne porte que cette ligne.
- `row-reorder` — `boolean`. Par défaut: `false`. Permet de réorganiser la ligne par glisser. La chute émet sf-table-rows-reorder {ids, avant, commande}. La vue des données le définit lorsque l’application offre la réorganisation de la ligne.
- `inline-edit` — `boolean`. Par défaut: `false`. Active l’édition en ligne. Un champ booléen listé dans l’enregistrement `editable` devient une case à cocher. Double-cliquez ou F2 sur un champ court (choix, personne avec options, date, nombre ou argent) ouvre un menu d’options ou un petit éditeur avec Sauvegarder et Annuler. Emet tous deux `sf-view-table-cell-set {id, key, value, revision}` et attend l’hôte. Utilisez la carte d’enregistrement pour les champs longs. La vue des données définit l’attribut lorsque l’hôte offre `inline-edit`.
- `total` — `number`, par défaut `0`. Nombre d’enregistrements correspondant au filtre selon l’hôte. `aria-rowcount` sur la grille indique `total + 1` (en-tête compris), et la barre d’actions propose de sélectionner les N résultats. Avec zéro ou sans valeur, les lignes affichées constituent la liste complète.
- `row-offset` — `number`, par défaut `0`. Nombre d’enregistrements filtrés précédant la première ligne affichée, à partir de la deuxième page. Avec `total`, cette valeur permet à `aria-rowindex` de fournir la position de chaque ligne dans la liste. Zéro indique que la première ligne est le début de la liste. `sf-view` définit cette valeur en même temps que `total`.
- `current` — `string`. Vide par défaut. ID de l’enregistrement ouvert sur la page. Sa ligne reçoit `aria-current` et `data-current`. La configuration indique la ligne sans déplacer la focalisation ou émettre un événement (composant.json settings.current).
- `aria-label` — `string`. Par défaut: `Data table`. Longueur minimum: 1. Nom de table accessible. Lisez-le à partir des accessoires. La plate-forme reflète `aria-label`, donc element.ariaLabel retourne null sans l’attribut et masque la valeur calculée par le composant.
- `active-filter-fields` — `array` du `object`.
- `bulk-actions` — `array`. Actions groupées d’une table autonome (`{id, name}`). Si `sf-bulk-actions` est disponible dans les versions utilisées par la page, cette barre apparaît après les lignes avec le nombre de sélections, une action pour les effacer et l’option de sélectionner les N résultats. Sinon, les boutons à contour apparaissent au-dessus des lignes. Dans `sf-view`, la vue affiche la barre. `setBulkActions` est l’ancien nom des actions de la barre, pris en charge jusqu’au 2027-01-01.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `array` du `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` — `object`. La ligne de total des pieds est fournie par l’hôte.
- `selection` — `array`. Par défaut: `[]`. IDs de lignes sélectionnés dans l’ordre des lignes.

#### Propriétés du document de mise en page

Un nœud de type `smart.view-table` dans le [document de mise en page](/fr/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepte les éléments suivants :

- propriétés : `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- Données: `columns`, `rows`.

Les propriétés reprennent les valeurs et les types des attributs correspondants. Fournissez une chaîne pour un attribut de type chaîne (`"size": "1"` et non `1` ; un nombre est rejeté avec le diagnostic `schema_enum` ou `schema_type`). Utilisez `true` ou `false` pour un booléen.

#### Méthodes

- `addRows(args: object|list)` — Retourne `object`. Ajoute une page de backend dans Afficher plus de mode.
- `applyQueryResult(args: object)` — Retourne `boolean`. S’applique aux lignes pour la dernière requête contextuelle en attente. Renvoie `false` et ne modifie pas une séquence discontinue, dupliquée ou inconnue.
- `clearSelection()` — Retourne `object`. Efface cette instance s’applique à la sélection explicite. Emit le port de sélection une fois si elle a changé.
- `requestActionIntent(args: object)` — renvoie `object`. Émet une demande d’action typée pour une ligne ou une sélection. L’application contrôle les droits et exécute l’action. Des arguments invalides déclenchent `TypeError` avant tout envoi.
- `requestCreateIntent(args?: object|string)` — Retourne `object`. Emits `sf-table-create-intent` pour le bouton primaire (`null`) ou un ID de menu de création déclaré.
- `requestRetry()` — Retourne `object`. Demande une réessayer après une requête de données échouée.
- `setSort(args: object)` — Retourne `object`. Affiche le tri courant de l’application dans les en-têtes sans émettre d’événement. Utilisez (null, null) pour le effacer.
- `toggleTreeRow(args: object)` — Retours `object`. Signale une ligne d’arbre étendue ou effondrée (sf-table-tree-toggle).
- `requestTreeMore(args: object)` — Retourne `object`. Demande la page suivante d’un niveau d’arborescence (sf-table-tree-more).
- `focusRow(args: object|string)` — Retourne `object`. Affiche et concentre une ligne, la grille s’arrête seulement dans l’onglet.
- `setLayout(args: object|string)` — Retourne `object`. Définit la liste ou le choix de la table de l’utilisateur comme le commutateur. Enregistre et l’affiche immédiatement. Rejete d’autres valeurs et ne fait rien si elle est déjà sélectionnée.
- `scrollToRow(args: object)` — Retourne `object`. Défile une ligne dans la table, la rendant d’abord si elle est hors de la fenêtre actuelle. Préserve focus. Retourne `applied` ou `rejected` pour un `id` inconnu.
- `getActiveFilterFieldKeys()` — Retourne `array`. Retourne les champs de filtre visibles dans l’ordre des champs d’application.
- `getColumnSettings()` — Retourne `object`. Lit les modifications des paramètres de la colonne actuelle.
- `getFilterPayload()` — Retourne `object`. Lit le projet de filtre actuel pour la validation de la requête côté application.
- `getInstanceId()` — Retourne `string`. Renvoie l’identifiant de l’instance: l’auteur `id` si défini, sinon un compteur interne. Utilisé pour dériver les ID, la clé de réglage de retour et le portail.
- `getQueryContext()` — renvoie `object` | `null`. Renvoie le dernier contexte immuable reçu via le port d’entrée de contexte, ou `null`.
- `getSelectedRecordIds()` — renvoie `array` de `string` | `integer`. Lit les identifiants typés des enregistrements sélectionnés dans le résultat courant, sans parcourir le DOM.
- `getSort()` — Retourne `object`. Lisent l’ordre de tri indiqué dans les en-têtes.
- `getToolbarActions()` — Retourne `array`. Retourne une copie des actions de la barre d’outils déclarée.
- `requestContextQuery(sequence: integer)` — Retourne `object`. Méthode de portage de contexte interne. Emits `sf-table-query-intent` pour le contexte actuel avec un nouveau numéro de séquence en attente.
- `setActiveFilterFields(keys: array)` — Retourne `object`. Affiche exactement ces champs de filtre dans le préréglage sélectionné. L’ouverture d’une vue sauvegardée restaure les champs listés dans settings.filter_fields.
- `setBulkActions(actions: array)` — Retourne `object`. Définit les actions pour les lignes sélectionnées avec une étiquette et un code pour chacune. Leurs boutons sont désactivés jusqu’à ce que les lignes soient sélectionnées.
- `setColumns(columns: array)` — Retours `object`. Remplace les colonnes canoniques fournies par le moteur.
- `setCreateItems(items: array)` — Retourne `object`. Définit la division des éléments du menu de bouton ({id, name} seulement). Sans éléments, le bouton n’a pas de flèche déroulante.
- `setDataState(state: string)` — Retourne `object`. Interchange l’état d’affichage entre auto, chargement, population, vide et erreur.
- `setFilterFields(fields: array)` — Retourne `object`. Définit les champs de filtre et les boutons du serveur.
- `setRows(rows: array)` — Renvoie `object`. Remplace les lignes de résultat du moteur actuel.
- `setTableData(patch: object)` — Retourne `object`. Mettre à jour les colonnes, lignes ou états de table fournis.
- `setTableSettings(settings: object)` — Retourne `object`. Applique les paramètres de colonne sans demander de sauvegarde.
- `setTemplates(templates: array)` — Retourne `object`. Applique les préréglages de filtre et de vue sauvegardés.
- `setToolbarActions(items: array)` — Retourne `object`. Actions de menu de la barre d’outils personnalisées: `{id, label, icon?, href?}`. `href` doit pointer vers le même site. Sans actions, il n’y a pas de bouton de menu.
- `sfPortInput(port: any, value: array, meta: object)` — Retours `null`. Recevoir les enregistrements sélectionnés de `sf-composition-scope` (`record-ids.v1`). Un port ou une valeur invalide soulève `TypeError` et laisse l’état inchangé.
- `isTree()` — Retourne `boolean`. Indique si les lignes forment un arbre. Au moins une ligne a __tree écrit par la vue des données depuis la hiérarchie de l’application.
- `treeColumnKey(columns?: array)` — renvoie `string` | `null`. Colonne portant l’arborescence : colonne de titre ou première colonne de données.

#### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-view-table-select` — `detail` : `{ ids: array }`. Modification de la sélection explicite, y compris la désélection. Un événement par modification. Vocabulaire §5 `select {ids}`. Jusqu’au 2027-01-01, l’ancien événement `sf-port-output` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-apply` — `detail` : `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. Action sur une ligne ou sur la sélection, `{action, scope: entry | selection, ids, revisions}`. L’hôte détermine le résultat. Vocabulaire §5 `apply`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-action-intent` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-save` — `detail` : `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. Réglages personnels des colonnes. Vocabulaire §5 `save {kind: columns, reason, columnSettings, tableSettingsKey}`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-column-settings-change` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-column-settings-reset` — `detail`: `{ target: any, tableSettingsKey: string|null }`. L’utilisateur a demandé des colonnes par défaut. La table efface sa disposition persistante et laisse les valeurs par défaut à l’application ou à la vue des données, qui réinitialise la couche personnelle et fournit les valeurs.
- `sf-view-table-create` — `detail` : `{ item?: string|null }`. Activation du bouton « Créer » ou d’une option du menu de création. Vocabulaire §5 `create {item}`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-create-intent` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`. Demande de nouveaux résultats après que l’utilisateur ait appliqué un filtre, supprimé une puce ou réinitialisé le filtre. La vue des données envoie requête.change avec des filtres de valeurs. Le détail de l’événement contient la table getFilterPayload(): le préréglage sélectionné est les propres champs de données suivis de ces quatre.
- `sf-view-table-query` — `detail`: `{ reason: string, context: object, sequence: integer }`. Composition contexte requête de port d’entrée, `query {reason, context, sequence}`. L’héritage `sf-table-query-intent` brûle une fois avec ses données originales jusqu’au 2027-01-01 (aliases.json).
- `sf-view-table-refresh` — aucune donnée. Activation du bouton de nouvelle tentative après l’échec du chargement de la liste. Vocabulaire §5 `refresh`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-retry` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-search-change` — `detail`: `{ search: string }`. Demande de résultats après un changement de recherche.
- `sf-view-table-sort-change` — `detail`: `{ key: string, direction: "asc" | "desc" | null }`. L’utilisateur a activé un en-tête triable. Direction cycles à travers asc, desc, et null (non trié). La table marque l’en-tête. L’application réorganise ou recharge les lignes.
- `sf-view-table-template-delete` — `detail`: `{ key: string }`. L’utilisateur a supprimé les préréglages enregistrés dans l’onglet Présets et sélectionné Appliquer. L’application supprime la vue sauvegardée. Un événement par préréglage supprimé.
- `sf-view-table-template-save` — `detail`: `{ templates: array }`. Demande d’enregistrement d’un ou plusieurs préréglages de filtre (commande, pinnage, suppression, drapeaux par défaut ou sélectionnés, ou données). detail {templates} contient une ou plusieurs entrées. Chargement d’une vue sauvegardée émet sf-table-template-select.
- `sf-view-table-template-select` — `detail`: `{ key: string }`. L’utilisateur a appliqué un préréglage différent sur l’onglet Présets. L’application charge la vue sauvegardée.
- `sf-view-table-toolbar-action` — `detail`: `{ action: string, href?: string|null }`. Requête annulable après que l’utilisateur ait sélectionné une action de menu personnalisée de la barre d’outils. Le composant suit son href du même site à moins que l’application n’appelle preventDefault.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail` : `{ id: any, expanded?: boolean }`. Ouverture ou fermeture d’une ligne de l’arborescence. Vocabulaire §5 `expand {id, expanded}`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-tree-toggle` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-load-more` — `detail` : `{ direction: any, parent: any, cursor: string|null }`. Demande de la page suivante pour un niveau de l’arborescence. Vocabulaire §5 `load-more {direction: after, parent, cursor}`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-tree-more` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-rows-drag` — `detail`: `{ ids: array, source: string|null }`. Les lignes avec des lignes de traînées sont traînées vers une cible comme un arbre. Les données de traînée contiennent les mêmes {ids, source} que l’application/x-sf-records+json.
- `sf-view-table-move` — `detail` : `{ ids: array, before: any, order: array }`. Changement de l’ordre des lignes. Vocabulaire §5 `move {ids, before, order}`. Jusqu’au 2027-01-01, l’ancien événement `sf-table-rows-reorder` est également émis une fois avec ses données d’origine (aliases.json).
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`. Une cellule en ligne a été modifiée par une case à cocher, un menu d’option ou un popover. Comprend l’enregistrement, le champ, la nouvelle valeur et la révision de l’enregistrement.
- `sf-view-table-view-change` — `detail`: `{ view: object, everywhere: boolean }`. L’apparence de la table a changé (densité, mode monoligne, diviseurs). `view` est l’apparence complète. `everywhere` est `true` pour toutes les listes de ce type (priorité personnelle partagée, par défaut), ou `false` pour cette liste seulement.
- `sf-view-table-window` — `detail`: `{ first: integer, last: integer }`. Les lignes de rendu dans une longue liste ont été modifiées. `{first, last}` contient leurs positions de liste.
- `sf-view-table-layout-change` — `detail`: `{ layout: "list" | "table" }`. L’utilisateur a changé de liste et de table ou appelé `set-layout`. Le choix est déjà enregistré. `sf-view` le stocke avec la vue.
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`. L’utilisateur a ouvert un enregistrement via son titre, double-clic, ou Entrée (`newTab: false`), ou utilisé une touche de modification ou un clic intermédiaire sur un titre lié (`newTab: true`). Feu à côté de l’intention de la vue. L’hôte ouvre la carte d’enregistrement ou navigue vers l’URL.

#### Vue personnelle

La clé `sf-table/<preferences-key>` partagée par des éléments de ce type est `sf-table/*`, avec la version de format `v: 1`. La mention « Oui » pour le premier affichage signifie que le serveur peut inclure ce champ dans le bloc `data-sf-preferences`.

| Champ | Type | Écrit par | Pour la première peinture | Contenu attendu |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | oui | La mise en page de l’utilisateur est cochée par colonne : `visible` (Booléen), `width` (Longueur du CSS), `order` (nombre) et `pinned` (`start` ou `end`). |
| `widths` | `object` | `sf-view-table` | oui | Largeurs ajustées par l’utilisateur, avec la touche de la colonne `"<N>px"`. Les largeurs persistent même sans `preferences-key` si la table a `remember-widths`, en utilisant la propre clé de la table. |
| `view` | `object` | `sf-view-table` | oui | Aspect de la table: densité (`normal` ou `compact` pour la liste complète, avec pré-1.30.0 `spacious` interprété comme `normal`), rayures, diviseurs, `singleLine`, et `stickyHead`. Sous `sf-table/*` c’est l’apparence de l’utilisateur pour toutes les tables, lue sous cette table , la clé propre. |
| `sort` | `array` | `sf-view` | oui | Tri choisi par l’utilisateur : `[{key, direction}]`. La vue contenant des données lit et l’écrit de sorte que la requête initiale utilise l’ordre préféré. |
| `pageSize` | `integer` | `sf-view` | oui | Taille de page sélectionnée par l’utilisateur. La vue de données lit et l’écrit de sorte que la requête initiale demande cette taille. |

#### Accessibilité

- Rôle: grille.
- Un nom accessible est obligatoire.
- Clés: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, touches fléchées. `ArrowLeft` et `ArrowRight` redimensionner la colonne focalisée si elle est redimensionnable.
- Focus: Les boutons d’icônes et les popovers ont des noms accessibles. Les popovers restent dans le port de vue, se ferment avec Échap et restaure la focalisation au déclencheur.

#### Balisage minimal

```html
<sf-view-table aria-label="Enregistrements" table-settings-key="package.records"></sf-view-table>
```

#### Source

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## Voir aussi

- Recettes : [« Sélection de lignes et actions groupées »](/fr/recipes/remove/bulk-actions/), [« Barre d’outils au-dessus d’une liste »](/fr/recipes/find/list-toolbar/)
