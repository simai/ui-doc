---
title: "Préférences d’affichage"
description: "Enregistrez l’ordre et la largeur des colonnes, le tri et la densité des listes dans le navigateur et sur l’hôte avec SF.Preferences."
---

# Préférences d’affichage

Lorsqu’un utilisateur déplace ou redimensionne des colonnes, trie les fiches ou choisit une densité de liste, il s’attend à retrouver cette vue à sa prochaine visite. `SF.Preferences` fournit aux composants un mécanisme commun de mémorisation. Avant son premier rendu, un composant peut lire de manière synchrone la valeur associée à une clé. Le navigateur la conserve localement. Si l’hôte, par exemple Larena, gère les préférences de l’utilisateur, il reçoit également une copie.

## Utilisation

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // valeur ou nul
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // Réinitialisation de la vue
```

| Membre | Comportement |
|:---|:---|
| `read(key)` | Retourne immédiatement la valeur fournie par l'hôte si elle est disponible, sinon la copie du navigateur. Retourne `null` si aucune n'existe. |
| `readMerged(...keys)` | Fusionne les valeurs champ par champ, de général à spécifique, comme dans `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | Enregistre une valeur JSON simple dans le navigateur. Si un hôte est connecté, envoie la valeur 400 ms après la dernière écriture. Saute les valeurs dupliquées. Retourne `false` pour une clé non valide. |
| `remove(key)` | Supprime la valeur du navigateur et de l'hôte et notifie les abonnés avec `null`. |
| `subscribe(key, listener)` | Appelle `listener(value, key)` lorsqu'une valeur vient de l'hôte, change dans un autre onglet ou est supprimée. Retourne une fonction de désabonnement. |
| `preload(values)` | Fournit les préférences de l'hôte pour l'utilisateur actuel comme `{key: value}`. Les valeurs qui diffèrent de la copie du navigateur le remplacent et sont envoyées aux abonnés. |
| `useHost(adapter)` | Connecte un adaptateur hôte avec `{save(key, value), remove(key), load?(keys)}`. |
| `load(keys)` | Demandes de touches que l'hôte n'a pas encore fourni. |
| `hosted` | Indique si un hôte est connecté. |
| `flush()` | Envoie des écrits en attente immédiatement à l'hôte. Cela se produit aussi automatiquement lorsque l'utilisateur quitte la page. |

Utilisez une clé dans le formulaire `<component>/<instance>`, comme `sf-table/orders`. La clé peut être jusqu'à 200 caractères de long. Ses parties peuvent contenir des lettres, des chiffres et les caractères `_ . * : -`.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

L'exemple host stocke les préférences en mémoire, les fournit via `preload`, et enregistre ce qu'il reçoit. Choisissez une densité pour écrire la préférence. L'hôte la reçoit après 400 ms. Utilisez Réinitialiser pour la supprimer.

:::example {id="guide/functions/preferences" label="Préférences d’affichage" preview=sandbox log_console=true}
:::

Vous pouvez inclure les valeurs hôtes dans le balisage de page avant la première lecture :

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## Cas particuliers

- Avec une clé manquante ou invalide, `read` retourne `null` et `write` retourne `false`. Rien n'est stocké.
- Une écriture locale n'appelle pas ses propres abonnés.
- Si le stockage du navigateur n'est pas disponible, par exemple dans un cadre sandboxé ou lorsqu'il est bloqué par les paramètres du navigateur, `read` ne peut retourner que les valeurs fournies par l'hôte. L'écriture d'une clé que l'hôte n'a jamais fournie ne la rend pas disponible à `read`.

## Voir aussi

- [Voir les préférences pour les composants intelligents](/fr/guide/smart-components/view-preferences/) énumère les paramètres dont se souvient chaque composant.
- [Règles d'interaction](/fr/guide/standards/interaction-rules/) explique où les préférences sont stockées et comment les réinitialiser.
