---
title: "Données du serveur"
description: "Connectez les composants Smart à un port de l’hôte, lancez les requêtes au plus tôt, gérez les réponses et les conflits. Affichez les états des données, les flux et les estimations du nombre d’enregistrements."
---

# Données du serveur

Les données proviennent de l’application hôte qui contient le composant, par exemple Larena, une solution Bitrix ou une messagerie. Le composant demande des opérations en utilisant les verbes du vocabulaire du framework. Un adaptateur généré les traduit en requêtes adressées au port de l’hôte.

## Port

Un composant qui communique avec un hôte déclare son port :

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- Les actions utilisent des verbes de vocabulaire tels que `refresh`, `save`, `delete`, et `load-more`.
- **La construction génère un adaptateur par port.** L'adaptateur traduit les verbes et leurs charges utiles en intentions de port, fournissant `sequence`, l'objet `query`, `revisions` par ID d'enregistrement et `action_id`. Il traduit les réponses de port en réponses de vocabulaire.
- L'adaptateur gère toute la construction de la demande de port pour le composant.
- La page passe le port par l'action de base `connect-port {port}`. Chaque élément intelligent le expose par `connectPort(port)` et stocke le port sur l'instance.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### Ports à l'intérieur des assemblages

L'exécution prend en charge `connect-port` sur un assemblage. L'assemblage stocke le port et le transmet à chaque partie descendante dont le manifeste déclare le même port `id`, à n'importe quelle profondeur. Les parties ajoutées plus tard le reçoivent également, y compris les rôles par enregistrement, les parties restaurées par `if`, et les parties commencées lorsque le conteneur s'ouvre.

- La page passe chaque port une fois, à l'assemblage de haut niveau.
- Une partie qui ne reçoit jamais son port renvoie `unavailable` avec raison `port-not-connected`.
- La règle se lit sur les données. La propagation du port a lieu en dehors des règles.

Le test d'écran d'administration comporte quatre parties avec des ports nichés à l'intérieur d'un ou deux niveaux. Sans propagation, la page devrait connecter chaque partie individuellement.

Les noms d'intention de port restent partie intégrante du contrat versionné avec le serveur. Renamer un nom pour correspondre à un verbe de vocabulaire nécessiterait une nouvelle version majeure de port.

### Port déclaré sur un élément

Une liste attend normalement que son code soit chargé avant de demander des données hôte. Sur une page froide, cela peut prendre plusieurs secondes, avec la réponse du port arrivant plus tard. Si la page connaît la requête initiale de la liste, déclarez le port directement à l'intérieur de l'élément en utilisant une île JSON :

```html
<sf-view id="list" aria-label="Catalogue">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  ...état initial de l'élément...
</sf-view>
```

| Zone | Objet |
|:---|:---|
| `port` | Identifiant de port requis. |
| `version` | Version Port. L'élément rejette les versions qu'il ne supporte pas. |
| `url` | URL du port pour le transport standard : un `POST {intent, payload, page}` de même origine avec des cookies et une réponse JSON. Sans `url`, le registre du port page . |
| `capabilities` | Fonctionne les supports du port. L'élément peut les rendre avant de recevoir une réponse, donc sa première rendu a déjà les contrôles finaux. |
| `first` | L'élément est appelé en premier comme `{intent, payload}`, omettant `sequence` et `reason`. Pour un transport spécifique au produit, `body` fournit l'organisme de demande comme-est. |
| `connect` | Définir `false` pour que Core démarre l'appel et laisser le propre adaptateur page . |
| `csrf` | Avec `"meta:<name>"`, envoie le contenu de `<meta name="<name>">` dans l'en-tête `X-CSRF-TOKEN`. |

Core utilise `SF.EarlyPort` pour gérer la déclaration :

