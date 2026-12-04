---
title: "Assemblages"
description: "Construisez un écran, une carte ou un panneau avec des composants Smart. Reliez les parties à l’aide de rôles et de clés de données, répétez-les par enregistrement et gérez la disposition, les événements, la portée des instances et la persistance."
---

# Assemblages

Un assemblage est un composant construit à partir d’autres composants : écran, carte ou panneau, par exemple. Il est organisé en **parties**, **données** et **règles**. De l’extérieur, il présente la même interface en quatre volets que les autres composants. Cette page explique les données, rôles, liaisons, mises en page, limites de l’assemblage et portée des instances. Les règles sont décrites dans une page dédiée.

Pour créer un montage, décrivez-le dans un manifeste et enregistrez-le avec `SF.Assembly.define(manifest, {layouts, lang})`. Vous pouvez ensuite utiliser son tag sur la page comme n'importe quel autre composant. La distribution n'inclut pas encore les ensembles. Les tags `sf-record-list`, `sf-source`, `sf-search-field`, `sf-field-group`, et `sf-contact-row` sont illustratifs.

## Exemple d'une liste d'enregistrements consultable

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="Dans une liste d'enregistrements, les reliures transportent des données entre les parties et une règle traite l'événement ouvert"}
flowchart TB
    subgraph links["Liaisons : une partie écrit une clé, une autre la lit"]
        direction LR
        search["Recherche"] --> query(["query"]) --> source["Source"] --> items(["items"]) --> list["Liste"]
    end
    subgraph moment["Règle r-open : à l’ouverture d’un enregistrement"]
        direction LR
        rule{{"Définir chosen et émettre open"}} --> chosen(["chosen"])
        rule --> out["Événement externe : open"]
    end
    list -- "événement open" --> rule
:::

Lorsque l'utilisateur tape, le champ de recherche écrit `query`. La source reçoit la nouvelle requête et écrit `items`, et les rerenders de liste. Les liens gèrent cette séquence entière. Les règles gèrent les événements individuels : lorsqu'un enregistrement s'ouvre, rappellez son ID et avisez le parent. Lorsque le parent demande un rafraîchissement, demandez à la source de rafraîchissement.

L’application de démonstration ui-admin utilise cette approche pour un écran complet : menu, en-tête, liste d’enregistrements et panneau de fiche avec des sections chargées à la demande. La liste permet de rechercher, filtrer, trier, paginer et enregistrer des vues. Les trois assemblages passent la validation et les 35 scénarios de navigateur, sans JavaScript propre à cet écran.

## Chaque clé de données a un propriétaire

Un assemblage déclare ses clés. Chacune possède un type et **un seul responsable** autorisé à l’écrire.

| Propriétaire | Qui écrit la clé |
|:---|:---|
| Nom du rôle | La partie de ce rôle, par une obligation d'une de ses valeurs. |
| `parent` | Le parent. La clé représente un réglage de l’assemblage lui-même. |
| `logic` | Le montage est une règle. Studio appelle cela une variable. |
| `derived` | Aucun producteur. L’assemblage calcule la valeur de cette clé à partir d’autres clés. |

- Une clé `logic`-propriétaire nécessite une valeur `initial` de son type déclaré. Son étiquette vient de `keys.<key>` dans le fichier linguistique.
- Le type `state` contient l'un des sept états de données: `idle`, `loading`, `ready`, `empty`, `error`, `refused`, ou `unavailable`.
- L'écriture d'une clé non déclarée, d'une clé extérieure à son propriétaire ou d'une valeur du mauvais type provoque le rejet de l'exécution et la saisie de l'écriture.
- Chaque instance d'assemblage a ses propres clés. Deux assemblages peuvent utiliser les mêmes noms indépendamment.

## Clés dérivées

