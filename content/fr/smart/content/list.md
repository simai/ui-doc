---
title: "Liste"
description: "Liste interactive alimentée par des données : groupes par jour ou par clé, ligne ouverte, menu d’actions, renommage sur place et pagination."
---

# Liste

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

Utilisez cette liste pour des conversations, des messages, des modèles, des fichiers, des membres ou des versions sur lesquels l’utilisateur peut agir. Chaque ligne possède un titre et, au besoin, un sous-titre discret. La liste indique la ligne ouverte, partage un menu d’actions entre les lignes, permet le renommage sur place et demande les données suivantes. L’application charge et trie les entrées ; le composant conserve leur ordre et émet un événement pour chaque demande.

Les lignes sont des [Élément de liste](/fr/smart/content/list-item/) (`sf-list-item`). Pour un fil dont les nouvelles entrées apparaissent en bas, utilisez [Fil d’activité](/fr/smart/content/list-feed/).

## Exemple

:::example {id="smart-components/list/overview" label="Messages" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## Balisage

Donnez un nom accessible à l’élément dans le HTML, puis fournissez les lignes en JavaScript.

```html
<sf-list label="Messages" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'Copier', icon: 'content_copy'},
  {id: 'delete', text: 'Supprimer', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

Une ligne est un objet `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}` : `text` est le titre, `supporting` le sous-titre, `date` la date utilisée pour grouper par jour et `group` la clé de groupe. `actions` limite les actions communes à la liste `id` ou les masque avec `false`.

Le slot `empty` remplace entièrement l’état vide.

## Variantes

### Regrouper par jour

`group-by` • valeur par défaut : `none` • [référence](#attributs)

`group-by="day"` regroupe les lignes selon le jour civil de `date` dans le fuseau du lecteur : aujourd’hui, hier, jour de la semaine ou date. Les groupes sont actualisés à minuit.

:::example {id="smart-components/list/group-day" label="Conversations regroupées par jour"}
:::

### Regrouper par clé

`group-by`, `groups`, `heading-level` • [référence](#attributs)

`group-by="key"` regroupe les lignes par `group` selon l’ordre de `groups` (`[{key, text}]`). Les clés absentes de `groups` apparaissent en dernier et servent de titres à leurs groupes. `heading-level` règle le niveau des titres (par défaut `3`).

:::example {id="smart-components/list/group-key" label="Fichiers regroupés par type"}
:::

### Titre de groupe

`sf-group-heading` • classes CSS, sans JavaScript

La liste, la chronologie, le panneau de notifications et le fil de discussion partagent le même titre de groupe. Ce titre est toujours intégré à une liste. Pour le reproduire en HTML statique, utilisez les classes suivantes.

- `sf-group-heading` affiche le nom du groupe en demi-gras à la taille du texte des lignes. Une date discrète `sf-group-heading-date` peut le suivre. Une marge précède chaque titre sauf le premier.
- `sf-group-heading--size-1/2` et `sf-group-heading--size-2` adaptent le titre à un autre palier de taille. Le nom prend la taille des lignes et la date un palier de moins.
- `sf-group-heading--sticky` garde le titre visible pendant le défilement.
- `sf-group-heading--divider` crée un séparateur de jour pour les conversations : texte centré entre deux traits fins, avec `role="separator"` sur l’élément.

Appliquez `role="heading"` et `aria-level` selon le niveau approprié dans la page.

:::example {id="smart-components/list/group-heading" label="Titre de groupe avec les classes CSS"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille des lignes sur `1/2`, `1` (par défaut) ou `2`, comme pour `sf-list-item`. Le bouton « ⋯ » et le champ de renommage suivent le même palier.

:::example {id="smart-components/list/sizes" label="Paliers 1/2, 1 et 2"}
:::

## États

### Chargement

`loading` • [référence](#attributs)

`loading` réserve la forme des lignes pendant le chargement de la première page.

:::example {id="smart-components/list/state-loading" label="Liste en cours de chargement"}
:::

### Vide

`empty-text` • [référence](#attributs)

Une liste vide affiche [État vide](/fr/smart/feedback/empty-state/). `empty-text` donne le titre de l’état vide, sinon le composant utilise son message par défaut.

:::example {id="smart-components/list/state-empty" label="Aucun message pour le moment"}
:::

### Erreur de chargement

`loadFailed()` • `sf-list-retry` • [référence](#méthodes)

Si la première page n’est pas arrivée, la liste n’affiche pas l’état vide mais
une erreur : « Impossible de charger la liste » avec un bouton « Réessayer »
(`kind: 'error'`), « Accès refusé » sans nouvel essai (`no-access`) ou la phrase
de l’hôte (`refused`). « Réessayer » affiche de nouveau le chargement et envoie
`sf-list-retry` ; le `setItems` suivant efface l’erreur.

:::example {id="smart-components/list/state-failed" label="Erreur avec nouvel essai et accès refusé"}
:::

## Comportement

### Données d’une source

`data-sf-source` • `data-sf-fields`

Avec l’attribut `data-sf-source`, la liste lit elle-même la source sur le
serveur : elle affiche le chargement, les lignes, l’état vide ou une erreur avec
« Réessayer », et relance elle-même la lecture. Les rôles de la source
déterminent quel champ de l’enregistrement devient le nom, l’adresse et l’image,
et `data-sf-fields` les redéfinit. Une `sf-pagination` voisine avec
`data-sf-for` parcourt la même source. Pour en savoir plus, voir
[Données de la page](/fr/guide/smart-components/data/#données-de-la-page-data-sf-source).

Le serveur peut imprimer la première réponse directement dans la liste, sous
forme d’îlot `data-sf-data` : la liste affiche alors les lignes tout de suite et
n’envoie pas de première requête.

```html
<sf-list label="Courrier" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Facture de décembre", "from": "Comptabilité"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### Ligne ouverte