1. **Envoyer le premier appel dès que Core est lancé.** Pour les éléments de la page initiale, l'appel commence par DOMContentLoaded, avant tout code de composant. Loader lit les éléments ajoutés plus tard lorsqu'il les trouve.
2. **Connectez le port.** Une fois l'élément défini, Core passe le port par `connect-port` dans la même tâche. Cela ne nécessite pas de code de page. Core laisse une connexion fournie par page existante en place.
3. **Déléver la réponse anticipée une fois.** L'élément .s premier appel avec cette intention reçoit le résultat anticipé seulement si l'ID port, version, intention, et le match de charge utile, l'appel a commencé il y a moins de 10 secondes, et la page n'a pas été restaurée à partir du cache arrière/vers le début. La comparaison de charge utile trie les clés et ignore `sequence` et `reason`. Sinon, l'élément fait sa demande normale et avorte tout appel anticipé encore en vol. Un appel précoce échoué est réessaye et ne compte jamais comme un échec d'élément.
4. ** Chargez cet élément en premier.** Loader priorise sa règle, ses parties nichées, et leurs dépendances. La base les définit en un lot séparé.

L'île reste dans le DOM pour que l'élément puisse lire les fonctionnalités et la requête initiale. JSON invalide, un `port` manquant, ou un `url` non-chaîne produit un avertissement de console. L'élément attend alors que la page connecte un port.

**Déclarez seulement une requête que la page connaît.** Correspondez à la taille de page affichée par pagination et au tri et filtre les serveurs stockés pour l'utilisateur. Si une préférence existe uniquement dans le navigateur, comme une taille de page dans `localStorage`, omettre `first`. Un décalage coûte une requête supplémentaire mais n'affiche jamais des lignes d'une requête différente. Dans l'environnement de test, des lignes sont apparues 0.3–0.7 secondes plus tôt sur fast-4G avec 4× CPU throttling, en utilisant une seule requête hôte.

Un produit avec son propre transport garde son adaptateur. Set `"connect": false` dans l'île et fournir `first.body` et `"csrf"` selon les besoins. Core démarre l'appel. Avant d'envoyer une demande, l'adaptateur vérifie une réponse précoce:

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // une île sans URL utilise ce port

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

Pour plus de détails sur la mise en œuvre, voir `docs/developer/early-port.md` dans le site web simai/ui-source.

### Première réponse et revalidation du contexte

La page peut inclure la première réponse listÕs dans le HTML comme une île `first-answer` sur `sf-view`, en utilisant le format de réponse port. La liste fonctionne alors même avant que le port se connecte.

- **Les capacités sont disponibles avant la réponse** par la déclaration de port ou `capabilities` à côté de `first-answer`. Le premier rendu a la mise en page finale, donc la revalidation ne reconstruit pas la barre d'outils ou les lignes.
- **La révision répète la requête intégrée par la page.** Elle utilise la requête originale plutôt que de la reconstruire à partir de la réponse.
- **Une réponse inchangée laisse le DOM intact.** Le composant compare les versions, ou compare les enregistrements, le dénombrement et les colonnes lorsque les versions sont absentes.
- **Une réponse différente ne change que les enregistrements**, correspondant à `id` dans un cadre. Le bloc reste monté, sans squelette intermédiaire.
- **Recherches et filtres conservent le bloc d'enregistrements en hauteur** en attendant. Les enregistrements précédents sont réduits et marqués `aria-busy`. Le contenu change ensuite dans un cadre.

L'insertion de la première réponse augmente le temps de première octet si le serveur doit la récupérer. Une requête de 400 ms ajoute 0,4 secondes. Lorsque le serveur n'a pas encore la réponse, déclarer le port peut livrer les mêmes lignes plus tôt. Sur la page de stockage de Larena ., redonner pendant la revalidation la mise en page augmentée de 0.13 à 0,32. La revalidation d'arrière-plan élimine ce changement supplémentaire.

**Données non sollicitées.** Un port peut pousser un bloc de réponse, un nouveau message ou progresser sur une tâche de longue durée. L'adaptateur le livre au composant qui détient le port. Le composant écrit ses valeurs et rapporte la mise à jour à travers les événements de flux décrits ci-dessous. L'événement `change` est réservé aux actions utilisateur. Chaque push commence un tour avec une chaîne vide de causes.

## Source des données

