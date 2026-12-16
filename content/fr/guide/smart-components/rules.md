---
title: "Règles"
description: "Définissez le comportement d’un assemblage avec des règles ordonnées. Découvrez les déclencheurs, étapes, lectures et conditions, la gestion des réponses et exécutions simultanées ainsi que la prévention des boucles."
---

# Règles

Un assemblage décrit son comportement par une **liste ordonnée de règles**. Chaque règle écoute un événement, évalue une condition facultative, puis exécute ses étapes dans l’ordre. Studio présente cette structure comme « Quand → Seulement si → Faire ». Les liaisons synchronisent les états. Les règles réagissent aux événements.

## L'anatomie d'une règle

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| Zone | Label studio | Signification |
|:---|:---|:---|
| `id` | — | Identificateur de règle requis, unique dans le manifeste. Le journal, la détection de boucle et l'opération d'enregistrement Studio . |
| `on` | Quand | L'événement qui déclenche la règle. |
| `if` | Seulement si | Une condition qui doit tenir pour que la règle s'applique. |
| `steps` | Faites | Étapes à exécuter en ordre. |
| `otherwise` | Autrement | Les étapes à exécuter si l'hôte répond avec `conflict`, `refused`, ou `unavailable`. |
| `concurrency`, `timeout`, `retry` | — | Comment gérer les sorties qui se chevauchent, combien de temps attendre et quand essayer de nouveau. |

## Déclencheurs

| `on` expression | Quand il s'enflamme |
|:---|:---|
| `<role>.<event>` | Une pièce émet un événement, comme `list.open` ou `trash.press`. |
| `outside.<action>` | Un appel demande une action de rassemblement. |
| `outside.<setting>` | Un réglage d'assemblage change. |
| `data.<key>` | Une clé change. Pour une clé appartenant à `parent`, écoutez `outside.<setting>` à la place. |

`outside.<setting>` et `data.<key>` sont tous deux porteuses de `{value, previous}`. Utilisez `{"from": "value"}` pour lire la nouvelle valeur.

**Multiples déclencheurs.** Utilisez une liste telle que `"on": ["list.apply", "pagination.apply"]` pour exécuter la même règle pour l'un ou l'autre des événements. L'ordre de liste de règles détermine quand il est exécuté. Une lecture `from` ne peut accéder qu'aux champs que chaque déclencheur porte avec le même type. Une lecture `{"entry": …}` nécessite que chaque déclencheur vienne d'un rôle par enregistrement. Vérifiez 5 applique les deux exigences. Listez chaque déclencheur une fois. Par exemple, si deux événements nécessitent la même confirmation, une règle vous permet de maintenir ce comportement en un seul endroit.

## Étapes

| Étape | Comportement |
|:---|:---|
| `{"do": "<role>.<action>", "with": {…}}` | Demande une action d'une partie. |
| `{"set": "<key>", "to": read}` | Il écrit une clé de propriété. |
| `{"add": "<key>", "by": read}` | Incrément une clé numérique. |
| `{"reset": "<key>"}` | Restaure une valeur initiale de la clé. |
| `{"emit": "<event>", "with": {…}}` | Émet un événement de réunion à l'extérieur. |
| `{"check": condition}` | Continue si la condition est maintenue. Sinon, met fin à la règle. |
| `{"refuse": {"reason": …}}` | Rejette la requête annulable qui a déclenché la règle. Une règle avec cette étape s'exécute immédiatement sans attendre. |
| `{"ask": "<role>.open", "with": {…}, "answer": "<key>"}` | Ouvre une boîte de dialogue, attend la réponse de l’utilisateur et écrit `{accepted, reason, value}` dans la clé. |
| `{"append": "<list-key>", "item": read}` | Ajoute un enregistrement avec un `id` à une liste de règles. |
| `{"remove": "<list-key>", "id": read}` | Supprime le dossier avec cette pièce d'identité d'une liste de règles. |

**Targeting a record.** Si `do` ou `ask` cible un rôle répété pour chaque enregistrement, l'étape s'adresse au enregistrement dont la partie a émis l'événement. Seul un événement de ce rôle identifie le record. Une règle qui nécessite un enregistrement doit écouter ce rôle. Avec tout autre déclencheur, la règle s'arrête et le journal signale une erreur manifeste.

**Faux pas.** Demander une action que la partie n'a pas déclarée retourne `refused` avec la raison `no-action` et enregistre une erreur. Trois autres cas renvoient `unavailable` : `part-refused` signifie que l'assemblage a rejeté la partie rôle, `not-present` signifie que le rôle est absent, et `port-not-connected` signifie que la partie n'a pas de port connecté.

**Démarrage d'une partie.** Si une étape cible une partie qui n'a pas commencé, elle la démarre avant de demander l'action. Une valeur de la partie sans défaut déclaré fournit initialement `null` à sa clé.

