---
title: "Calque de l’éditeur"
description: "Superposez à la page des cadres, des libellés, une barre d’actions, des points d’insertion et un arbre représentant sa structure."
---

# Calque de l’éditeur

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

La surcouche permet de modifier une page directement dans le rendu du Composition Document. Elle affiche des cadres au survol et à la sélection, le libellé et les icônes du bloc, une barre d’actions, un point d’insertion à la jonction des blocs et un arbre utilisable au clavier. La surcouche conserve le contenu de la page : avec ou sans éditeur ouvert, son rendu correspond à la page publiée.

## Exemple

:::example {id="smart-components/composition-overlay/overview" label="Sélection d’un bloc"}
:::

## Balisage

Placez la surcouche avant le canevas et indiquez sa cible avec `for` :

```html
<sf-editor-overlay for="canvas" label="Structure de la page"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">À propos</h3>
  </section>
</div>
```

Le canevas est l’élément qui contient le HTML produit par `SF.Composition.render`. Chaque nœud du Document porte `data-sf-composition-id` dans ce HTML. Indiquez le `id` du canevas avec `for` ou transmettez-le explicitement avec `attach({canvas})`. Le chargeur de SIMAI Framework charge la surcouche à la demande sur les pages où la balise `sf-editor-overlay` est présente. Attendez `customElements.whenDefined('sf-editor-overlay')` avant d’appeler ses méthodes.

Placez la surcouche avant le canevas dans la même zone défilante. L’arbre arrive en premier dans l’ordre de `Tab` et les cadres et la barre défilent avec le contenu. La surcouche est un bloc de taille nulle. Dans un parent flex ou grid avec `gap`, elle crée néanmoins un `gap` supplémentaire : privilégiez un conteneur en affichage bloc ordinaire.

`setDocument({document, options: {describe}})` transmet le Document. `describe(node)` renvoie le libellé et les badges du nœud sous la forme `{label, badges}`, par exemple `{label: 'En-tête', badges: ['Partagé']}` pour un bloc partagé entre plusieurs pages. À défaut de libellé, la surcouche affiche `id` du nœud. Elle affiche au maximum quatre badges.

## Comportement

### Actions

`setActions({actions})` définit jusqu’à 16 actions pour le nœud sélectionné. Seuls `id`, conforme au motif `^[a-z][a-z0-9-]{0,63}$`, et `label` sont obligatoires.

La barre commence par l’icône et le nom du bloc sélectionné, fournis par `describe(node)` (`{label, icon}`). Un nom long est tronqué avec des points de suspension. Aucun libellé ne se superpose au-dessus du cadre : une action comme « Réglages » ouvre le panneau latéral de l’application. Ensuite viennent les actions à icône. Les voisines qui ont la même valeur de `priority` forment un groupe ; la poignée `drag_indicator` forme un groupe à part. L’espacement entre boutons vaut 4 et un trait de 1 px sépare les groupes. Jusqu’à cinq actions à icône tiennent dans la barre. Les autres et toutes les actions sans icône vont dans « ⋯ », le menu « Plus ». L’application définit les actions fréquentes en leur donnant une icône et en les plaçant en tête.

- `icon` nomme l’icône. Le bouton est un `sf-icon-button` de taille `1/2` (32 px, ou 44 px sur téléphone). `label` fournit son nom accessible, et l’infobulle affiche `label` et le raccourci. Une action sans icône devient une entrée du menu « Plus » ;
- `priority` détermine quels groupes passent dans « Plus » lorsque la largeur manque. Les groupes sans priorité passent en premier, puis ceux dont la valeur numérique est la plus élevée. `"pin"` et la poignée restent toujours visibles ;
- `shortcut` affiche les touches dans l’infobulle, par exemple `⌥↑`, `⌥↓`, `⌘D`, `⌫` ou `Enter`. Tant que le focus est dans l’arbre, la barre ou le cadre, le raccourci déclenche l’action du bouton pour le nœud sélectionné. `⌘` signifie Commande ou Contrôle, `⌫` signifie Retour arrière ou Suppr ;
- `disabled` désactive visuellement le bouton sans déplacer ses voisins et rend le raccourci inactif ;
- `tone: 'danger'` colore uniquement l’état de survol ;
- une action avec l’icône `drag_indicator` fournit la poignée de déplacement du bloc (voir « Insertion et déplacement »).