Dans un assemblage, la partie affectée au rôle `source` fournit des données. Les exemples utilisent le nom illustratif `sf-source`. Cette étiquette n'est pas expédiée. La partie prend `collection`, `query`, `filters`, `sort`, `page`, et `page-size`, interroge l'hôte par le port, applique seulement la plus récente réponse (`concurrency: latest` pour lire), et calcule l'état des données. Il émet des événements pour les données non sollicitées et l'activité de flux.

| Valeur de source | Clé d'assemblage | Signification |
|:---|:---|:---|
| `items` | `items` | Des dossiers. |
| `total` | `total` | Nombre d'enregistrements. Une valeur de `null` signifie qu'elle n'a pas encore été comptée. |
| `total-exact` | `total-exact` | `false` si `total` est approximatif. |
| `has-more` | `has-more` | Indique si d'autres enregistrements sont disponibles. La source calcule cette valeur. |
| `state` | `state` | État des données. |
| `message`, `reason` | `message`, `reason` | Message hôte et code de raison pour toute réponse autre que `applied`. |

- `page` est un numéro de page basé sur un seul et `page-size` est le nombre d'enregistrements par page. Les deux sont des numéros, comme fourni par `sf-pagination`. La pagination basée sur le curseur lit la clé d'enregistrement `cursor`.
- `sort` est une liste de `[{key, direction}]`, avec la colonne primaire en premier, comme retourné par le port de vue des données.
- Une nouvelle requête conserve la page courante à moins qu'une règle ne retourne la liste à la page 1.

Un composant sans l'effet secondaire `network` ne fait aucun appel réseau. Il reçoit des données par le biais d'un port source ou hôte.

## Réponses des hôtes

L'hôte renvoie une des quatre réponses à chaque demande.

| Réponse | Signification | État HTTP de Larena |
|:---|:---|:---|
| `applied` | L'opération a réussi. | 200 |
| `conflict` | Le dossier a changé. La réponse fournit sa version actuelle. | 409 |
| `refused` | Permission de refuser ou données non valides. La réponse donne une raison. | 422 |
| `unavailable` | L'hôte n'a pas répondu ou la capacité n'est pas disponible. | Autres statuts, tels que 503 |

La source traduit les réponses de l'hôte en états de données. Les comparaisons de raison traitent les traits et soulignent comme équivalents. Par exemple, `access-denied` et `access_denied` représentent la même raison parce que l'hôte de référence et Larena utilisent différents séparateurs.

Le côté de l'attente enregistre un cinquième résultat local :

- ** `cancelled` ** signifie que l'utilisateur a cessé d'attendre, une nouvelle exécution a remplacé l'exécution courante, ou l'instance a été supprimée de la page. Annulation saute `otherwise` et laisse l'état de la liste inchangé.
- Le côté d'attente fournit également deux codes de raison: `busy` avec `refused` lorsque `drop` rejette une demande lors d'une exécution antérieure, et `timeout` avec `unavailable` lorsque l'attente dépasse son `timeout`.

## Sept États de données

L'état des données est toujours un de `idle`, `loading`, `ready`, `empty`, `error`, `refused`, ou `unavailable`. Le composant affiche chaque état lui-même.

| Réponse de l'hôte | État |
|:---|:---|
| `applied` avec des enregistrements | `ready` |
| `applied` sans enregistrement | `empty` |
| `refused` sans raison ou raison d'accès (`forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| `refused` avec une autre raison, comme `query_invalid`, `sort_invalid`, `settings_invalid`, ou `view_unknown` | `error` avec l'hôte `message`. La barre d'outils et la requête restent disponibles. |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| Défaillance réseau ou HTTP 5xx | `error` |

:::diagram {engine=mermaid title="Une requête entre dans le chargement, puis la réponse de l'hôte sélectionne l'un des cinq états. Une nouvelle requête ou une nouvelle tentative retourne au chargement."}
flowchart LR
    idle(["idle"]) -- "request" --> loading(["loading"])
    loading --> ready(["ready : enregistrements disponibles"])
    loading --> empty(["empty : aucun enregistrement"])
    loading --> refused(["refused : accès refusé"])
    loading --> error(["error : requête invalide ou erreur"])
    loading --> unavailable(["unavailable : l’hôte n’a pas répondu"])
