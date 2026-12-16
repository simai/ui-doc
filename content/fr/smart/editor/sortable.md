---
title: "Glisser-déposer"
description: "Réorganisez des éléments, déplacez-les entre des listes ou copiez-les depuis une bibliothèque à la souris, au toucher ou au clavier."
---

# Glisser-déposer

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

Le glisser-déposer permet de réordonner une liste, de transférer des éléments entre listes d’un même groupe ou d’en copier depuis une bibliothèque, à la souris, au stylet, au toucher ou au clavier. Le composant transmet l’intention de l’utilisateur ; l’application modifie les données et actualise la page.

## Exemple

:::example {id="smart-components/sortable/overview" label="Deux colonnes de tâches"}
:::

## Balisage

Donnez à la liste un groupe, un nom pour les annonces et des éléments portant `id` :

```html
<sf-sortable id="todo" group="tasks" label="À faire">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Recueillir les besoins</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Dessiner la maquette</div>
</sf-sortable>
```

Les descendants qui portent `data-sf-sortable-item="<id>"` sont les éléments déplaçables. Les événements transmettent `id`. Une poignée `data-sf-sortable-handle` dans un élément limite la zone de glissement et fournit une cible tactile. Utilisez de préférence `sf-button-icon` avec l’icône `drag_indicator`. Faites glisser la poignée immédiatement ou activez-la sans la déplacer pour ouvrir le menu « Monter · Descendre · Au début · À la fin » (`sf-menu-context`). Choisir une commande émet le même `sf-sortable-move` et produit les mêmes annonces qu’un glisser-déposer. Aux extrémités de la liste, les commandes inapplicables restent visibles mais sont désactivées. Après le déplacement, le focus revient à la poignée de la ligne déplacée.

Sans poignée, on déplace tout l’élément. À la souris, le glissement commence immédiatement ; au toucher, maintenez le doigt 0,5 s. Un balayage ordinaire fait défiler la page. Les éléments ajoutés ultérieurement deviennent automatiquement déplaçables. Le chargeur de SIMAI Framework récupère le code à la demande lorsque `sf-sortable` apparaît dans la page.

## Variantes

### Aperçu de la destination

Par défaut, pendant le glissement au pointeur, l’élément se soulève et un contour de même taille s’ouvre à la destination. Les éléments voisins s’écartent (`preview="silhouette"`). Avec `preview="line"`, une fine ligne marque l’insertion sans réorganiser visuellement la liste. Dans une grille, par exemple un formulaire sur deux colonnes, le contour occupe une cellule dans l’ordre de lecture. Les déplacements au clavier et les cibles externes utilisent toujours une ligne.

:::example {id="smart-components/sortable/preview" label="Contour et ligne"}
:::

### Orientation

`orientation="horizontal"` indique que les éléments forment une rangée et que la position d’insertion doit être calculée horizontalement. Les classes de mise en page déterminent la disposition réelle de la liste.

:::example {id="smart-components/sortable/orientation" label="Étiquettes sur une ligne"}
:::

## Comportement

### Groupes et bibliothèque

`group` nomme le groupe de la liste et suit le motif `^[a-z][a-z0-9-]{0,31}$`. Les éléments peuvent passer entre listes d’un même groupe. `accepts` énumère, séparés par des espaces, les groupes supplémentaires que la liste accepte.

`mode="copy"` transforme la liste en bibliothèque. L’original conserve sa place et le déplacement transmet `mode: 'copy'`. Une bibliothèque n’accepte aucun dépôt. Pour copier un élément sur le canevas de l’éditeur, renseignez `accepts` sur la [surcouche de l’éditeur](/fr/smart/editor/composition-overlay/).

### Événement `sf-sortable-move`

Au dépôt d’un élément, la liste destinataire émet `sf-sortable-move` avec `event.detail` :

| Champ | Contenu |
|:---|:---|
| `item` | `id` de l’élément, issu de `data-sf-sortable-item` |
| `from` | `id` de la liste source ou, en l’absence de `id`, son `group` |
| `to` | `id` de la liste destinataire ou, en l’absence de `id`, son `group` |
| `index` | position finale dans la liste destinataire |
| `mode` | `move` ou `copy` |