Un clic ou `Enter` sur une ligne émet `sf-list-open` avec `{id, trigger}`, où `trigger` vaut `pointer` ou `keyboard`. La page indique la ligne effectivement ouverte en affectant son `id` à `selected`. Cette ligne reçoit `aria-current` et une couleur distincte.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

Cliquez sur un message ou sélectionnez-le avec les flèches puis `Enter` : le journal affiche `sf-list-open` et la ligne prend l’apparence de la ligne ouverte.

:::example {id="smart-components/list/open" label="Message ouvert" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### Actions d’une ligne

`actions` décrit les actions dans un menu commun à toute la liste, `[{id, text, icon?, destructive?}]`. Avec `renamable`, la première option permet de renommer la ligne. Une action émet `sf-list-apply` avec `{action, scope: 'entry', ids}`. Après suppression, `detach(id)` retire la ligne et place le focus sur une voisine.

Ouvrez « ⋯ » ou appuyez sur `Shift+F10`, puis choisissez l’action de suppression pour retirer la ligne de la page.

:::example {id="smart-components/list/actions" label="Actions sur les fichiers" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### Renommer une ligne

Avec `renamable`, `F2` ou l’option du menu ouvre un champ sur place. `Enter` enregistre le nouveau nom et `Escape` annule. Le nouveau titre apparaît immédiatement et `sf-list-rename` transmet `{id, text}`. Annuler l’événement rétablit l’ancien nom. En cas d’échec de l’enregistrement, restaurez-le via `upsert()`.

Choisissez un dossier puis appuyez sur `F2`. Dans cet exemple, saisir un titre vide rétablit l’ancien nom.

:::example {id="smart-components/list/rename" label="Renommer un dossier" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### Page suivante

Placez [pagination](/fr/smart/navigation/pagination/#afficher-plus) `sf-pagination` avec `appearance="more"` juste après la liste : bouton de chargement, nombre d’entrées affichées sur le total et chargement manuel ou au défilement (`load="button"` ou `load="auto"`). Le bouton émet `sf-pagination-load-more`. Passez les lignes suivantes à `appendItems({items})` et la nouvelle valeur `current` à la pagination.

:::example {id="smart-components/list/more" label="Versions" log="sf-pagination-load-more" log_open=false}
:::

### Méthodes

Chaque méthode renvoie un résultat : `{outcome: 'applied'}` ou `{outcome: 'refused', reason}`.

| Méthode | Rôle |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Remplace toute la liste, indique s’il reste une suite et termine la demande de page. |
| `appendItems({items, options: {hasMore}})` | Ajoute la page suivante après les lignes affichées. |
| `upsert({item})` | Insère une nouvelle ligne au début ou actualise une ligne existante à sa place. |
| `detach(id)` | Retire une ligne. |
| `rename(id)` | Commence le renommage, comme `F2`. Motifs de refus : `not-renamable`, `unknown` et `disabled`. |
| `openMenu(id)` | Ouvre les actions comme « ⋯ » ou `Shift+F10`. Motifs de refus : `no-actions` et `unknown`. |

## Accessibilité

- La liste constitue un seul arrêt de `Tab`. Le focus revient sur la dernière ligne visitée, sinon sur la ligne ouverte, ou à défaut sur la première. Les flèches, `Home` et `End` parcourent tous les groupes. `Enter` ouvre la ligne.
- `Shift+F10` ou la touche du menu contextuel ouvre les actions. Le bouton « ⋯ » n’ajoute pas d’arrêt de `Tab` : il s’utilise au clic ou via `Shift+F10` au clavier.
- `F2` ouvre le champ de renommage et y place le focus. `Enter` ou `Escape` rend ensuite le focus à la ligne.
- Sans groupes, `label` nomme la liste. À défaut, le composant utilise son nom générique dans la langue de la page. Avec des groupes, le conteneur est nommé par `label` et le titre de chaque groupe nomme sa liste.
- `aria-current` identifie la ligne ouverte, en complément de la couleur.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `selected` | chaîne de caractères | vide | — | `id` de la ligne ouverte : elle reçoit `aria-current` et la couleur correspondante. Le clic émet une demande open `{id}`. L’application affecte la valeur après ouverture. |
| `group-by` | chaîne de caractères | `none` | `none`, `day`, `key` | none affiche une liste unique. day regroupe les lignes par jour dans le fuseau du lecteur (aujourd’hui, hier, jour de la semaine ou date). key utilise le groupe de la ligne selon l’ordre de `groups`. |
| `selection` | chaîne de caractères | `none` | `none`, `many` | Sélection multiple. `many` ajoute une case au début de chaque ligne, visible au survol ou au focus. Dès la première sélection, toutes les cases apparaissent et un clic sélectionne la ligne. Entrée continue de l’ouvrir. Maj étend la sélection et Espace sélectionne la ligne active. Sur téléphone, un appui long sélectionne la ligne et « ⋯ » garde le menu. La barre `sf-bulk-actions` au bas de la liste présente les actions de `selection-actions`. Sa croix ou Échap efface la sélection. `value-chosen` contient les valeurs et `select` signale les changements. |
| `renamable` | oui/non | non | — | Autorise le renommage sur place avec F2 ou l’option du menu. L’événement rename `{id, text}` fournit le nouveau nom. |
| `loading` | oui/non | non | — | Pendant le chargement de la première page, trois lignes provisoires reprennent la taille des lignes à venir. D’abord sur une ligne de texte, puis d’après les lignes déjà affichées, elles réservent la place du titre et de l’éventuelle icône ou de l’avatar. Les bandes animées du noyau représentent le texte dès le premier rendu (C130, C136, C148 (1)). |
| `leading` | chaîne de caractères | `auto` | `auto`, `none`, `icon`, `avatar` | Élément initial réservé pendant le chargement : `auto` reprend la forme déjà affichée, ou aucune au premier chargement. `icon` réserve la place d’une icône carrée à la hauteur de la ligne. `avatar` réserve le bloc sf-avatar du palier de la liste : hauteur d’un contrôle si un sous-titre est présent, sinon hauteur du texte. Il est rond, ou carré si les lignes précédentes utilisaient des avatars carrés. `none` ne réserve aucun espace. Seul le squelette est concerné ; les lignes affichent leurs propres données (C130, C148 (1)). |
| `lines` | chaîne de caractères | `auto` | `auto`, `1`, `2` | Nombre de lignes de texte prévues dès le premier rendu du squelette. `auto` reprend les lignes précédentes ou le titre seul au début. `1` réserve une ligne avec un avatar à la hauteur du texte. `2` réserve titre et sous-titre, avec un avatar à la hauteur d’un contrôle. Le premier squelette s’aligne ainsi sur la future ligne, indépendamment de `leading`. Seul l’état de chargement est concerné (C130). |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille des lignes, comme pour `sf-list-item`. « ⋯ » et le champ de renommage prennent la même taille. |
| `no-wrap` | oui/non | non | — | Utilise le texte intégral comme infobulle de chaque ligne (`title`), qu’il soit tronqué ou non. Le titre et le sous-titre occupent chacun une ligne et se terminent par des points de suspension si nécessaire (C148 (5)). Même sans cette option, un texte tronqué reste disponible dans l’infobulle et dans le nom accessible. Cette option reste admise pour les listes qui l’utilisent. |
| `divided` | oui/non | non | — | Trace un séparateur sous chaque ligne sauf la dernière du groupe, depuis le texte jusqu’au bord de la liste sous « ⋯ » (`divided` sur sf-list-item, C148 (4)). Par défaut, seuls les titres distinguent les groupes (C40). |
| `time-format` | chaîne de caractères | `none` | `none`, `auto`, `relative`, `exact` | Heure de l’entrée en fin de ligne, affichée par sf-time depuis sa date (C40), sans infobulle ni arrêt de tabulation supplémentaire. Dans une ligne avec sous-titre, elle se place au niveau du titre au-dessus du compteur et de l’icône (colonne sf-list-item, C148 (2)). Elle reprend la taille du sous-titre et une couleur atténuée, ou la couleur principale pour une entrée non lue. `none` (par défaut) masque l’heure. Avec `auto`, sous un titre de jour (`group-by` `day`), seule l’heure apparaît. Ailleurs, le composant utilise `auto` de sf-time (« il y a 28 minutes », « 11:20 », « hier à 19:40 », « 5 novembre »). `relative` donne toujours un temps relatif. `exact` affiche l’heure sous un titre de jour, la date et l’heure ailleurs. Les valeurs correspondent à `time-format` de sf-list-timeline, plus `none`. |
| `label` | chaîne de caractères | — | — | Nom accessible de la liste. Sans valeur, le composant utilise le terme « Liste » dans la langue de la page. |
| `heading-level` | entier | `3` | de 2 à 6 | Niveau des titres de groupes dans la page. |
| `sticky-headings` | oui/non | non | — | Garde les titres de groupes visibles sur un fond opaque pendant le défilement. |
| `rows-window` | chaîne de caractères | `auto` | `auto`, `off` | Avec `auto`, les petites listes restent entièrement dans le DOM. À partir de 100 entrées, `content-visibility` optimise le rendu tout en conservant la recherche et l’impression du navigateur. Au seuil de 1 000 entrées (lignes et titres) ou de `rows-window-from`, seules les entrées visibles et deux espaces compensateurs sont rendus. `off` conserve toutes les lignes dans le document quelle que soit leur quantité. |
| `rows-window-from` | nombre | `1000` | — | Nombre d’entrées à partir duquel `rows-window="auto"` ne rend que les entrées visibles. Entier positif, 1 000 par défaut. |
| `accept-files` | oui/non | non | — | Permet de déposer des fichiers sur la liste, par exemple dans un dossier, une discussion ou des pièces jointes. Pendant le survol, la zone de dépôt commune à la page nomme la destination. Le dépôt demande à l’application de traiter les fichiers avec `attach`. Désactivé par défaut. |
| `empty-text` | chaîne de caractères | — | — | Titre de l’état vide (`sf-empty-state` no-data). Le slot `empty` peut remplacer toute sa présentation. |
| `items` | liste d’objets | `[]` | — | Lignes dans l’ordre fourni par l’application : `{id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}`. |
| `groups` | liste | `[]` | — | Avec `group-by` égal à key, liste ordonnée des groupes `[{key, text}]`. Une clé absente apparaît en dernier et sert de titre à son groupe. |
| `actions` | liste | `[]` | — | Actions dans le menu d’une ligne après le renommage : `[{id, text, icon?, destructive?}]`. Choisir une action émet apply `{action, scope: entry, ids}`. |
| `selection-actions` | liste | `[]` | — | Avec `selection` `many`, actions de la barre de sélection sous la forme `sf-bulk-actions` `[{id, text, icon?, status?, confirm?, undo?}]`. Jusqu’à trois sont des boutons et les autres rejoignent « ⋯ ». Une action destructive arrive en dernier et demande confirmation. La sélection émet `apply` avec `{action, scope: selection, ids}`. |
| `chosen` | liste | `[]` | — | Avec `selection` `many`, identifiants sélectionnés dans l’ordre de la liste. Affectez une liste d’identifiants pour sélectionner les lignes. Une ligne retirée disparaît de la sélection. `selected` désigne séparément l’unique ligne ouverte. |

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
| `setItems(args: object)` | objet | Remplace la liste et indique s’il reste une suite. Termine la demande de page. |
| `appendItems(args: object)` | objet | Ajoute une page à la suite des lignes affichées. Termine la demande de page. |
| `upsert(args: object)` | objet | Insère une nouvelle ligne au début ou actualise une ligne existante à sa place. |
| `detach(args: object\|string)` | objet | Retire une ligne et déplace son focus sur une voisine. |
| `rename(args: object\|string)` | objet | Commence à renommer une ligne, comme F2. |
| `openMenu(args: object\|string)` | objet | Ouvre le menu d’actions de la ligne, comme « ⋯ » ou Maj+F10. |
| `loadFailed(args: object)` | objet | La première lecture a échoué et il n’y a rien à montrer : à la place de l’état vide, une erreur, comme pour sf-search (sf-empty-state). `error` : source indisponible, « Réessayer » envoie `retry` ; `no-access` : accès refusé ; `refused` : phrase de l’hôte (`text`), rien à cliquer. Le `set-items` suivant l’efface. La source sf.data (`data-sf-source`) l’appelle elle-même. |
| `clearSelection()` | objet | Efface la sélection (`selection` `many`) et émet `select`. Si la sélection est déjà vide, renvoie `empty`. |
| `toggleChosen(args: object)` | objet | Sélectionne ou désélectionne une ligne comme un clic en mode sélection. `range` sélectionne la plage depuis la dernière ligne activée (Maj). L’opération est refusée si `selection` ne vaut pas `many` ou si la ligne est inconnue ou indisponible. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | Demande d’ouverture par clic ou Entrée. L’application ouvre la ligne et renseigne `selected`. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | Une action de ligne fournit `{action, scope: entry, ids}`. Une action de la barre de sélection (`selection` `many`) fournit `{action, scope: selection, ids}` avec les lignes sélectionnées. |
| `sf-list-rename` | `{ id: any, text: string }` | Une ligne a été renommée sur place. Le nouveau nom est déjà visible. Annulez l’événement pour rétablir l’ancien. |
| `sf-list-retry` | objet vide | « Réessayer » dans l’erreur (`load-failed error` ; vocabulaire §5, `retry`) : le composant affiche l’indicateur de chargement et l’hôte relance la même requête (la source sf.data le fait elle-même). Annuler l’événement laisse l’erreur. |
| `sf-list-attach` | `{ files: array, skipped: array }` | Des fichiers ont été déposés sur la liste (`accept-files`). L’application décide comment les joindre. `skipped` identifie les dossiers ignorés. La liste n’envoie elle-même aucun fichier. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | La sélection a changé (`selection` `many`). L’événement contient les identifiants sélectionnés, leur nombre et le nombre total de lignes. Son nom dans le DOM est `sf-list-select`. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-list>`, contrat `smart.list`, version `1.27.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Avant le chargement du code | Pendant le chargement du code, un bloc provisoire occupe la place du composant (le serveur émet `data-sf-skeleton="block"`). Ensuite, le composant affiche son propre contenu provisoire le temps de recevoir les données. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Annoncé comme une liste. Le composant fournit son nom accessible. Au clavier : `Tab`, `↑`, `↓`, `Home`, `End`, `Enter`, `F2`, `Shift+F10` et `touche de menu contextuel`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## Voir aussi

- [Élément de liste](/fr/smart/content/list-item/) — composant de chaque ligne de la liste.
- [Fil d’activité](/fr/smart/content/list-feed/) — fil d’entrées à lire.
- [État vide](/fr/smart/feedback/empty-state/) — état à présenter si la liste est vide.
- Recettes : [« Premiers pas »](/fr/recipes/progress/onboarding-checklist/), [« Premier affichage d’une page »](/fr/recipes/progress/first-paint/), [« Rubrique vide et première action »](/fr/recipes/progress/empty-state/), [« Liste d’enregistrements »](/fr/recipes/find/resource-list/), [« Liste de messages et de conversations »](/fr/recipes/find/mail-chat-list/), [« Liste de notifications »](/fr/recipes/notify/notifications/) et [« Suppression »](/fr/recipes/remove/delete/)
