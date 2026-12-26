---
title: "Entrées, lignes et nœuds"
description: "Gérez les clés, l’état de chaque enregistrement, la sélection, les actions par ligne, la modification des cellules et le fenêtrage des tableaux, listes, arbres et fils d’activité."
---

# Entrées, lignes et nœuds

Les tableaux, listes, arbres et fils d’activité représentent les **enregistrements** par des lignes, des éléments, des nœuds ou des messages. Cette page décrit les champs d’un enregistrement, le suivi de sa sélection et de son état, sa mise à jour individuelle et le rendu efficace de plusieurs milliers d’enregistrements.

## Clés d'enregistrement

Chaque enregistrement a un `id` de type `id` et peut utiliser ces clés du vocabulaire partagé:

| Clé | Étiquette | Signification |
|:---|:---|:---|
| `revision` | Version | La version utilisée pour comparer et remplacer l'enregistrement. Chaque changement le porte. Toutes les sections d'un enregistrement partagent une révision. Pour un enregistrement croissant, incrémentez-le avec chaque morceau. |
| `client-key` | Clé d'enregistrement | Une clé stable générée par la source pour un changement. Une re-essai avec la même clé représente le même changement. |
| `growing` | En écrivant | L'autre côté est toujours l'écriture du disque, entre l'événement streamÕs `begun` et sa fin. La liste reste `ready` et le enregistrement se rend avec `aria-busy`. |
| `write` | Présentation | Le statut d'écriture de l'enregistrement: `pending`, `failed`, ou `done`. La liste reste `ready`. |
| `allowed` | Mesures autorisées | Actions disponibles pour cet enregistrement |
| `writable` | Champs modifiables | Champs que l'utilisateur actuel peut modifier dans cet enregistrement |
| `level` | Niveau | Niveau d'arbre à base zéro |
| `siblings`, `place` | Total, niveau, poste, niveau | Le nombre de frères et sœurs et la position du noeud dans l'arbre à ce niveau |
| `address` | Adresse | L'adresse du dossier, utilisée pour copier un lien ou ouvrir le dossier complet |
| `trail` | Voie | Enregistrer les ID le long du chemin depuis la racine |
| `cursor` | Suite | Courseur pour la page suivante du niveau ou de la liste actuel |

Les arbres utilisent aussi `parent`, `position`, `has-children`, `expanded`, `icon`, et `icon-expanded`. Les flux utilisent aussi `deleted` et `files`.

Utilisez le cas kebab pour les champs d'enregistrement. La source cartographie les champs hôtes tels que `__tree.*`, `href`, et `path` pour les noms de vocabulaire avant de transmettre les enregistrements. Les noms tels que `__x` restent internes. Utilisez `address` pour `href` et `url`.

## État par enregistrement

Un composant qui rend les enregistrements répétés peut déclarer `entry-state` pour les champs qu'il maintient localement, clavé par l'ID d'enregistrement:

```json
"entry-state": {"current": "boolean", "pending": "list", "loading": "boolean"}
```

- L'état par enregistrement n'a pas de bus ou de règles.
- Lorsque `items` change, l'état persiste pour les IDs encore présents. Il est supprimé pour les IDs qui ont quitté la liste.
- Un modèle peut lire cet état avec des expressions telles que `row.@current`.

## Sélection

Un composant déclare `"selection": "none" | "one" | "many"`.

| Mode | Valeurs |
|:---|:---|
| `one` | `selected` détient l'ID de l'enregistrement courant. |
| `many` | `selected` identifie l'enregistrement courant. `selection` liste les ID sélectionnés dans l'ordre d'enregistrement. |

- Les deux valeurs peuvent être définies à l'extérieur.
- Les composants suivent les ID sélectionnés séparément des enregistrements. Lorsqu'il reçoit le nouveau `items`, il conserve les IDs encore présents, supprime les autres, et signale la modification avec un seul événement `change`.
- Une valeur peut déclarer `"max"`. Le composant rejette une sélection au-delà de cette limite et signale le refus.
- La sélection d’une plage et la sélection au moyen d’un rectangle sont deux interactions distinctes. Elles utilisent la même interface de sélection.

## Actions sur les enregistrements