Une clé peut être calculée à partir d'autres clés:

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from` est une lecture ou une condition construite à partir des opérations qui règlent le support, telles que `sum`, `object`, `choose`, `eq`, ou `all`. Voir [Lisez et leurs sources](/fr/guide/smart-components/rules/#lisez-et-leurs-sources). Il n'y a pas d'expressions arbitraires, de fonctions ou de boucles. Pour d'autres calculs, utilisez une valeur calculée dans une partie `behaviour.js` ou laissez l'hôte faire le travail.
- Les parties, les règles et les parents ne peuvent pas écrire une clé dérivée directement.
- Le temps d'exécution calcule les clés dérivées après l'application d'un tour . écrit et avant de propager les résultats par des liaisons. Toutes les parties voient donc un état cohérent. Un résultat inchangé ne se propague pas à nouveau.
- Les clés dérivées n'ont aucun effet secondaire. La validation rejette les cycles entre elles.
- Si deux règles répondent au même événement en définissant un drapeau à `true` ou `false`, exprimez la condition une fois comme une clé dérivée.

:::diagram {engine=mermaid title="Forme conditionnelle : le choix écrit le genre, et la clé dérivée est-société permet le champ d'identification du contribuable"}
flowchart LR
    choice["Choisir un particulier ou une entreprise"] --> kind(["kind"])
    kind --> derived{{"is-company : kind vaut company"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["Champ d’identification fiscale"]
:::

## Rôles et liens

Un **binding** maintient l'état en synchronisation. Il relie une clé à un paramètre de partie pour la lecture, ou une valeur de partie pour une clé pour l'écriture. Une partie insérée plus tard reçoit immédiatement la valeur actuelle. Les valeurs égales ne sont pas envoyées deux fois.

| Entrée dans `bind` | Direction |
|:---|:---|
| `"settings.<setting>": "<key>"` | Key → Paramètre de la pièce |
| `"values.<value>": "<key>"` | Valeur de la pièce → clé. La pièce possède la clé. |

- Chaque reliure est vérifiée par rapport à l'interface de la partie.
- Une partie ne peut remplir un rôle que si elle soutient ce rôle est des liens.
- Les parties lisent et écrivent des clés et effectuent des demandes de règles. Ils ne s'appellent pas directement ni ne s'écoutent les événements.

Un rôle accepte les domaines suivants :

| Zone | Objet |
|:---|:---|
| `part` | Part tag, éventuellement attaché à une version majeure, comme `"sf-view-table@2"`. |
| `accepts` | Interface que la pièce doit implémenter, comme `"map-view@1"`. |
| `bind` | Des liens aux clés. |
| `settings` | Les paramètres constants sont passés à la pièce. |
| `start` | Quand commencer la partie. Voir [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/). |
| `if`, `hidden` | Quand retirer ou masquer la pièce, comme décrit ci-dessous. |
| `each` | Répéter le rôle de chaque enregistrement dans une liste. |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **Paramètres constants.** Un rôle peut passer des valeurs fixes telles que `"settings": {"name": "inn", "required": true}`. Chaque paramètre est validé contre l'interface de la partie comme une liaison. Mettre le texte fixe orienté vers l'utilisateur dans le fichier de langue de l'assemblage sous `roles.<role>.settings.<setting>`. La partie le reçoit dans sa propre langue. Pour le texte qui vient de données, comme un nom d'enregistrement ou un message d'hôte, lier le paramètre à la clé qui le détient.
- **Listes fixes.** Pour les choix, les onglets fixes et les colonnes de table, spécifiez uniquement les valeurs et les clés, comme dans `"options": [{"value": "open"}, {"value": "won"}]` et `"columns": [{"key": "title"}]`. Stockez les étiquettes dans le fichier de langue. Voir [Étiquettes pour les listes fixes](/fr/guide/smart-components/language/#étiquettes-pour-les-listes-fixes).
- **Lie de forcement dévoilée.** Une liaison peut retarder la livraison: `{"key": "query", "debounce": 250}`. La clé change immédiatement. La pièce reçoit la valeur après 250 ms sans changement supplémentaire. Le seul opérateur de liaison est `debounce`.
- **Part version majeure.** Pin une version majeure avec `"part": "sf-view-table@2"`. Au temps de chargement, l'exécution rejette une version majeure différente et rapporte `major-mismatch` avec les deux versions. Voir [empreinte du contrat](/fr/guide/smart-components/folder/#empreinte-du-contrat).
- **Lire plusieurs valeurs ensemble.** Si une pièce a besoin de plusieurs valeurs à la fois, liez-la à une clé d'objet avec un propriétaire. Cela évite de coordonner plusieurs clés avec des propriétaires différents.
- **Rôles basés sur l'interface** Utilisez `"accepts": "<interface>@<major>"` pour vérifier une partie `implements` déclaration, tout comme pour le contenu de l’emplacement. Une partie du paquet partenaire peut rejoindre un assemblage par un rôle basé sur l'interface ou une machine à sous. Voir [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/).

## Pièces de présentation et de cache

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| Zone | Effet | Quand l'utiliser |
|:---|:---|:---|
| `if` | Bien que false, supprime la partie du DOM, a soumis les valeurs des formulaires et la validation. L'instance conserve son état pour quand elle retourne. Les règles pour son rôle ne s'exécutent pas tant qu'elle est absente. | La partie n'est pas pertinente, comme un champ d'identification d'une société pour un particulier. |
| `hidden` | Bien que vrai, conserve la partie dans le DOM avec l'attribut `hidden` et désactive chaque champ de formulaire à l'intérieur. Ces champs ne soumettent ni valeurs ni blocs de soumission. | L'utilisateur peut ramener la pièce immédiatement. |

- `if` et `hidden` prennent une clé booléenne ou sa négation, `!<key>`.
- Le réglage de `if="<key>"` sur un élément de mise en page applique la condition à chaque rôle à l'intérieur.
- Un champ caché uniquement avec CSS peut toujours soumettre une valeur vide ou une soumission de bloc avec une erreur que l'utilisateur ne peut pas voir. Utilisez `if` ou `hidden` pour contrôler sa participation dans le formulaire.

## Un rôle pour chaque enregistrement

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each` nomme une clé de liste dont les enregistrements ont un `id`. Écrivez `<x-role name="contact">` une fois dans la mise en page. L'assemblage répète le rôle pour chaque enregistrement dans l'ordre de liste.
- Chaque partie occupe le rôle `contact[<record-id>]`. Ses entrées `bind` peuvent lire `entry.<field>`.
- Lorsque la liste change, l'assemblage correspond à des pièces par ID d'enregistrement. Un enregistrement qui reste conserve son élément, l'entrée de l'utilisateur et les identifiants. Enlever un enregistrement supprime sa partie et termine cette partie de portée.
- Les règles écoutent `contact.<event>` de tout enregistrement. Une lecture comme `{"entry": "<field>"}` accède à l'enregistrement dont la partie a émis l'événement.
- Utilisez les étapes `append` et `remove` pour modifier une liste appartenant à des règles. Une partie qui possède une liste peut l'écrire directement.
- Un emplacement par enregistrement répète le contenu fourni par page. Un rôle par enregistrement répète les pièces appartenant à l'assemblage.