:::

- `idle` signifie qu'aucune demande n'a été faite. `loading` signifie que le composant attend une réponse.
- .Loading more . combine `has-more` avec une opération `load-more` en cours.
- Si l'accès à une conversation ouverte est révoqué, `refused` élimine également le projet et les entrées non envoyées dans le flux et le compositeur de messages.

### État vide

Lorsqu'une réponse arrive sans rien afficher, les composants de données utilisent le même bloc [État vide](/fr/smart/feedback/empty-state/), `<sf-empty-state>`. Un squelette apparaît pendant que la requête est en attente. Une fois la réponse arrivée, enregistre ou un état vide la remplace. Le composant sélectionne la raison à partir de la réponse hôte et de la recherche et des filtres actuels. L'application n'a pas besoin de configuration supplémentaire.

| État des données | Motif (`kind`) | Décision |
|:---|:---|:---|
| `refused` | `no-access` | Aucun |
| `error`, `unavailable` | `error` | . Retry répète la requête. |
| `empty` avec une recherche active ou des filtres | `nothing-found` | .Clear search, .Clear search, .Clear search and filtres, .Clear . |
| `empty` sans recherche ou filtre | `no-data` | .Créer si l'application permet la création. |

- **Présentation complète.** Les tableaux, panneaux et pages entières utilisent une icône, un titre, une explication et des actions. La taille suit celle de l’hôte. Par défaut, le titre est un titre sémantique de niveau trois. Modifiez `heading-level` pour choisir un autre niveau.
- **Layout compact.** Menus, déroulants et résultats de recherche utilisent `layout="inline"` ou `size="1/3"`. La mise en page prend une ligne à la hauteur d'un contrôle taille-1/2, sans titre et au maximum un lien d'action. Pour un `listbox` ou `menu`, placez-le en dehors de l'élément liste de manière à ce que la navigation flèche-clé la saute.
- Les chaînes par défaut suivent la langue de page, par exemple .Rien ici, .Rien trouvé, .Accès refusé, et .Couldn.
- Les lecteurs d'écran annoncent . Rien de trouvé et des erreurs poliment. Une erreur suite à une action utilisateur est annoncée immédiatement (`role="alert"`). Les composants qui gèrent leurs propres annonces définissent `live="off"` sur l'état vide.

## Changements et conflits

Les mutations reçoivent les mêmes quatre réponses: `applied`, `conflict`, `refused`, ou `unavailable`.

**Les mutations** sont des verbes qui changent les données hôtes: `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, et `read`. D'autres verbes récupèrent des données ou agissent localement. Ne jamais utiliser `concurrency: latest` pour une mutation. L'hôte peut déjà avoir appliqué la modification lorsque la requête est avortée.

- Chaque mutation inclut le record . `revision` pour comparer et faire un swap. Les rétractations conservent la révision **originale**. Les mutations en vrac envoient `revisions` par ID d'enregistrement.
- `client-key` est l'identificateur stable de mutation. Le reessai avec la même clé identifie la même mutation. La source génère la clé.
- **Une révision par enregistrement.** Les sections partagent la révision par enregistrement. `group.load` retourne la révision complète par enregistrement, et `group.save` compare avec elle. Sauvegarder contre une révision ancienne renvoie `conflict` avec la version actuelle. Le port `simai.property-view-port` et le set `view` `sf-view-properties` suivent ce contrat. Pour un hôte sans `group-load`, le composant utilise `record.load` une fois par révision. Voir [Une section d’enregistrements](/fr/guide/smart-components/first-paint/#une-section-d-enregistrements).
- Une réponse `conflict` inclut la révision actuelle. Si le port le omet, comme le port de visualisation des données 1.12 le fait, le source recharge la liste.
- Un conflit en vrac inclut `conflicts [{id, current-revision}]`. Un compte modifié est rapporté dans `current-total`. Larena envoie `conflicts` comme un objet `{id: revision}`. La source accepte les deux formes.
- Une réponse `refused` avec `confirm_required` inclut `confirm {summary, digest}`. Après que le rôle `confirm` répond, réessayez la mutation avec `confirm: <digest>`. Ceci s'applique également à la masse de `apply`.

## Deux formats de réponse

La source accepte les deux formats de réponse utilisés par les ports :

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "Enregistrement modifié"}
```