`index` indique déjà la position finale. L’application peut donc l’utiliser directement après le retrait de l’élément de sa liste d’origine. Si elle refuse la modification, elle laisse la page en l’état : le composant ne déplace pas les nœuds du DOM.

`sf-sortable-state` décrit la session : `{state, item}`, où `state` vaut `picked` à la prise de l’élément, puis `dropped` ou `cancelled` à la fin.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // Appliquer le déplacement au modèle avec la révision attendue ; en cas de refus, conserver le modèle.
});
```

### Actualiser la liste depuis l’application hôte

Le composant signale l’intention et l’application hôte redessine la liste. Pour préserver les annonces et le focus :

1. **Donnez un `id` distinct à chaque liste.** `from` et `to` reprennent le `id` des listes. Sans `id`, l’événement fournit seulement le nom du groupe, qui ne permet pas d’identifier une liste précise.
2. **Remplacez les éléments de la liste.** La liste contient aussi la région d’annonce `aria-live` et une aide référencée par `aria-describedby`. Remplacez uniquement les enfants portant `data-sf-sortable-item`. Si l’application vide toute la liste (`replaceChildren()`), le composant restaure les deux nœuds avec le même `id` pour l’aide.
3. **Le dépôt au clavier rétablit le focus.** Deux images après le dépôt, le composant donne le focus à l’élément portant le même `id` dans la liste destinataire si le focus est revenu à `body`. Si l’application a déjà donné le focus à une autre cible, le composant respecte ce choix.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // déplacement refusé : conserver la liste
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // conserver la région d’annonce
});
```

### Point d’insertion

`inserter-items` (ou la propriété `inserterItems`) active les points d’insertion. Un « + » entre les éléments et aux deux extrémités ouvre un sélecteur avec recherche parmi les types proposés. Une entrée a la forme `{value, label, icon, caption, keywords, disabled}` ; `{type: "heading", label}` et `{type: "separator"}` regroupent les entrées. Le choix émet `sf-sortable-insert` avec `index`, `item` et `to`. L’application crée alors l’élément et actualise la liste. `preventDefault()` refuse l’insertion et laisse le sélecteur ouvert. Sans `inserter-items`, il n’y a pas de point d’insertion.

Au clavier, le point d’insertion est le dernier arrêt de `Tab` dans la liste. Les flèches le déplacent entre les positions ; `Enter` ou `Space` ouvre le sélecteur. Sur un élément qui a le focus, `+` ouvre le sélecteur à la position suivante.

### Cibles externes

Les composants Smart de la page partagent la session de glisser-déposer. Enregistrez une cible externe avec `SF.Sortable.registerSortableDropTarget({resolve, drop})` : `resolve(x, y, session)` renvoie la position sous le pointeur ou `null`, et `drop(session, descriptor)` transmet la demande de déplacement. L’appel renvoie une fonction qui désinscrit la cible. La surcouche de l’éditeur utilise ce mécanisme.

### Colonnes de tableau : `SF.Sortable.attach`

Les cellules d’en-tête ne peuvent pas être enveloppées dans `<sf-sortable>` et une colonne doit être déplacée avec toutes les cellules correspondantes. `SF.Sortable.attach(container, options)` ajoute le glisser-déposer au pointeur à un conteneur quelconque et renvoie une fonction pour le désactiver. `SF.Sortable` devient disponible avec le script `sf-sortable` : attendez son chargement avec `await SF.whenDefined('sf-sortable')`.

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'Colonnes',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| Paramètre | Rôle |
|:---|:---|
| `items` | sélecteur obligatoire des éléments déplaçables dans le conteneur |
| `extent` | élément sur toute la hauteur duquel dessiner le contour, par exemple le tableau ; le conteneur par défaut |
| `cellsOf` | cellules atténuées avec la colonne ; l’élément lui-même par défaut |
| `groupOf` | groupe de l’élément ; le déplacement ne peut modifier sa position qu’au sein de ce groupe |
| `canStart` | indique si cette activation peut lancer un glissement |
| `preview` | `column` (par défaut) affiche un contour de la largeur de la colonne ; `line` affiche une ligne fine |
| `label` | nom de la liste utilisé dans les annonces |
| `onIntent` | reçoit `{item, from, index, group}` : `index` indique la position parmi les éléments du même groupe, une fois l’élément déplacé exclu |

