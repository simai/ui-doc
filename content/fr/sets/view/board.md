---
title: "Tableau de suivi"
description: "Affichez les enregistrements avec sf-view-board dans une colonne par valeur de champ. Déplacer une carte change cette valeur. L’en-tête de chaque colonne indique le nombre de cartes et les montants."
---

# Tableau de suivi

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Le tableau Kanban répartit les enregistrements en colonnes selon la valeur d’un champ, par exemple le statut d’une commande, une option, un responsable ou une valeur oui/non. Chaque carte correspond à un enregistrement. Déplacer la carte dans une autre colonne modifie la valeur que l’application enregistre. L’en-tête indique le nom de la colonne, le nombre d’enregistrements et les totaux monétaires. Utilisez cette vue lorsque les enregistrements passent par plusieurs étapes.

**Preview component dans le jeu `view`.** Inclus dans le jeu [SIMAI View](/fr/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) sous le [Pro](/fr/sets/licence/). Voir [Vues de données](/fr/sets/view/#version-du-kit) pour la version du jeu.

## Exemple

Les cartes représentent les commandes et les colonnes représentent leur statut. Déplacez une carte en utilisant une souris, un toucher ou un clavier ( appuyez sur Entrée pour la ramasser et les touches fléchées pour la déplacer). Le tableau affiche immédiatement le nouveau placement. L’application enregistre ou rejette cette dernière. Dans cet exemple, l’application refuse d’envoyer une commande impayée. La carte retourne à son emplacement original et un message en dessous de l’exemple explique pourquoi.

:::example {id="smart-components/view-board/overview" label="Commandes par statut" preview=sandbox}
:::

## Balisage

Le [vue de données](/fr/sets/view/view/) rend normalement la carte avec `layout="board"`. Il demande une fenêtre de colonnes de l’application, passe le résultat à la carte, et gère ses événements.

```html
<sf-view layout="board" aria-label="Commandes" preferences-key="shop.orders"></sf-view>
```

Vous pouvez également placer le tableau sur une page par lui-même et gérer ses événements dans le code de page.

## Fenêtre de données des colonnes

La vue demande des colonnes utilisant la même intention `query.change` que la table, avec le champ `window`: `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`. L’application renvoie une réponse contenant les premières cartes dans chaque colonne, son nombre d’enregistrements et ses totaux.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* champs de l’enregistrement, comme dans le tableau */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* premiers éléments 20 */], cursor: 'new:20',
       totals: {amount: {RUB: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {RUB: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* paramètres du tableau de suivi */}}},
  },
}
```

`cursor` est le curseur pour Afficher plus dans la colonne (`null` signifie plus de cartes). Afficher plus envoie la même requête avec `lane` et `cursor` dans la fenêtre.

## Réglages du tableau de suivi

L’application retourne les paramètres dans `view_config.layouts.board`.

| Clé | Rôle |
|:---|:---|
| `lane_field` | Champ dont les valeurs définissent les colonnes. Ses options fournissent leurs noms, ordre et couleurs. |
| `lanes` | Ordre des colonnes, colonnes cachées et colonnes effondrées |
| `empty_lanes` | Indique s’il faut afficher des colonnes vides |
| `card_fields` | Jusqu’à quatre champs au-dessous du titre de la carte, affichés par les rendus de champ SIMAI Cadre partagés |
| `totals` | Nombre d’enregistrements et totaux monétaires dans chaque en-tête de colonne |
| `limits` | Limite de colonne souple. Un nombre tel que « 5/4 » est mis en évidence, mais les utilisateurs peuvent toujours déplacer des cartes dans la colonne. |
| `order` | `sort` utilise l’ordre de tri de views. `manual` utilise l’ordre manuel lorsque la source a un champ d’ordre et aucun tri n’est sélectionné. |
| `per_lane` | Nombre de cartes par colonne dans la première fenêtre |

## Déplacer une carte

`board.moves` fournit les règles de déplacement. Pendant qu’une carte est déplacée, les colonnes non disponibles sont diminuées et expliquent pourquoi. Elles sont désactivées dans la carte. Déplacer dans le menu. Une carte autonome émet un événement pour le déplacement. Passez la réponse de l’application à `settleMove()`.

```js
board.moves = {sent: {from: ['paid'], reason: 'Seules les commandes payées peuvent passer au statut « Expédiée»'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

Si l’application refuse le déménagement, la carte retourne à son emplacement d’origine. Un message et une région en direct indiquent la raison. Focus reste sur la carte.

## Accessibilité

Le tableau a un arrêt d’onglet. Gauche et droite se déplacer entre les colonnes. En haut, en bas, à la maison et en fin de navigation dans une colonne. L’espace sélectionne une carte, Entrée la prend, et les touches fléchées la déplacent. Maj+F10 ouvre le menu de la carte et Échap efface la sélection.

## Voir aussi

- [Communication des données](/fr/sets/view/view/) — `layout="board"` et le port de données.
- [Cartes](/fr/sets/view/cards/) — Une grille d’enregistrement sans colonnes de planche.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `view`, version `view-b3726e054f88`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-view-board>` |
| Objet | Tableau du jeu `view`. Les colonnes représentent les valeurs d’un champ. Les cartes affichent jusqu’à quatre champs dans le placement Sommaire. Déplacement d’une carte change le champ de regroupement, sous réserve de l’acceptation de l’hôte. `<sf-view layout="board">` rend le tableau à partir d’une fenêtre de colonne. |
| Contrat | `smart.view-board`, version `1.5.2` |
| Distribution | paquet `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur affiche `data-sf-skeleton="block"` ; il ne possède pas son propre squelette lors du chargement des données ([Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

### Attributs

- `template` — `string`. Par défaut: `default`. Valeurs: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `size` — `string`. Par défaut: `1/2`. Valeurs: `1/2`, `1`. Étape de taille pour les en-têtes de colonnes, les cartes et leur contenu.
- `title-field` — `string`. Par défaut: `title`. Enregistrer la clé pour le titre de la carte, en revenant à `title`, `name` ou `id`.
- `order-field` — `string`. Vide par défaut. Champ source pour l’ordre manuel (`describe().order_field`). Sans cela, la colonne suit l’ordre de tri de la vue.
- `sort-active` — `boolean`. Par défaut: `false`. Indique un tri actif, qui désactive l’ordre manuel dans les colonnes.
- `selectable` — `boolean`. Par défaut: `true`. Ajoute les cases de sélection aux cartes. L’espace sélectionne une carte.
- `creatable` — `boolean`. Par défaut: `false`. Ajoute --+- dans l’en-tête de la colonne et Nouveau enregistrement dans son menu. Emit `create` avec la valeur de la colonne.
- `movable` — `boolean`. Par défaut: `true`. Autorise le déplacement des cartes. Avec `false`, toute tentative affiche « Vous n’avez pas le droit de modifier cet élément ».
- `sums-pending` — `boolean`. Par défaut: `false`. Réserve une ligne de totaux vides dans chaque en-tête jusqu’à ce que `setLaneTotals` fournisse des totaux. Utilisez-le pour les pages qui calculent les totaux après l’affichage des cartes. `sf-view` omet cet attribut parce que les totaux arrivent avec les cartes.
- `aria-label` — `string`. Vide par défaut.
- `lanes` — `array`. Par défaut: `[]`. Réponse de l’hôte contenant les premiers enregistrements `per_lane` dans chaque colonne, son nombre total d’enregistrements filtrés, les totaux monétaires, et un curseur Afficher plus.
- `fields` — `array`. Par défaut: `[]`. Définitions des champs (`sf-view` colonnes). Les options pour le champ de regroupement déterminent l’ordre des colonnes, les titres et les couleurs.
- `options` — `object`. Par défaut: `{}`. `layouts.board` dans `simai.view-config/1`: `lane_field`, `lanes {order, hidden, collapsed}`, `empty_lanes` `show|hide`, `card_fields` (jusqu’à quatre), `totals` (`count`, `{sum: key}`), `limits {lane: n}` (limites souples), `order` `sort|manual`, `per_lane` (20), `swimlane_field` (réservé).
- `moves` — `object`. Par défaut: `{}`. Règles de déplacement de l’hôte: `{<destination>: {from: [...], reason}}`. Pendant qu’une carte est conservée, une colonne qui la rejette est diminuée et explique pourquoi.
- `actions` — `array`. Par défaut: `[]`. Actions d’hôte pour les cartes sélectionnées, listées après Move to.
- `selected` — `array`. Par défaut: `[]`. Sélectionné `id`.

### Méthodes

- `settleMove(args: object)` — Retourne `object`. La réponse de l’hôte à un mouvement. `{answer: applied, record?}` conserve la nouvelle position. `refused` ou `conflict` (`{reason, message}`) restaure la carte et en rapporte la raison.
- `appendLane(args: object)` — Retourne `object`. Ajoute les enregistrements suivants de l’hôte à une colonne (réponse à `more`).
- `setLaneTotals(args: object)` — Retours `object`. Applique les totaux de colonnes reçus après les cartes (`[{value, totals}]`, montants par devise). Les cartes et les curseurs restent en place.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-view-board-move` — `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. Une carte déplacée en utilisant glisser-déposer, le clavier, le menu de la carte ou la barre d’action. La carte apparaît dans sa nouvelle position, diminuée jusqu’à ce que l’hôte réponde avec `settleMove`.
- `sf-view-board-open` — `detail`: `{ id: any }`. L’utilisateur a sélectionné le titre de la carte ou Ouvrir dans son menu (vocabulaire: `open`). L’hôte ouvre la carte d’enregistrement (`sf-view-properties`).
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`. L’utilisateur a activé « + » dans une colonne. L’hôte crée un enregistrement en reprenant la valeur de cette colonne.
- `sf-view-board-more` — `detail`: `{ lane: string, cursor: string|null, offset: number }`. L’utilisateur sélectionné Afficher plus dans une colonne. L’hôte répond avec `appendLane` et les enregistrements suivants pour cette colonne.
- `sf-view-board-select` — `detail`: `{ ids: array }`. La sélection a changé (vocabulaire: `select`).
- `sf-view-board-save` — `detail`: `{ collapsed: array, hidden: array, order: array }`. Une colonne a été effondrée, élargie ou cachée. La vue persiste les paramètres de la carte résultante (`layouts.board.lanes`).
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Une action hôte a été sélectionnée pour les cartes cochées dans la barre d’action.

### Accessibilité

- Rôle: région (`region`).
- Nom accessible: fourni en interne.
- Clés: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`.
- Focus : La région prend le nom fourni par `aria-label` ou, par défaut, « Kanban ». Tab atteint le tableau en une seule étape. Les flèches gauche et droite parcourent les colonnes ; les flèches haut et bas parcourent leur en-tête, les cartes et le bouton « Afficher plus ». Une région dynamique annonce les déplacements et les refus. Après un déplacement accepté, la carte conserve le focus.

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