Sur téléphone (largeur inférieure à `sm`, soit 32 rem), la barre s’installe au bas de l’écran. Ses boutons mesurent 44 px et un « + » insère un bloc après la sélection. La poignée est masquée.

Une activation émet `sf-editor-overlay-apply` avec `{action, scope: 'entry', ids}`. L’application décide de l’opération à effectuer sur le nœud. La barre met à jour ses boutons sur place selon `id`. Des appels répétés à `setActions` conservent le focus et l’infobulle, même si l’application le rappelle après chaque modification.

`placement` règle la position de la barre. Par défaut, `top` l’aligne au-dessus du bord droit du bloc sans le couvrir, quelle que soit la largeur. Laissez au-dessus de la zone défilante au moins 40 px plus l’espacement pour la barre du premier bloc ; sinon, elle se place sous celui-ci. `side` préfère le côté du bloc lorsque l’application y réserve de la place et revient au-dessus si l’espace manque. Pour un bloc plus haut que l’écran, la barre reste au bord de la zone visible tant que le bloc apparaît.

Sélectionnez un paragraphe. Les boutons permettent de le déplacer, de le dupliquer ou de le supprimer. Au clavier, utilisez `⌥↑`, `⌥↓`, `⌘D` et `⌫`. Aux extrémités, les actions de déplacement impossibles restent visibles mais désactivées.