**Étapes autorisées.** Le contrôle 5 refuse les étapes absentes du tableau. Ajouter une étape exige une nouvelle version de la norme et un cas de test démontrant pourquoi une partie, une clé dérivée ou une lecture ne peut pas exprimer le comportement. Implémentez toute autre logique (boucles, calculs, appels de service) dans `behaviour.js` de la partie et exposez-la aux règles par une action.

## Quand autrement est exécuté

La branche `otherwise` fonctionne uniquement lorsqu'une étape d'attente reçoit `conflict`, `refused`, ou `unavailable`. Un faux `if` saute la règle, et un `check` échoué la termine sans exécuter d'autres étapes. Un `ask` étape retourne `applied` indépendamment du choix de l'utilisateur. Lisez `answer.accepted` pour déterminer ce qu'ils ont choisi.

## Ce qui est autrement écrit

Dans `otherwise`, `from` lit toujours l'événement déclencheur. Pour lire le résultat hôte qui a terminé la règle, utilisez `{"outcome": …}`.

| Lire | Résultat |
|:---|:---|
| `{"outcome": "answer"}` | Réponse à l'étape d'attente: `conflict`, `refused`, ou `unavailable`. |
| `{"outcome": "reason"}` | Le code raisonnaire de l'hôte, `timeout` après un délai de fermeture, ou `busy` après une sortie. Retourne `""` si l'hôte ne fournit aucun code. |
| `{"outcome": "message"}` | Le message hôte, ou `""` si aucun n'a été fourni. |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- En dehors de `otherwise`, aucun résultat n'est disponible. Le contrôle 5 rejette un résultat lu là.
- Une réponse `cancelled` saute `otherwise`, donc la branche ne lit jamais ce résultat. Pour répondre à l'annulation, écoutez l'événement `cancelled` de la partie.
- Avant que la lecture des résultats ne soit disponible, les outils d'IA dans l'environnement de test ont essayé de lire les hôtes `reason` et `message` par `from` sur `trash.press`, un événement sans charge utile.

## Lisez et leurs sources

| Lire | Source |
|:---|:---|
| `{"from": "<field>"}` | Un champ dans la charge utile de l'événement. |
| `{"key": "<key>"}` | Une clé d'assemblage. Un chemin pointillé comme `answer.accepted` lit un champ d'une clé évaluée par un objet. |
| `{"value": …}` | Une constante qui conserve son type. |
| `{"entry": "<field>"}` | Un champ du dossier dont la partie a émis l'événement, pour un rôle par dossier. |
| `{"new": "id"}` | Nouvel identifiant d’enregistrement unique dans la page, généré sans compteur. Il reste stable après la première écriture. |
| `{"object": {"<field>": read, …}}` | Un objet construit à partir de lecture, pour une demande de charge utile, un événement émis, ou une clé dérivée. |
| `{"sum": [read, …]}`, `{"difference": [read, read]}`, `{"product": [read, …]}` | Somme, différence ou produit. Un opérande absent ou égal à `null` donne `null`. |
| `{"count": read}` | Nombre de dossiers dans une liste. |
| `{"choose": condition, "then": read, "else": read}` | L'un des deux lits sélectionnés par la condition. |
| `{"outcome": "<field>"}` | L'étape d'attente `answer`, `reason`, ou `message` quand il a mis fin à la règle. Disponible uniquement en `otherwise`. |

Une condition peut apparaître où une lecture booléenne est autorisée.

## Conditions

Écrivez une condition comme `{"left": read, "op": operator, "right": read}`.

| Exploitant | Signification | Nécessite `right` |
|:---|:---|:---|
| `eq`, `ne` | Égaux, pas égaux | Oui |
| `gt`, `lt` | Plus de, moins de | Oui |
| `has` | Contient | Oui |
| `filled`, `empty` | Rempli, vide | Non |
| `yes`, `no` | C'est vrai, faux | Non |

`{"all": [condition, …]}` réussit si chaque condition tient. `{"any": [condition, …]}` réussit si au moins une tient. Utilisez `if` pour mettre la règle entière ou `check` pour s'arrêter à part.

Comme les étapes, les lectures et les conditions se choisissent dans des listes fermées. Elles n’acceptent ni expression arbitraire, ni concaténation de chaînes, ni fonction. Les textes présentés à l’utilisateur proviennent des fichiers de langue.

## Codes de passage des règles