Pendant le glissement, la colonne est atténuée sur toutes les lignes et un contour en pointillés marque sa destination. Le clic de fin de glissement n’atteint pas l’en-tête et ne déclenche donc pas le tri. L’application applique l’ordre dans `onIntent`. Pour réordonner au clavier, utilisez `<sf-sortable>`, par exemple dans la liste des colonnes des réglages du tableau.

## Accessibilité

- Donnez à la liste un `label` à utiliser dans les annonces, par exemple « À faire ». À défaut, le composant utilise `aria-label` ou le nom du groupe.
- Les éléments reçoivent le focus et une description des commandes. Le nom de chaque élément provient de `aria-label` ou du texte visible, en excluant les parties portant `aria-hidden="true"`. Marquez donc l’icône de la poignée avec `aria-hidden`.
- Un élément sans rôle explicite reçoit le rôle de bouton, ou de groupe s’il contient déjà une poignée ou un contrôle. Le composant ajoute une description de rôle indiquant qu’il est déplaçable dans la langue de la page. La poignée porte `aria-haspopup="menu"` ; son activation ouvre le menu de déplacement.
- `Space` ou `Enter` saisit l’élément. Haut et Bas changent sa position ; Gauche et Droite passent à une liste voisine ou à une cible externe. `Space` ou `Enter` dépose l’élément, `Escape` ou `Tab` annule.
- Une région d’annonce décrit chaque étape dans la langue de la page.
- Pendant le glissement, la liste défile automatiquement lorsque le pointeur atteint les bords de la zone défilante.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `group` | chaîne de caractères | vide | motif `^[a-z][a-z0-9-]{0,31}$` | Groupe de la liste. Obligatoire pour une liste qui contient des éléments déplaçables. Les éléments peuvent passer entre des listes du même groupe. |
| `accepts` | chaîne de caractères | vide | — | Groupes supplémentaires dont cette liste accepte les éléments, séparés par des espaces. |
| `mode` | chaîne de caractères | `move` | `move`, `copy` | copy : transforme la liste en bibliothèque. Les éléments copiés ailleurs restent à leur place dans la bibliothèque. |
| `orientation` | chaîne de caractères | `vertical` | `vertical`, `horizontal` | — |
| `label` | chaîne de caractères | vide | — | Nom de la liste dans les annonces des lecteurs d’écran. |
| `preview` | chaîne de caractères | `silhouette` | `silhouette`, `line` | silhouette ouvre un espace de la taille de l’élément. line affiche un trait. |
| `inserter-items` | chaîne de caractères | vide | — | Options proposées au point d’insertion, en JSON ou via `inserterItems` : `[{value, label?, icon?, caption?, keywords?, disabled?}]`, avec les chaînes `{type: "heading", label}` et `{type: "separator"}`. `sf-sortable-insert` transmet la valeur choisie dans `detail.item`. Une valeur vide masque le point d’insertion. |
| `aria-label` | chaîne de caractères | vide | — | — |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | Demande de déplacement ou de copie vers une position donnée. Un geste de déplacement transmet `{id, parent, position}` sous les noms item, to et index. L’application applique la modification. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | Étape du glisser-déposer : prise, dépôt ou annulation. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | Demande annulable du sélecteur pour insérer un nouvel élément de la palette à la position choisie. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | Permet à l’application d’accepter ou de refuser une destination avant le déplacement via le menu de la poignée, le glisser-déposer ou le clavier. Événement annulable : `preventDefault()` refuse le déplacement et `detail.reason` explique la raison sur l’entrée désactivée du menu. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-sortable>`, contrat `smart.sortable`, version `1.7.6` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Le composant n’ajoute pas de rôle spécifique pour les lecteurs d’écran. Fournissez de préférence un libellé ou `aria-label`. Commandes au clavier : `Espace`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home` et `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## Voir aussi

- [Calque de l’éditeur](/fr/smart/editor/composition-overlay/) — canevas qui accueille les éléments copiés depuis la bibliothèque.
- [Déplacement des blocs et des sections](/fr/guide/layouts/editor/moving-blocks/) — appliquer un déplacement dans l’éditeur de pages.