:::example {id="smart-components/composition-overlay/actions" label="Barre d’actions du bloc sélectionné" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### Sélection d’un nœud

Une sélection par la souris, le clavier ou `select({id})` émet `sf-editor-overlay-select` avec `{ids, id}` et, pour l’hôte de composition, `node_id`. `null` indique que la sélection a été effacée. `select({id, options: {emit: false}})` sélectionne le nœud sans événement, par exemple après une sélection dans le panneau latéral. Le survol dessine un contour de 1 px et la sélection un contour de 2 px. Le contenu conserve ses couleurs sans voile ni fond.

Un second clic sur le nœud sélectionné, un double-clic ou `Enter` dans l’arbre émet `sf-editor-overlay-open` avec `trigger`, dont la valeur est `click`, `dblclick` ou `enter`. L’application ouvre alors ses propriétés ou son éditeur.

Essayez la sélection et sa suppression dans l’[exemple en début de page](#exemple).

### Insertion et déplacement

Un seul point d’insertion apparaît à la fois : un trait fin et un bouton « + » de 24 px à la jonction des blocs sous le pointeur. Il reste visible 140 ms après le départ du pointeur pour laisser le temps d’atteindre le bouton. Seul ce dernier capte les clics ; les blocs sous le trait restent accessibles. Après la barre d’actions, le clavier atteint un seul point, derrière le bloc sélectionné. Choisir une position émet `sf-editor-overlay-insert` avec `{parent, slot, index}` (qui conserve aussi `parent_id` pour l’hôte de composition). Un glissement depuis la bibliothèque ajoute `{item, from, mode}`, qui précise l’élément, la liste source et le mode. `accepts` énumère les groupes [`sf-sortable`](/fr/smart/editor/sortable/) acceptés par le canevas. Faites glisser un bloc par l’action dotée de l’icône `drag_indicator`. Le bloc s’atténue, une ligne marque la destination et le canevas défile près de ses bords. `Escape` annule. À défaut de cette action, sur un canevas avec `for`, le libellé du nœud sélectionné sert de poignée. Le déplacement émet `sf-editor-overlay-move` avec `{ids, id, parent, position, slot}` : `position` indique la position parmi les autres voisins, le bloc déplacé étant exclu. Pour l’hôte de composition, `node_id`, `parent_id` et `index` sont aussi conservés. Un clic sans mouvement ne déclenche pas de déplacement.

Lorsqu’un nouveau Document ou une nouvelle liste de nœuds modifie l’ordre, ajoute ou retire un nœud, les blocs et le cadre rejoignent leur position en 180 ms. Avec `prefers-reduced-motion`, le déplacement est instantané.

`setDropFilter({filter: (place, item) => boolean})` masque les destinations que l’application refuserait. Le Document effectue la validation finale. `setInsertionTarget({target: {parent_id, slot, index}})` marque sur le canevas la position où l’application insérera le bloc ; `{target: null}` efface ce repère.

Survolez la jonction entre deux paragraphes et cliquez sur « + » pour en insérer un. Vous pouvez aussi sélectionner un paragraphe et le faire glisser par sa poignée. Le journal indique la destination et le déplacement.

:::example {id="smart-components/composition-overlay/insert-move" label="Insertion et déplacement de paragraphes" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### Canevas dans un cadre

Pour un canevas dans un iframe de même origine, indiquez son `id` dans `frame` au lieu de `for`, ou appelez `attachFrame({iframe})`. L’application fournit la liste à plat des nœuds via `setNodes({nodes, options: {describe}})` : la surcouche ne lit pas le document interne. `describe(node)` renvoie le libellé et les badges de chaque nœud. Les cadres, la barre d’actions, les points d’insertion et l’arbre clavier se superposent à l’iframe comme à un canevas ordinaire. Au niveau racine, `parent_id` dans `sf-editor-overlay-insert` est vide et `slot` vaut `default`.

Pour modifier sur place un nœud éditable, utilisez `Enter` dans l’arbre ou appelez `edit({id})`. Ce mode édite une chaîne simple : `Enter` enregistre, `Escape` annule. `sf-editor-overlay-change` transmet la valeur enregistrée avec `id`, `value` et `previous`. Annuler l’événement restaure le texte précédent. Si l’application actualise le contenu de l’iframe sur place, appelez ensuite `setNodes` : les nœuds rejoignent leurs positions sans recharger le cadre. Dans l’iframe, Espace ne commence pas un déplacement ; utilisez les raccourcis d’action configurés par l’application (`⌥↑`, `⌥↓`).

Les exemples de la documentation s’exécutent dans des cadres isolés. La surcouche ne peut donc pas accéder à un iframe imbriqué pour en faire une démonstration en direct sur cette page. En dehors de l’accès au cadre, le comportement correspond aux exemples précédents.

### Appliquer les modifications dans l’application

Les événements transmettent l’intention de l’utilisateur. L’application modifie le Document, l’enregistre avec la révision attendue, le valide, actualise le canevas et transmet le Document mis à jour à la surcouche.

Après le chargement, `SF.CompositionOverlay` expose `OVERLAY_EVENTS` pour les noms d’événements, `overlayNodes(document)` pour les nœuds dans l’ordre du Document et `checkOverlayActions(actions)` pour valider les actions avant de les passer à la surcouche.

### Libellés

La surcouche lit les libellés de l’arbre, de la barre et des annonces dans le dictionnaire de la langue de la page. Utilisez `setMessages({messages})` pour les personnaliser.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['Partagé'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: 'Déplacer', icon: 'drag_indicator'},
  {id: 'move-up', label: 'Monter', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: 'Supprimer', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## Accessibilité

- L’arbre de structure (`role="tree"`) permet d’utiliser le canevas au clavier. Donnez-lui un nom avec `label`, par exemple « Structure de la page ».
- Haut et Bas parcourent les nœuds dans l’ordre du document. Gauche atteint le parent et Droite le premier enfant. `Home` et `End` atteignent les extrémités. `Enter` ouvre la barre d’actions ; `Escape` revient en arrière ou efface la sélection.
- `Space` saisit le nœud sélectionné. Les flèches choisissent la destination, `Enter` dépose le nœud et `Escape` annule. La sélection et chaque étape du déplacement sont annoncées.
- La barre d’actions constitue un seul arrêt de `Tab`. `Tab` revient à la dernière action utilisée. `Home` et `End` atteignent les extrémités, et les flèches parcourent les boutons dans le sens de la barre.
- Les raccourcis d’actions (`shortcut`) sont traités avant ces commandes.
- La surcouche apparaît sous les panneaux coulissants et les fenêtres modales. Elle utilise les couleurs du thème et désactive les animations avec `prefers-reduced-motion`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `for` | chaîne de caractères | vide | — | Identifiant du canevas sur lequel afficher la surcouche. |
| `frame` | chaîne de caractères | vide | — | Identifiant du canevas dans un iframe de même origine, alimenté par `setNodes`. |
| `accepts` | chaîne de caractères | vide | — | Groupes `sf-sortable` dont les éléments peuvent être déposés sur le canevas, séparés par des espaces. |
| `label` | chaîne de caractères | vide | — | Nom de l’arbre. À défaut, le composant utilise `runtime.tree` du dictionnaire de langue. |
| `placement` | chaîne de caractères | `top` | `top`, `side` | Position de la barre d’actions. `top` la place au-dessus du bloc, alignée à droite par défaut. `side` la place à côté du bloc lorsque l’espace le permet et au-dessus sinon. |
| `passive` | oui/non | non | — | Laisse les interactions atteindre la page ou l’éditeur placé dans le bloc sélectionné par l’application : clics, doubles-clics, touches, survol et glissement. La sélection et le cadre du bloc sélectionné restent visibles. La barre d’actions, les points d’insertion et la poignée sont masqués ; l’arbre sort de l’ordre de tabulation. Lorsque ce mode est désactivé, la surcouche reprend les interactions. |
| `actions` | liste | `[]` | — | Actions du nœud sélectionné : jusqu’à 16 entrées `{id, label}` avec `icon`, `shortcut`, `disabled`, `tone` et `priority` facultatifs. Elles sont validées comme `setActions`. La barre affiche jusqu’à cinq actions à icône par groupes de voisines de même priorité, avec la poignée `drag_indicator` à part. Les autres et les actions sans icône sont disponibles dans « ⋯ » (« Plus »). `priority` suit C155 : un entier à partir de 1 (plus il est grand, plus tôt le groupe passe dans le menu ; les groupes sans priorité passent en premier), ou `"pin"` pour le laisser toujours visible. |
| `messages` | objet | `{}` | — | Libellés de l’application qui remplacent ceux du dictionnaire. Définissez-les avec `setMessages`. |
| `insertion-target` | objet | `{}` | — | Point d’insertion que l’application maintient marqué (`{parent_id, slot, index}`). Définissez-le avec `setInsertionTarget`. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `attach(args: object)` | — | Affiche la surcouche au-dessus du canevas sans modifier celui-ci. |
| `attachFrame(args: object)` | — | Affiche la surcouche au-dessus du canevas d’un iframe de même origine alimenté par `set-nodes`. |
| `setDocument(args: object)` | — | Lit les blocs du document de la page. |
| `setNodes(args: object)` | — | Lit une liste de nœuds à plat en mode iframe. |
| `setDropFilter(args: object)` | — | `filter({parent_id, slot, index}, item)` masque les destinations qui refusent un dépôt. |
| `setActions(args: object)` | — | Définit les actions du nœud sélectionné (option actions). |
| `setMessages(args: object)` | — | Définit les libellés de l’application (option messages). |
| `setInsertionTarget(args: object)` | — | Définit le point d’insertion marqué (option insertion-target). |
| `select(args: object)` | — | Sélectionne un nœud ; `{focus, emit}`. |
| `edit(args: object)` | oui/non | Commence l’édition d’une chaîne simple dans un nœud éditable. |
| `refresh()` | — | Mesure de nouveau le canevas. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | Un nœud a été sélectionné ou la sélection a été effacée. `detail` contient `node_id`. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | Une action de la barre a été choisie pour le nœud sélectionné : action personnalisée de l’entrée. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | Un point d’insertion a été choisi ou un élément de la bibliothèque a été déposé sur le canevas. L’événement donne la position `{parent, slot, index}` et l’élément s’il a été déplacé. `detail` contient `parent_id`. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | Un nœud a été déplacé à la souris ou au clavier : `{id, parent, position}`. `detail` contient `node_id`, `parent_id` et `index`. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | La modification d’une chaîne simple a été validée. En cas d’annulation, le texte précédent est restauré. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | Demande d’ouverture d’un nœud : second clic sur le nœud sélectionné, double-clic sur un nœud ou Entrée sur la sélection dans l’arbre. L’événement est émis une seule fois par geste et reste désactivé en mode passif. Un nœud éditable d’un canevas dans un cadre ouvre son éditeur de chaîne simple. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-editor-overlay>`, contrat `smart.editor-overlay`, version `1.12.12` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent un arbre. Indiquez de préférence un libellé ou `aria-label`. Commandes au clavier : `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Espace` et `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## Voir aussi

- [Glisser-déposer](/fr/smart/editor/sortable/) — bibliothèque de blocs à déposer sur le canevas.
- [Édition sur place](/fr/smart/editor/inline-editor/) — modifier le texte du nœud sélectionné.
- [Fonctionnement de l’éditeur de pages](/fr/guide/layouts/editor/overview/#édition-par-intentions) — articulation des éléments de l’éditeur.