Lorsqu'une partie doit décrire une action de confirmation, un compte ou un échec, la règle envoie un code et un numéro. Par exemple, `{"code": {"from": "reason"}, "count": {"key": "total"}}`. La partie examine le code dans son fichier de langue d’assemblage et utilise le compte pour choisir un formulaire pluriel. Voir [Messages sélectionnés par des codes de règles](/fr/guide/smart-components/language/#messages-sélectionnés-par-des-codes-de-règles). Utiliser un identifiant de cas de kebab comme `delete-failed` ou `count-changed`. La validation marque le texte orienté vers l'utilisateur en mode dur dans les règles. La chaîne localisée d’assemblage prend priorité. La partie affiche l'hôte `message` uniquement si le code n'a pas de chaîne correspondante.

## Comment fonctionnent les règles

1. **Turn.** Un tour consiste en un événement et toutes les règles l'écoutent, dans l'ordre de liste. Chaque règle exécute ses étapes dans l'ordre.
2. **Pending écrit.** Key écrit s'accumule pendant un tour et applique ensemble à la fin. Les liens propagent ensuite de nouvelles valeurs sur les parties et les exposent par `values`. Une étape lit son propre tour . écrit en attente avant les valeurs précédemment appliquées.
   - Avant une étape attend, il applique tous les écrits précédents de son tour et les reliures les propagent immédiatement. Plus tard écrit applique à la fin du tour. Ceci permet à un chat afficher son bouton Stop en attendant une réponse.
   - `add` incrémente la clé lorsque l'écriture est appliquée. Deux séries `parallel` conservent les deux incréments, et un `add` dans un tour s'intègre sur ce tour écrit précédemment.
3. **Attention.** Une étape qui contacte l'hôte, telle qu'une requête source ou un enregistrement, attend sa réponse.
   - La règle ne se poursuit qu'après `applied`.
   - Une réponse `conflict`, `refused` ou `unavailable` termine les étapes régulières, exécute `otherwise`, et est enregistré avec l'hôte `message`.
   - Une réponse `cancelled` termine les étapes sans exécuter `otherwise`. L'utilisateur peut avoir arrêté la mise en route, une mise en route plus récente peut l'avoir remplacée, ou l'objet d'instance peut avoir terminé. Le journal enregistre une annulation.
   - Une action qui démarre un flux répond dès que le flux démarre.
   - Un événement source signalant une opération terminée, comme `saved` ou `deleted`, commence un nouveau tour.
4. ** Mises à jour péssimistes par défaut.** Les données changent après `applied`.
   - Si une règle se termine sans appliquer une écriture, elle renvoie le résultat qui l'a terminée.
5. ** Prévention des boucles.** Une règle ne fonctionne jamais deux fois pour la même cause. Chaque tour porte la chaîne de règles qui l'a conduit. La chaîne s'arrête à la profondeur 32 et enregistre une erreur. Chaque `emit` qui transmet un événement partiel d'un assemblage ajoute un lien, de sorte qu'un événement peut traverser au plus 32 limites. Si elle atteint la limite, le journal identifie l'instance la plus profonde. L'écriture de la même valeur n'a pas d'effet. La construction rejette les cycles de liaison à travers les niveaux.
6. **Les réponses asynchrones conservent leur cause.** Une réponse source commence son tour avec la chaîne de virage demandée, préservant la protection de la boucle à travers une attente. Les données non sollicitées d'un port démarrent un tour avec une chaîne vide.

:::diagram {engine=mermaid title="Une réponse de l'hôte détermine si la règle continue, fonctionne autrement ou se termine lors de l'annulation"}
sequenceDiagram
    participant trash as Bouton Supprimer
    participant asm as Assemblage
    participant src as Source
    participant host as Hôte
    trash->>asm: événement trash.press
    asm->>src: do source.delete
    src->>host: requête
    host-->>src: réponse
    alt applied
        src-->>asm: applied
        asm->>asm: exécuter les étapes suivantes
    else conflict, refused ou unavailable
        src-->>asm: échec avec motif
        asm->>asm: exécuter otherwise et consigner le résultat
    else cancelled
        src-->>asm: cancelled
        asm->>asm: terminer sans exécuter otherwise
    end
:::

## Cours simultanés

Alors qu'un tour attend, de nouveaux événements commencent de nouveaux tours. Par exemple, un second message peut être envoyé pendant que le premier est encore envoie. Une règle ou une action partielle peut spécifier comment les exécutions se chevauchent. Les deux utilisent les mêmes paramètres.

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | Que se passe-t-il si une précédente course est en attente |
|:---|:---|
| `parallel` (par défaut) | La nouvelle manche commence immédiatement à côté de la précédente. |
| `queue` | La nouvelle course attend la fin de la précédente. Les courses conservent leur ordre. |
| `drop` | La nouvelle exécution est rejetée. Une demande annulable reçoit un refus avec raison `busy`. |
| `latest` | La nouvelle course remplace la précédente. L'étape d'attente précédente retourne `cancelled` et sa requête est annulée. |