### À l'intérieur d'un panneau de conteneur

Lorsqu'un rôle avec `each` place son `<x-role>` à l'intérieur d'un panneau contenant, l'assemblage répète l'ensemble du panneau dans l'ordre d'enregistrement. Cela fonctionne avec un élément `role="tabpanel"`, un élément `<details>`, ou une section `sf-accordion`. Chaque panneau obtient `data-entry="<record-id>"`. Le conteneur utilise la même liste pour ses éléments et affiche le panneau d'enregistrements sélectionné.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- Écrivez le panneau une fois dans la mise en page. Vérifiez 4 que son conteneur prend la liste de rôles par le biais de `"settings.items": "<key from each>"`.
- Un conteneur marque un panneau fermé `hidden`. Une pièce avec `start: "opened"` à l'intérieur de celui-ci commence lorsque l'utilisateur ouvre son onglet.
- Le panneau d'enregistrement dans l'environnement de test utilise ce modèle pour les sections fournies par l'hôte, avec un onglet et une partie par section.

## Dispositions

Une mise en page est un modèle HTML d’assemblage. Il place les rôles en utilisant `<x-role>` et peut afficher des valeurs clés. Changer de mise en page déplace les parties et conserve leur état. Pour un rôle avec `each`, l'assemblage répète `<x-role>` pour chaque enregistrement.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## Interface d'assemblage

Un assemblage expose les mêmes quatre membres d'interface en tant que partie.

| Membre | Déclaration | Dans l'assemblage |
|:---|:---|:---|
| `settings` | Déclarez une clé détenue par `parent`. | Les règles peuvent réagir aux changements par `outside.<setting>`. |
| `values` | Définir `"value": "<key>"` sur la valeur. | La valeur expose cette clé, qui conserve son propriétaire unique. |
| `events` | Utilisez une étape `emit` dans une règle. | — |
| `actions` | Déclarez l'action. | Les règles répondent à `outside.<action>`. |

Le parent peut lier les paramètres et les valeurs, écouter les événements et demander des actions comme il le ferait avec une partie ordinaire. Il n'a pas besoin d'accéder à l'assemblage interne.

