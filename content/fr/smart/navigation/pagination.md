---
title: "Pagination"
description: "Parcourez les pages d’une longue liste à l’aide d’un numéro, de flèches ou d’un bouton de chargement supplémentaire."
---

# Pagination

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

La pagination parcourt les pages d’une même liste : catalogue, résultats de recherche ou tableau d’administration. Elle indique la position et permet de changer de page. L’application fournit les nombres et charge les données à réception des événements.

Pour ouvrir une page ou une fiche voisine, consultez [Navigation entre pages](/fr/smart/navigation/pager/). Pour une pagination en HTML statique, voir [Pagination](/fr/components/navigation/pagination/).

## Exemple

:::example {id="smart-components/pagination/overview" label="Résultat" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## Balisage

Fournissez les effectifs de la liste, la présentation et le nom du repère de navigation.

```html
<sf-pagination appearance="numbers" aria-label="Pages du catalogue"
  current="1" total="240" page-size="20"></sf-pagination>
```

`total` est le nombre total d’éléments, `page-size` le nombre par page et `current` la page courante, à partir de 1. Le composant calcule le nombre de pages et maintient `current` dans les limites de la liste.

## Variantes

`appearance` choisit la présentation. Aux extrémités, les commandes restent en place mais deviennent indisponibles. La rangée conserve ainsi sa largeur pendant la navigation.

### Champ du numéro de page

`appearance` • valeur par défaut : `field` • [référence](#attributs)

`appearance="field"` affiche le champ du numéro entre les flèches, par exemple « |‹ ‹ [3] sur 12 › ›| », dans un tableau dense. Saisissez un numéro puis appuyez sur `Enter`. Un numéro hors limites est ramené à la première ou à la dernière page. La largeur du champ est calculée d’après le numéro le plus long.

:::example {id="smart-components/pagination/field" label="Champ du numéro de page"}
:::

### Numéros de page

`appearance` • valeur par défaut : `field` • [référence](#attributs)

`appearance="numbers"` affiche par exemple « ‹ 1 … 4 [5] 6 … 12 › » pour un site, un catalogue ou une recherche. La rangée comporte jusqu’à sept emplacements (cinq sur téléphone). La première et la dernière page restent visibles. Des points de suspension indiquent les intervalles omis.

:::example {id="smart-components/pagination/numbers" label="Numéros de page"}
:::

### Précédent et suivant

`appearance` • valeur par défaut : `field` • [référence](#attributs)

`appearance="arrows"` affiche « ‹ Précédent · Page 3 · Suivant › » lorsque le total est inconnu ou approximatif. Il n’y a ni dernière page ni champ de numéro. Suivant reste actif tant que `has-next` indique qu’une autre page existe.

:::example {id="smart-components/pagination/arrows" label="Précédent et suivant"}
:::

### Revenir au début ou continuer

`appearance` • valeur par défaut : `field` • [référence](#attributs)

`appearance="cursor"` propose « Première · Suivant › » pour une liste chargée par lots qui indique uniquement si un lot suivant existe (`has-next`). Cette présentation n’affiche ni numéro ni dernière page.

:::example {id="smart-components/pagination/cursor" label="Revenir au début ou continuer"}
:::

### Afficher plus

`appearance` • valeur par défaut : `field` • [référence](#attributs)

`appearance="more"` affiche une commande comme « Afficher 20 de plus », le nombre déjà visible (« 40 affichés sur 240 ») et une barre fine. Un clic ajoute un lot à la fin de la liste (`sf-pagination-load-more`). `current` indique le nombre de lots affichés. Une fois tous les éléments visibles, le bouton disparaît et le décompte reste. Cette présentation occupe sa propre ligne, séparée des flèches.

:::example {id="smart-components/pagination/more" label="Afficher plus" log="sf-pagination-load-more" log_open=false}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` définit le palier de taille des champs, boutons et numéros de page : `1` (par défaut) ou `1/2`. La densité d’une interface d’administration se définit par la zone, et non par `size` (voir « Densité » ci-dessous).

:::example {id="smart-components/pagination/sizes" label="Deux tailles"}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), les champs, les boutons et les numéros de page descendent d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/pagination/density" label="Normale et compacte" preview=inline}
:::

## États

### Extrémités de la liste

Sur la première page, Première et Précédent sont désactivés. Sur la dernière, Suivant et Dernière sont désactivés. Les boutons conservent leur place.

:::example {id="smart-components/pagination/ends" label="Première et dernière page"}
:::

### Chargement supplémentaire

`show-more-busy` • [référence](#attributs)

`show-more-busy` marque le bouton Afficher plus comme occupé pendant que l’application charge le lot suivant.

:::example {id="smart-components/pagination/show-more-busy" label="«Bouton de chargement occupé"}
:::

### Total inconnu

`count-known`, `has-next`, `can-count` • [référence](#attributs)

Si l’application ne compte pas les éléments à chaque requête, elle définit `count-known="false"` et indique la présence d’une page suivante via `has-next`. Le champ ne précise plus « sur 12 ». Avec `can-count`, la commande Dernière demande d’abord le total en émettant `sf-pagination-count` avec un motif dans `detail.reason`. Le composant affiche un bref état d’attente. L’application répond avec `total` et `count-known` et retire `counting`.

:::example {id="smart-components/pagination/unknown-count" label="Total inconnu"}
:::

## Comportement

### Données d’une source

`data-sf-source` • `data-sf-for`

La pagination lit la source elle-même (`data-sf-source`) ou suit une liste voisine : `data-sf-for="<id>"` prend la source de l’élément portant cet id et affiche ses pages, et la navigation, « Afficher plus » et le changement de taille lisent la même source. Son `page-size` et sa page courante définissent la première lecture de la liste, et une nouvelle requête la ramène à la première page. Tant qu’il n’y a pas de pages, la pagination ne les affiche pas et pose `aria-busy` ; l’erreur et « Réessayer » sont affichés par la liste qu’elle suit. Pour en savoir plus, voir [Données de la page](/fr/guide/smart-components/data/#données-de-la-page-data-sf-source).

```html
<sf-list id="orders" label="Commandes" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### Navigation et événements

Le composant modifie `current` puis émet un événement qui remonte dans le DOM. L’application s’en sert pour charger les entrées. `event.detail` contient uniquement les données.

| Événement | Quand | Champs de `event.detail` |
|:---|:---|:---|
| `sf-pagination-change` | Ouverture d’une autre page | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | Activation d’Afficher plus | `direction` (toujours `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | Demande du nombre total | `reason`, `current`, `pageSize` |

`goToPage(n)` et `showMore()` effectuent les mêmes opérations depuis le code. `onPageChange(handler)` passe le nouveau numéro de page en premier argument au gestionnaire.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### Liens et adresse de la page

`href`, `page-param`, `page-in-title` • [référence](#attributs)

`href` est un modèle d’adresse dans lequel `{page}` représente le numéro et `{page-size}` la taille de page (`?page={page}`). Les numéros et flèches deviennent des liens avec `rel="prev"` et `rel="next"`, utilisables dans une liste rendue côté serveur sans JavaScript. Annulez `sf-pagination-change` pour charger les données sur place. `page-param` conserve le numéro dans l’URL pour les boutons Précédent et Suivant du navigateur. `page-in-title` complète le titre du document, par exemple « Actualités — Page 3 ».

```html
<sf-pagination appearance="numbers" aria-label="Pages des actualités"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### Pied de liste dans l’administration

La plage « 41–60 sur 240 » et le sélecteur « 20 par page ▾ » appartiennent au pied de la liste [Vues de données](/fr/sets/view/table/), à côté de la pagination `field`. Les actions sur les lignes sélectionnées y figurent également.

### Libellés

Les noms accessibles et les libellés, comme « Précédent », « Suivant », « Première », « Afficher plus » ou « Page : », suivent la langue de la page. `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label` et les autres attributs du tableau permettent de remplacer chaque libellé.

## Accessibilité

- Le composant expose un repère `nav`, nommé par défaut « Pages de résultats » en français. Donnez un nom distinct à chaque liste via `aria-label`.
- Les flèches sont des boutons à icône ou des liens, avec nom accessible et infobulle. En mode `numbers`, la page courante porte `aria-current="page"`.
- Le champ se nomme « Page : ». `Enter` valide le numéro. Les flèches et le champ suivent le parcours `Tab` habituel.
- Une commande désactivée à la limite de la liste reste visible et annonce son état. Un lien indisponible perd son adresse et porte `aria-disabled`.
- En mode `arrows`, une région dynamique annonce la nouvelle page. Si les entrées chargées apparaissent loin de la pagination, prévoyez une région `role="status"` pour signaler leur arrivée.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `appearance` | chaîne de caractères | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | `field` affiche un champ de numéro entre les flèches pour les tableaux denses. `numbers` affiche les numéros et les ellipses (sept emplacements, cinq sous `sm`) pour les catalogues et recherches. `arrows` affiche Précédent, le numéro courant et Suivant pour un total inconnu. `cursor` affiche Première et Suivant sans dernière page. `more` ajoute les lots par bouton, décompte et barre de progression. Les commandes restent en place aux limites. Sans valeur, l’ancien pied de liste (plage, taille, champ, chargement et barre) est pris en charge jusqu’au 1er janvier 2027. La liste peut composer ces éléments elle-même. |
| `middle` | oui/non | oui | — | Affiche la navigation et le résumé de la collection. |
| `main-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires du bloc de navigation. |
| `page-label` | chaîne de caractères | — | — | Préfixe accessible du numéro. Par défaut, « Page » en français. |
| `previous-label` | chaîne de caractères | — | — | Nom accessible de la commande précédente. Par défaut, « Page précédente » en français. |
| `next-label` | chaîne de caractères | — | — | Nom accessible de la commande suivante. Par défaut, « Page suivante » en français. |
| `last-label` | chaîne de caractères | — | — | Libellé de la commande de dernière page. Par défaut, « Dernière » en français. |
| `show-more-text` | chaîne de caractères | — | — | Libellé du chargement supplémentaire. Par défaut, « Afficher plus » en français. |
| `total` | entier | `10` | à partir de 0 | Nombre total d’éléments, supérieur ou égal à zéro. |
| `page-size` | entier | `10` | à partir de 1 | Nombre d’éléments par page, strictement positif. |
| `page-size-label` | chaîne de caractères | — | — | Libellé visible et accessible du sélecteur de taille. Par défaut, « Par page : » en français. |
| `count-known` | oui/non | oui | — | Indique si le total est connu. Si le calcul n’est pas systématique, utilisez `false` pour proposer de compter les éléments. |
| `total-exact` | oui/non | oui | — | Utilisez `false` pour une estimation de `total`. La ligne affiche « ~N », le composant évite de présenter une dernière page ou un nombre de pages exact et le lien de comptage demande le total. |
| `can-count` | oui/non | non | — | Indique si l’application peut calculer le total à la demande. Dans le cas contraire, le composant ne propose ni ne demande de comptage. |
| `counting` | oui/non | non | — | Indique qu’un comptage est en cours et affiche un état d’attente à la place du nombre. |
| `has-next` | oui/non | non | — | Indique la présence d’une page suivante. Détermine la disponibilité de Suivant et du chargement supplémentaire en l’absence de total. |
| `loading` | oui/non | non | — | Première page en cours de chargement : la pagination n’affiche pas de pages, car elle ne les connaît pas, et une supposition (« 1 2 » d’après le total par défaut) afficherait une page inexistante ; elle pose `aria-busy`. Avec sa propre source, elle affiche l’indicateur de chargement ; quand elle suit un autre élément, c’est cet élément qui l’affiche. Toute valeur efface l’erreur (`load-failed`) ; la source sf.data (`data-sf-source` ou `data-sf-for`) le pose elle-même et le retire avec la première page. |
| `show-count-label` | chaîne de caractères | — | — | Libellé de la commande de comptage. Par défaut, utilise la langue de la page. |
| `counting-label` | chaîne de caractères | — | — | Nom accessible de l’indicateur de comptage. Par défaut, « Comptage » en français. |
| `first-label` | chaîne de caractères | — | — | Nom accessible et infobulle de la commande de première page. Par défaut, « Première » en français. |
| `page-field-label` | chaîne de caractères | — | — | Libellé du champ de numéro. Par défaut, « Page : » en français. |
| `show-more-busy` | oui/non | non | — | Marque le bouton Afficher plus comme occupé. Il est désactivé et affiche un indicateur de chargement jusqu’à la réception du lot. |
| `shown-label` | chaîne de caractères | — | — | Texte sous le bouton : `{shown}` pour le nombre visible et `{total}` pour le total. Par défaut, utilise la langue de la page. Cette région de statut polie annonce chaque lot après son chargement. |
| `load` | chaîne de caractères | `button` | `button`, `auto` | Mode de chargement de `more` : `button` exige un clic, tandis que `auto` charge aussi le lot si l’utilisateur fait défiler la page jusqu’au bouton. Aucun chargement automatique à l’ouverture. Le bouton reste utilisable au clavier et dans les navigateurs sans `IntersectionObserver`. La demande émise est toujours `sf-pagination-load-more`. |
| `size` | chaîne de caractères | `1` | `1/2`, `1` | Taille des champs, boutons, libellés et numéros de page : `1` ou `1/2` pour une interface dense. |
| `href` | chaîne de caractères | vide | — | Modèle d’URL : {page} est le numéro et {page-size} la taille de page, par exemple `?page={page}`. Les flèches deviennent des liens avec `rel="prev"` ou `rel="next"`, et le numéro saisi ouvre l’adresse correspondante. Annulez sf-pagination-change pour faire la navigation sur place. Sans valeur, les flèches restent des boutons. |
| `page-param` | chaîne de caractères | vide | — | Nom du paramètre d’URL qui conserve le numéro de page, par exemple `page`. Le composant le lit à l’insertion et lors des navigations dans l’historique (sf-pagination-change). Un changement de page ajoute une entrée à l’historique. La première page omet le paramètre et, si le nom est vide, l’adresse reste intacte. |
| `page-in-title` | oui/non | non | — | Ajoute le numéro au titre du document (« Actualités — Page 3 »). La première page et le retrait de l’élément rétablissent le titre initial. Une seule pagination gère le titre du document. |
| `current` | entier | `1` | à partir de 1 | Numéro de la page courante, à partir de 1. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du repère de navigation. Par défaut, « Pages de résultats » en français. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `goToPage(args: object\|number)` | objet | Passe à la page indiquée. Convertit le numéro en entier et le borne de 1 à `pageCount` si le total est connu, ou à 1 au minimum sinon. Émet sf-pagination-change uniquement si la page change. Si la liste est vide et son total connu, ne fait rien. |
| `showMore()` | objet | Émet sf-pagination-load-more avec les paramètres courants et l’élément fourni, sans effectuer de requête ni modifier l’état. |
| `loadFailed(args: object)` | objet | La première lecture a échoué et il n’y a rien à montrer : la pagination n’affiche pas de pages et retire le chargement. Avec sa propre source, elle affiche l’erreur et, si la source est indisponible, « Réessayer ». L’élément qu’elle suit affiche sa propre erreur et son propre « Réessayer ». Elle est effacée par une page que l’hôte écrit (`total`, `has-next`, `count-known`, `current` ou `page-size` changent) ou par le réglage `loading`. La source sf.data (`data-sf-source` ou `data-sf-for`) l’appelle elle-même. |
| `getTopSection()` | objet ou valeur vide | Renvoie l’élément de la section supérieure (.sf-pagination-top) ou `null` si elle n’est pas rendue. |
| `getMainSection()` | objet ou valeur vide | Renvoie l’élément de la section principale (.sf-pagination-main) ou `null` si elle n’est pas rendue. |
| `getBottomSection()` | objet ou valeur vide | Renvoie l’élément de la section inférieure (.sf-pagination-bottom) ou `null` si elle n’est pas rendue. |
| `setPageSize(size: number\|string)` | objet | Définit une taille de page positive, maintient le numéro dans les nouvelles limites et émet sf-pagination-size-change. Ignore une taille inchangée, non numérique ou non positive. |
| `setAction(action: string)` | objet | Sélectionne l’action groupée par sa valeur, ou efface le choix pour une valeur vide. Émet sf-pagination-action-change si la sélection a changé. |
| `setActionForAll(value: boolean)` | objet | Indique si l’action groupée s’applique à toutes les entrées filtrées et émet sf-pagination-action-for-all-change. Si le total est inconnu à l’activation, demande également sf-pagination-count avec le motif `action-for-all`. |
| `setState(nextState: object)` | objet | Convertit les clés en attributs kebab-case. `false`, `null`, `undefined` et une chaîne vide suppriment l’attribut ; `true` crée un attribut vide. Les autres valeurs sont converties en chaînes. |
| `onPageChange(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à sf-pagination-change. Il reçoit `(current, detail, event)`. Un argument qui n’est pas une fonction est ignoré. |
| `onShowMore(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à sf-pagination-load-more et lui transmet `(detail, event)`. Ignore les arguments qui ne sont pas des fonctions. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-pagination-retry` | objet vide | « Réessayer » dans l’erreur de la source propre de la pagination (`load-failed error` ; vocabulaire §5, `retry`) : la pagination affiche l’indicateur de chargement et l’hôte relance la même requête (la source sf.data le fait elle-même). Annuler l’événement laisse l’erreur. Une pagination qui suit un autre élément (`data-sf-for`) laisse l’erreur et son « Réessayer » à cet élément et n’envoie rien. |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-pagination>`, contrat `smart.pagination`, version `1.11.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est déjà utilisé dans des produits et peut encore évoluer. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Repère de navigation à nommer par un libellé ou `aria-label`. Au clavier : `Tab`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## Voir aussi

- [Pagination en CSS](/fr/components/navigation/pagination/) — présentation équivalente en HTML statique.
- [Liste déroulante](/fr/smart/navigation/dropdown/) — sélecteur de taille de page au fonctionnement identique.
- Recettes : [« Bas de liste »](/fr/recipes/find/list-bottom/)