- **Les mutations ne peuvent pas utiliser `latest`.** L'hôte peut déjà avoir appliqué une mutation lorsque sa requête est avortée. Une action de mutation, ou une règle qui attend une mutation comme `save`, `delete`, ou `submit`, doit utiliser `parallel`, `queue`, ou `drop`. Vérifier 5 rejette `latest` pour ces verbes de vocabulaire.
- **Identifier chaque mutation** avec le record de `revision` et un `client-key`. La source génère la clé. Reessayer avec la même clé identifie la même mutation.
- ** `timeout` ** est en millisecondes. Une étape qui la dépasse renvoie `unavailable` avec raison `timeout`, et sa requête est avortée.
- ** `retry` ** prend `{"times": n, "delay": ms}`. Lire réessayer sur `unavailable`. Mutations réessayer seulement avec un `client-key` et la révision originale. Ni `refused` ni `conflict` ne déclenche une réessai.
- Chaque requête, flux et attente appartient à l'objet d'instance. Remplacer une exécution par `latest`, dépassant `timeout`, et supprimer l'instance utilisent tous le même mécanisme d'annulation.
- Le journal d'immatriculation enregistre chaque virage qui a commencé alors qu'un autre virage sur le même autobus était en attente, ainsi que la décision de la politique de concurrence.

La source utilise `latest` pour lire et applique seulement la dernière réponse.

## Évènements qui attendent

Un événement avec `"waits": true` utilise le même contrat d'attente du côté de la partie. La partie émet l'événement, marque les champs `write: pending` nommés record, et attend le résultat par son action `settle {id, answer, record}`. Pour toute réponse autre que `applied`, la partie affiche la version hôte de l'enregistrement et le marque `write: failed`. L'édition de cellules de table utilise ce mécanisme. Voir [Entrées, lignes et nœuds](/fr/guide/smart-components/entries/). L'attente de la réponse de l'utilisateur à `ask` fonctionne de la même manière et préserve la chaîne de causes.

## Chiffres optimistes et changements atomiques

- Une touche avec `"optimistic": true` affiche immédiatement le changement et conserve un instantané. Si l'hôte refuse le changement, l'exécution restaure le instantané et marque le record `write: failed`.
- Pour effectuer plusieurs changements atomiques, envoyez-les dans **one** host save. L'interface ne combine pas les requêtes séparées dans une transaction.

## Exemples de travaux

**Ouvrir un dossier et en informer le parent**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

Lorsque la liste émet `open {id}`, la règle écrit l'ID à `chosen` et émet l'événement `open` propre à l'assemblage avec le même ID. La valeur `selected` de l'assemblage, lié à `chosen`, met à jour à la fin du tour.

**Supprimer après confirmation**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

Si rien n'est sélectionné, la règle est sautée. Sinon, elle ouvre la boîte de dialogue de confirmation. Si l'utilisateur décline, `check` termine la règle sans exécuter `otherwise`. Si l'hôte retourne `conflict`, `refused`, ou `unavailable`, la règle saute `reset` et exécute `otherwise`. La notification affiche la chaîne localisée pour le code raison host. Une seconde pression pendant la suppression est supprimée.

**Conserver un panneau avec des changements non enregistrés ouverts.**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

Le panneau envoie une requête `close` annulable. La règle avec `refuse` fonctionne immédiatement, et l'action du panneau retourne `refused`.

**Ajouter et supprimer les contacts sous une forme**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

La première règle ajoute un contact vide avec un nouvel ID. Le rôle `contact` utilise `each` pour ajouter sa rangée immédiatement. La deuxième règle écoute `detach` de n'importe quelle rangée et supprime l'enregistrement dont la rangée l'a envoyée.

**A rafraîchir sur une demande externe et compter rafraîchir.**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

**Retourner à la première page lorsque la requête change.**

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

Une nouvelle requête ne change pas la page seule. La règle ordonne à la pagination de retourner à la page un.

## Règles dans Studio

Studio affiche chaque règle en deux points joints par un fil. Le point de sortie appartient à la partie qui émet l'événement déclencheur. Le point d'entrée appartient à la partie ciblée par la première étape. Modifier une règle laisse intacte d'autres règles. Les points et les fils visualisent la règle. Studio enregistre la liste commandée et les règles d'écoute pour le même événement exécuté dans cet ordre.

## Voir aussi

- [Assemblages](/fr/guide/smart-components/assemblies/) explique les clés, les clés dérivées, les rôles et les liens avec lesquels les règles fonctionnent.
- [Données du serveur](/fr/guide/smart-components/data/) décrit les réponses des hôtes et le cycle de vie du flux.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) couvre l'étape `ask` et la réponse de l'utilisateur.
- [Vérifications](/fr/guide/smart-components/quality/) explique comment lire les virages dans le journal de débogage.