La page passe le port hôte à l'assemblage de haut niveau une fois. L'exécution le livre aux pièces nichées. Voir [Ports à l'intérieur des assemblages](/fr/guide/smart-components/data/#ports-à-l-intérieur-des-assemblages).

## Périmètre de l’assemblage

- Les événements d'interface de partie s'arrêtent à la limite d’assemblage. Une étape `emit` envoie explicitement un événement d'assemblage.
- Les événements ordinaires DOM tels que `change`, `input`, et `click` d'un champ de formulaire à l'intérieur de l'assemblage peuvent traverser la bordure. Un événement d'interface déclaré avec `"carries": "native"` peut également traverser.
- Une action non gérée par une règle est enregistrée. Elle ne se propague pas au parent.
- La page ne voit que les événements de l’assemblage comme son interface d'événement public.

## Identifiants d'instance

Un ID instance est son chemin **role**.

| Emplacement | Identification |
|:---|:---|
| Intégration dans une page | `page/<host id or data-sf-role>` |
| Dans un assemblage | `<parent ID>/<role>` |
| Partie par enregistrement | `<parent ID>/<role>[<record ID>]` |

- Les modèles dérivent les IDs pour `for`, `aria-controls`, et `aria-labelledby` du chemin. Remplacez chaque séquence de caractères non lettres par `-`, puis ajoutez `--<local name>`. Un compteur changerait lorsque les instances sont réordonnées, et le balisage rendu par le serveur ne pouvait pas le reproduire.
- Une instance de haut niveau sans `id` ou `data-sf-role` produit un avertissement et reçoit `<tag>[<n>]` selon l'ordre du document.
- Les chemins doubles produisent une erreur de journal. La deuxième instance ne démarre pas.
- Une instance trouve son parent en repérant dans le DOM l’hôte d’assemblage le plus proche, même si cet hôte n’est pas encore défini. Ses tours d’exécution attendent le démarrage du parent.

## Annonces de lecteur d'écran

Comme n'importe quel composant, un assemblage déclare son rôle et son nom accessible dans `accessibility`. Liste des valeurs à annoncer dans `accessibility.announces`. Le réglage `heading-level` fournit le niveau de la position. Voir [Accessibilité](/fr/guide/smart-components/accessibility/).

## Champ d'application de l'instance

Chaque instance, y compris une partie, un assemblage, ou une partie par enregistrement, a un **scope**. L'exécution fournit ce signal d'annulation au comportement et à l'assemblage de l'instance.

- Tout ce que l'instance commence appartient à son champ d'application, y compris les auditeurs d'événements sur la page et d'autres nœuds, minuteurs, requêtes, flux, observateurs, et toute couche qu'il enregistre.
- Enlever l'instance de la page finit son champ d'application sauf s'il est réinséré dans le même cadre. Un champ d'application se termine aussi lorsqu'un enregistrement laisse un rôle par enregistrement ou son assemblage contenant est supprimé. Tous les travaux liés à l'espace d'application sont annulés immédiatement.
- Une étape en attente lorsque le champ d'application finit retourne `cancelled`. Une mutation déjà envoyée à l'hôte n'est pas rebondie. Les logs d'exécution et rejette toute réponse tardive.
- Une partie détachée par `if` ou déplacée pendant un changement de mise en page conserve son champ d'application.
- `behaviour.js` reçoit le champ et le transmet à tout ce qu'il commence :

```js
// le spectus est le signal d'annulation des fournitures d'exécution au comportement d'instance
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

Vérifiez 36 montages et supprime une instance 100 fois et compte ce qui reste.

## Un modèle de composition

L’assemblage est le modèle de composition à l’exécution. Les documents de composition Recipe et Document utilisés par Docara et Larena peuvent être compilés en assemblages avec rôles, types de clés standard, liaisons et règles. Ils peuvent aussi servir de formats de stockage et de publication. Ils ne définissent pas d’autres portées, liaisons, événements ou règles à l’exécution.

## Historique et persistance

En production, le bus ne stocke que l'état actuel. Son historique est un journal de développement. Une clé peut déclarer les drapeaux suivants:

| Drapeau | Objet |
|:---|:---|
| `"undoable": true` | Annuler et refaire l'histoire |
| `"persist": "url"` | Liens profonds et navigation par bouton arrière |
| `"persist": "local"` | Souvenez-vous de la vue préférée de l'utilisateur |
| `"persist": "host"` | Conserver une préférence dans l'application |

- **Seul le montage de haut niveau persiste les clés.** Les clés d'assemblage nichées restent en mémoire, et le journal enregistre ceci.
- **Le support d'annulation est reporté dans cette durée d'exécution.** Une clé peut déclarer `undoable` et fonctionne toujours sans annuler l'historique. L'exécution enregistre une note lorsque l'assemblage est défini.
- **La persistance des objets n'a pas encore de transport.** Les cibles de stockage autres que `url` et `local` retombent dans la mémoire et produisent un avertissement de journal.

## Points de connexion

Une partie peut déclarer des points de connexion, qui sont des liaisons par défaut aux clés de vocabulaire. Ils utilisent le même format que `bind` :

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- L'insertion de la pièce dans un assemblage relie automatiquement ces reliures.
- Un rôle peut surpasser un point de connexion.
- Un point de connexion nomme une clé fixe que la compilation peut valider. Les clés sélectionnées à l'exécution ne peuvent pas servir de points de connexion.
- Studio montre la reliure automatique en gris avec une étiquette . L'utilisateur peut l'ouvrir et l'éditer.

## Voir aussi

- [Règles](/fr/guide/smart-components/rules/) couvre les déclencheurs, les étapes et l'ordre d'exécution.
- [Données du serveur](/fr/guide/smart-components/data/) décrit le rôle et les états de données de `source`.
- [Emplacements](/fr/guide/smart-components/slots/) explique comment la page fournit une pièce.