| Fonctionnement | Demande |
|:---|:---|
| Agir sur une ligne | `apply {action, scope: entry, ids: [id]}`. Le composant qui détient les dossiers fournit `revisions`. |
| Réorganisation des dossiers | `move {ids, parent, before, revisions}`. Utilisez un ID d'enregistrement pour `before`, ou `null` pour passer à la fin. |
| Loi sur la sélection | `apply {action, scope: selection, ids, revisions}` |
| Agir sur chaque enregistrement correspondant au filtre | `apply {action, scope: filter}`. Cela nécessite un compte confirmé. Une estimation est insuffisante. |

Offrez une action sur un enregistrement seulement lorsque son champ `allowed` inclut cette action.

## Modifier un enregistrement dans une cellule

La norme représente une édition dans une cellule sur un champ sur un enregistrement avec un événement qui déclare `"waits": true` :

1. Le record suit `write` par champ, par exemple `{"published": "pending"}`.
2. Le changement porte `revision` et `client-key`.
3. Le résultat arrive par l'action `settle {id, answer, record}`.
4. Pour toute réponse autre que `applied`, la cellule montre la valeur hôte et marque le champ `failed`.

> ** Support de la course.** La norme définit `settle` et les événements avec `"waits": true`. Aucun composant dans la distribution actuellement les déclare. Le composant `sf-view-table` implémente l'édition de la cellule aujourd'hui. En cliquant sur une case à cocher dans une cellule, `sf-view-table-cell-set` est envoyé avec `{id, key, value, revision}`, et la vue des données la transmet au port. Voir [Tableau](/fr/sets/view/table/).

## Grands jeux d’enregistrements

- Une liste peut déclarer `"entries": {"key": "id", "changes": "revision"}` ou utiliser `"changes": "content"`. La liaison envoie ensuite des patchs clavés par ID dans le formulaire `{upsert, remove, order}`.
  - Pour sauter des valeurs inchangées, le mode par défaut `changes: revision` compare les ID et les révisions. Avec `changes: content`, il compare les champs d'enregistrement.
  - Pour un enregistrement croissant comme une réponse en flux, l'hôte doit augmenter la révision de chaque mise à jour, ou la liste doit déclarer `content`. Sinon, une mise à jour avec une révision inchangée sera sautée.
- Un composant qui peut afficher **plus de 300 enregistrements** doit déclarer `"window": true`. D'autres composants peuvent opter.
  - Il rend des enregistrements visibles plus un tampon et rapporte `window {first, last}`.
  - Le balisage statique ne rend que la première page.
- Mettre à jour un enregistrement modifié **en place**, redonner seulement ce enregistrement. Garder son élément DOM conserve le focus et la sélection à l'intérieur. Remplacer un nœud de message pour chaque morceau d'une réponse en flux peut déplacer focus vers `body`.
- Utilisez un balisage de classe pour une cellule qui n'affiche qu'une valeur. Montez un élément intelligent dans la cellule seulement pendant que l'utilisateur l'édite.

Le rendu représente la plupart du coût. Un tour de bus avec 200 pièces connectées prend moins de 1 ms. Remplacer une liste de 10 000 enregistrements prend 38 ms, contre 32 ms lors de l'application de patchs par ID.

Le standard actuel [profil qualité](/fr/guide/smart-components/quality/#profil-qualité) spécifie ces limites :

| Scénario avec 4× CPU throttling | Limitée |
|:---|:---|
| Première rendus, 100 enregistrements | ≤ 1 s |
| Premier rendu de 1 000 enregistrements | ≤ 1,5 s |
| Mise à jour d’un seul enregistrement | ≤ 50 ms à tout chiffre record |
| Nœuds DOM par enregistrement | ≤ 30 |
| Exemple avec 10 000 enregistrements | ≤ 2× le temps pour l'exemple de 1 000 enregistrements |
| Tour de bus avec 200 pièces connectées | ≤ 5 ms |

## Voir aussi

- [Données du serveur](/fr/guide/smart-components/data/) couvre les révisions, les conflits et `client-key`.
- [Règles](/fr/guide/smart-components/rules/) couvre les événements qui attendent une réponse.
- [Balisage et modèles](/fr/guide/smart-components/markup/) décrit `each` avec un `key`.
