---
title: "Fil d’activité"
description: "Colonne défilante dont les entrées les plus récentes figurent en bas, pour une discussion, des commentaires, un historique ou un journal."
---

# Fil d’activité

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

Le fil convient à une conversation, aux commentaires d’une tâche, à un journal d’activité ou au suivi d’une opération. Les entrées anciennes s’ajoutent en haut sans déplacer ce que l’utilisateur lit. Une nouvelle entrée fait défiler le fil uniquement si l’utilisateur était déjà en bas ou s’il vient lui-même de l’ajouter.

Pour une liste dont on ouvre ou renomme les entrées ou qui propose des actions par ligne, consultez [Liste](/fr/smart/content/list/). Le fil transmet les demandes par événement. L’application charge les données et choisit comment représenter chaque entrée.

## Exemple

:::example {id="smart-components/list-feed/overview" label="Commentaires" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## Balisage

Donnez un nom accessible à l’élément dans le HTML et fixez la hauteur du conteneur. Le fil en occupe toute la hauteur et défile à l’intérieur.

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="Commentaires">
    <div slot="empty">Aucun commentaire pour le moment</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

Une entrée est un objet de données. Le fil lit `id` (clé stable obligatoire), `author`, `own`, `growing`, `revision`, `wait` (`delayed`, `stopped`, `network`, `none`) et `error` (`{reason, message}`). Le rendu et l’annonce par défaut utilisent aussi `author-name` et `text`. Les autres champs sont disponibles pour la fonction de rendu de l’application.

Le slot `empty` remplace la colonne tant qu’elle ne contient aucune entrée.

## États

### Vide

En l’absence d’entrées, le slot `empty` s’affiche à la place de la colonne.

:::example {id="smart-components/list-feed/state-empty" label="Vide"}
:::

### Réponse en cours de rédaction

Une réponse reçue par fragments constitue un flux. L’entrée porte `growing: true` pendant la rédaction. Chaque fragment correspond à un nouvel appel à `upsert()` avec le texte cumulatif. Tant qu’elle s’allonge, l’entrée porte `aria-busy` et n’est pas annoncée.

:::example {id="smart-components/list-feed/state-growing" label="Réponse en cours de rédaction"}
:::

## Comportement

### Données d’une source

`data-sf-source` • `data-sf-fields`

Avec l’attribut `data-sf-source`, le fil lit lui-même la source sur le serveur. Tant que la première page est en cours de chargement, une ligne avec un spinner « Chargement des entrées » s’affiche à la place de l’état vide. Si la lecture échoue : « Impossible de charger les entrées » avec « Réessayer » (événement `sf-list-feed-retry`), « Accès refusé » ou la phrase du serveur ; une réponse sans enregistrements donne l’état vide habituel. Sans source, le réglage `loading` et la méthode `loadFailed()` activent la même chose. Pour en savoir plus, voir [Données de la page](/fr/guide/smart-components/data/#données-de-la-page-data-sf-source).

```html
<sf-list-feed label="Historique de commande" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### Historique antérieur

Avec `has-more`, le fil affiche un bouton pour charger les entrées précédentes. Atteindre le haut de la colonne déclenche une seule requête : `sf-list-feed-load-more` fournit `{direction: 'before', before}`, où `before` désigne le `id` de la première entrée affichée. Passez la réponse à `prependItems({items, options: {hasMore}})`. Les entrées s’insèrent au-dessus sans déplacer la lecture. En cas d’échec, appelez `earlierFailed()` pour rendre le bouton de nouveau disponible.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### Entrées nouvelles ou modifiées

`upsert({item})` ajoute une entrée à la fin ou la met à jour sur place. Son élément reste le même et un bouton à l’intérieur conserve le focus. `upsert({item: saved, options: {replaces: localKey}})` remplace une entrée locale par la réponse du serveur sans la déplacer. `changes` règle la comparaison de deux entrées de même `id` : `content` (par défaut, les champs et `view`) ou `revision`, que l’application incrémente à chaque modification.

Le bouton d’accès à la dernière entrée fait défiler le fil vers le bas et y place le focus. `scrollToLatest({options: {instant, focus}})` fait de même. `isAtLatest()` indique si la fin du fil est visible.

### Personnaliser le rendu des entrées

La fonction `renderItem(entry, context)` renvoie un nœud, une chaîne affichée comme texte ou `null`. `context` fournit `view`, `previous`, `next`, `first` et `last` (bornes des suites d’un même auteur), ainsi que `own`, `growing`, `index`, `document` et `feed`. Sans fonction personnalisée, le fil affiche le nom de l’auteur au-dessus de la première entrée de sa série et le texte de chaque entrée.

:::example {id="smart-components/list-feed/custom-render" label="Entrées"}
:::

Pour le rendu, utilisez les classes `.sf-list-feed__item` et les modificateurs `--own`, `--first`, `--last` pour les entrées d’une même série, et `--end` pour la dernière entrée.

### Événements du flux

Une entrée en cours de réception émet `sf-list-feed-begun` à l’arrivée, `sf-list-feed-chunk` après sa mise à jour sur place, puis exactement un événement parmi `sf-list-feed-completed`, `sf-list-feed-failed` (`{id, reason, message}`) et `sf-list-feed-cancelled`. `cancel(id)` arrête aussitôt l’affichage des fragments. Il appartient à l’application de signaler l’arrêt à la source.

### Méthodes

Sauf `isAtLatest()`, chaque méthode renvoie un résultat : `{outcome: 'applied'}` ou `{outcome: 'refused', reason}`.

| Méthode | Rôle |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Remplace le fil et affiche sa fin, sans annoncer les entrées initiales. |
| `prependItems({items, options: {hasMore}})` | Ajoute les entrées antérieures en haut sans déplacer la lecture et termine la demande. |
| `upsert({item, view?, options: {replaces?}})` | Ajoute une entrée en bas ou l’actualise sur place. |
| `setView({id, view})` | Ajoute du texte à `view` dans une entrée affichée. |
| `detach(id)` | Retire une entrée. Son flux se termine avec `cancelled`. |
| `cancel(id)` | Arrête l’affichage des fragments d’une entrée en cours. |
| `redraw(id?)` | Actualise une entrée ou toutes les entrées. |
| `requestEarlier()` | Demande les entrées antérieures comme le bouton. Motifs de refus : `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | Signale un échec de chargement pour réactiver le bouton. |
| `scrollToLatest({options: {instant, focus}})` | Atteint la dernière entrée. Avec `focus`, elle reçoit le focus. |
| `announce(text)` | Émet une seule annonce différée dans la région dynamique (240 caractères maximum). |

## Accessibilité

- La zone défilante constitue un arrêt de `Tab`. `label` fournit son nom accessible ; par défaut, le composant utilise le nom localisé du fil.
- Elle contient un journal (`role="log"`) où `aria-live` est désactivé. Une seule région dynamique annonce les nouveautés sans interrompre la lecture. Avec `live="polite"` (par défaut), chaque nouvelle entrée terminée d’un autre auteur est annoncée une fois. `live="off"` laisse l’application gérer les annonces avec `announce()`. `announceItem(entry, context)` personnalise le texte annoncé.
- Lorsqu’une entrée a le focus, `↑` et `↓` atteignent ses voisines. `Home` et `End` atteignent la première ou la dernière entrée chargée. Sur la première entrée, `↑` demande l’historique antérieur. Les touches conservent leur comportement natif dans les boutons de l’entrée.
- Le défilement animé respecte `prefers-reduced-motion`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `changes` | chaîne de caractères | `content` | `content`, `revision` | Règle de comparaison de deux entrées portant le même `id`. |
| `has-more` | oui/non | non | — | Indique que des entrées antérieures sont disponibles. Le bouton apparaît et atteindre le haut du fil demande leur chargement. |
| `loading` | oui/non | non | — | Première page en cours de chargement : à la place de l’état vide, sf-empty-state processing inline, un spinner et « Chargement des entrées » (`loading-text`), et jamais « Aucune entrée pour l’instant ». `set-items` et `load-failed` y mettent fin. |
| `label` | chaîne de caractères | — | — | Nom accessible de la région. À défaut, le composant utilise le nom du fil dans la langue de la page. |
| `live` | chaîne de caractères | `polite` | `polite`, `off` | polite annonce une fois chaque entrée terminée d’un autre auteur. off laisse l’application émettre ses propres annonces avec `announce()` ou rester silencieuse. |
| `items` | liste d’objets | `[]` | — | Entrées en ordre d’affichage, en commençant par les plus anciennes. Chaque objet possède `id`. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | `default` | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `setItems(args: object)` | objet | Remplace tout le fil et montre la fin. Le contenu initial ne fait pas l’objet d’une annonce. |
| `prependItems(args: object)` | objet | Insère l’historique antérieur sans déplacer la lecture et termine la demande en cours. |
| `upsert(args: object)` | objet | Ajoute une entrée en bas ou actualise son élément sur place, uniquement lorsque son contenu affiché a changé. |
| `setView(args: object)` | objet | Ajoute du texte à `view` dans une entrée déjà affichée. |
| `detach(args: object\|string)` | objet | Retire l’entrée et met fin à son flux comme annulé. `remove()` conserve son comportement natif. |
| `cancel(args: object\|string)` | objet | Arrête immédiatement le rendu de l’entrée en cours et marque son flux comme annulé. |
| `redraw(args?: object\|string)` | objet | Recalcule le rendu d’une entrée ou de toutes les entrées après une modification des données de la fonction de rendu. |
| `requestEarlier()` | objet | Demande l’historique antérieur, comme le bouton ou l’arrivée en haut du fil. Reste sans effet tant qu’une demande est en cours. |
| `earlierFailed()` | objet | Signale l’échec du chargement et réactive le bouton. |
| `loadFailed(args: object)` | objet | La première lecture a échoué et il n’y a rien à montrer : à la place de l’état vide, une erreur, comme pour sf-search (sf-empty-state). `error` : source indisponible, « Réessayer » envoie `retry` ; `no-access` : accès refusé ; `refused` : phrase de l’hôte (`text`), rien à cliquer. Le `set-items` suivant l’efface. La source sf.data (`data-sf-source`) l’appelle elle-même. |
| `scrollToLatest(args?: object)` | objet | Fait défiler jusqu’à la dernière entrée. Avec `focus`, lui donne aussi le focus. |
| `announce(args: object\|string)` | objet | Annonce une seule fois le texte dans la région dynamique du fil, limitée à 240 caractères. |
| `isAtLatest()` | oui/non | Indique si la fin du fil est visible. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | Historique antérieur demandé : `{direction: before, before}`. Annuler l’événement équivaut à `earlierFailed()`. |
| `sf-list-feed-retry` | objet vide | « Réessayer » dans l’erreur (`load-failed error` ; vocabulaire §5, `retry`) : le composant affiche l’indicateur de chargement et l’hôte relance la même requête (la source sf.data le fait elle-même). Annuler l’événement laisse l’erreur. |
| `sf-list-feed-begun` | `{ id: any }` | Arrivée d’une entrée dont le contenu est encore en cours de réception. |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | Mise à jour et nouveau rendu de l’entrée sur place. |
| `sf-list-feed-completed` | `{ id: any }` | Le message est entièrement reçu. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | La réception du message se termine sur une erreur : `{id, reason, message}`. |
| `sf-list-feed-cancelled` | `{ id: any }` | Flux arrêté : `cancel`, attente interrompue, entrée retirée ou fil remplacé. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-list-feed>`, contrat `smart.list-feed`, version `1.6.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une région de la page. Le composant fournit son nom accessible. Au clavier : `Tab`, `Enter`, `Espace`, `↑`, `↓`, `Home` et `End`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## Voir aussi

- [Liste](/fr/smart/content/list/) — liste dont les lignes proposent des actions.
- [Conserver la position de lecture](/fr/guide/functions/screen/reading-position/) — `SF.readingPosition`, règle suivie par le fil.
- Recettes : [« Liste de messages et de conversations »](/fr/recipes/find/mail-chat-list/)