Le port de vue des données utilise le premier format. Le port de vue des propriétés utilise le deuxième format plat. Les demandes de vue des données incluent `sequence` et un objet `query`, tous deux remplis par l'adaptateur.

## Cours

Le streaming des réponses d'IA, des téléchargements de fichiers et des tâches de longue durée partagent un cycle de vie. Le composant qui détient le port émet les événements suivants. Chacune porte le record `id`.

| Événement | Étiquette | Signification |
|:---|:---|:---|
| `begun {id}` | Démarré | Le flux a démarré. Le drapeau `growing` est vrai. |
| `chunk {id, …}` | Épais | Plus de texte est arrivé, ou un téléchargement ou une tâche rapporté `done` et `total`. |
| `completed {id}` | Terminé | Tout le flux a été terminé avec succès. |
| `failed {id, reason, message}` | Échec | Le flux s'est terminé par une erreur. |
| `cancelled {id}` | Annulé | L'utilisateur a arrêté le flux ou la portée d'instance a pris fin. |

:::diagram {engine=mermaid title="Un flux commence, reçoit des morceaux et se termine exactement une fois terminé, échoué ou annulé"}
flowchart LR
    start(["begun"]) --> growing["Réception des fragments, growing vaut true"]
    growing -- "completed" --> done["Terminé"]
    growing -- "failed" --> failed["Échec"]
    growing -- "cancelled" --> cancelled["Annulé"]
:::

- L'événement de démarrage est `begun`. L'élément de base utilise déjà `started` pour signifier que l'assemblage a démarré cet élément.
- Exactement un de `completed`, `failed`, ou `cancelled` termine le flux et définit `growing` à faux. La liste reste `ready` dans tout le monde. Le record croissant est marqué `aria-busy`.
- Une action comme `submit` ou `attach` répond au démarrage du flux. Règles qui dépendent de son écoute finale pour `completed`, `failed`, ou `cancelled`.
- `cancel {id}` demande à l'hôte de cesser de produire des données. Si l'hôte manque de cette capacité, le composant arrête d'attendre, ignore les morceaux suivants, et termine le flux localement avec `cancelled`.
- Chaque morceau passe un enregistrement par ID. La révision du disque augmente à chaque morceau, ou la liste déclare `changes: content`. Voir [Grands jeux d’enregistrements](/fr/guide/smart-components/entries/#grands-jeux-d-enregistrements).
- Chaque morceau entrant commence son tour.

**Messagerie.** La messagerie distingue l’attente d’une réponse et sa génération par l’assistant. `stop {conversation, id?}` signifie « cesser d’attendre ». Après `applied`, la source cesse d’afficher les nouveaux fragments, l’enregistrement reçoit `wait: stopped` et le flux se termine localement avec `cancelled`. Le serveur peut encore achever la réponse. Pour arrêter la génération elle-même, demandez `cancel {id}` par la capacité de port `reply-cancel`. Le champ `wait` accepte `delayed`, `stopped`, `network` ou `none`. Une valeur `null` est traitée comme `none`.

## Dénombrement approximatif (J~NJ)

Lorsque `total-exact: false`, faites précéder le total approximatif fourni par l’hôte d’un tilde, par exemple « ~1 240 enregistrements ». Pour exécuter une action sur tous les enregistrements correspondant au filtre, il faut connaître leur nombre exact, avoir appliqué les filtres et disposer de la capacité `bulk-under-filter`. L’action reste indisponible tant que le total est approximatif.

## Voir aussi

- [Assemblages](/fr/guide/smart-components/assemblies/) explique comment les clés relient la source à la liste.
- [Règles](/fr/guide/smart-components/rules/) couvre l'attente de l'hôte, la ramification sur une réponse et la gestion des exécutions concurrentes.
- [Noms et vocabulaire](/fr/guide/smart-components/names/) décrit les verbes et leurs intentions de port correspondantes.
