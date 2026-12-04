---
title: "Liste des courriels"
description: "Recherchez et triez les courriels de l’éditeur. Chaque ligne permet d’ouvrir, dupliquer, renommer ou supprimer un courriel."
---

# Liste des courriels

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

La liste présente les courriels de l’utilisateur dans l’éditeur. Elle offre une recherche par nom, un sélecteur de tri et une commande d’ouverture. Le menu « ⋯ » permet de dupliquer, renommer ou supprimer le courriel. `<sf-mail-letters>` signale l’action choisie. L’application fournit les courriels, les conserve et applique les modifications.

**Composant du kit `mail`.** Il est distribué avec [SIMAI Mail](/fr/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Courriel](/fr/sets/mail/#version-du-kit).

## Exemple

:::example {id="smart-components/mail-letters/overview" label="Quatre courriels, le premier ouvert dans l’éditeur"}
:::

## Balisage

Le balisage n’a besoin que de la balise. Passez les courriels par la propriété `letters` dans votre script.

- Chaque courriel suit le format `{id, title, at, blocks}`. `at` contient un instant de modification. La ligne en déduit un texte dans la langue de la page, par exemple « il y a 5 minutes ». `blocks` contient un nombre. La ligne accorde le libellé : « 1 bloc », « 4 blocs » ou « 7 blocs ».
- Définir `current` à l’ID de le courriel ouvert dans l’éditeur.

## Variantes

### Ordre de tri

`order` accepte `changed` pour afficher les modifications récentes en premier ou `title` pour trier les noms selon la langue de la page. Le sélecteur de tri intégré met cet attribut à jour.

:::example {id="smart-components/mail-letters/by-title" label="Courriels triés par nom"}
:::

## États

### Aucun résultat

L’attribut `query` recherche les titres. Le champ de recherche du composant le met à jour en tant que type d’utilisateur. Si aucun titre ne correspond, la liste affiche un message sans résultat.

:::example {id="smart-components/mail-letters/nothing-found" label="Recherche sans résultat"}
:::

### Vide

Lorsqu’il n’y a aucun courriel, le composant affiche un message de liste vide et maintient le bouton Nouveau courriel disponible. Les utilisateurs peuvent distinguer une liste vide d’une recherche infructueuse.

:::example {id="smart-components/mail-letters/empty" label="Aucun courriel"}
:::

## Comportement

### Données et événements

Le composant émet un événement pour chaque action de l’utilisateur. L’application effectue le changement et passe la nouvelle liste par `letters`.

- `sf-mail-letters-open` — `{id}` lorsque l’utilisateur sélectionne Open.
- `sf-mail-letters-copy` — `{id}` lorsque l’utilisateur sélectionne Copier à partir de .
- `sf-mail-letters-rename` — `{id}` lorsque l’utilisateur sélectionne Renommer de .. L’application invite pour le nouveau titre.
- `sf-mail-letters-delete` — `{ids: [id], id}` lorsque l’utilisateur sélectionne Supprimer de .. L’application confirme et effectue la suppression.
- `sf-mail-letters-create` — l’utilisateur sélectionne Nouveau courriel.

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### Ouvrir le courriel

La ligne correspondant à `current` est marquée comme ouverte et le dit dans le texte ainsi que la couleur. Il omet l’action ouverte.

### Rechercher et trier l’ordre

Utilisez le champ de recherche existant et le contrôle du tri. L’application peut définir `query` et `order` comme attributs ou appeler `search {query}` et `sort {order}`. Un ordre de tri non pris en charge renvoie `refused unknown`.

## Accessibilité

- `Tab` passe d’abord dans la barre d’outils : recherche, tri de l’ordre et nouveau courriel. Il passe ensuite par le bouton Ouvrir de chaque ligne et le menu « ⋯ ».
- Le menu ligne utilise `sf-menu-context` avec ses propres commandes clavier.
- Le nom accessible du bouton « ⋯ » identifie le message (« Actions du courriel : … »), ce qui permet de distinguer les lignes.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `query` | chaîne de caractères | vide | — | Recherche par titre. Le champ de recherche du composant met à jour ceci comme types d’utilisateur. |
| `order` | chaîne de caractères | `changed` | `changed`, `title` | Utilisez `changed` pour la première modification ou `title` pour les titres triés dans la langue de la page. Le contrôle du tri met à jour l’attribut. |
| `current` | chaîne de caractères | vide | — | L’e-mail s’ouvre dans l’éditeur. Sa ligne est marquée comme ouverte, affiche un statut texte, et omet l’action ouverte. |
| `letters` | liste d’objets | `[]` | — | Un tableau d’e-mails avec une ligne par `{id, title, at, blocks}`. La ligne formate le timestamp de modification `at` et le nombre de blocs dans la langue de la page, par exemple « il y a 5 minutes » et « 4 blocs ». |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | `default` | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `icon-start` donne `iconStart`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `search(args: object)` | objet | Définir `query` comme le champ de recherche le ferait. |
| `sort(args: object)` | objet | Triez les lignes comme le contrôle de tri le ferait. Retourne `refused unknown` pour tout ordre autre que `changed` ou `title`. |
| `choose(args: object)` | objet | Emit `open`, `copy`, `rename`, `delete` ou `create` comme la ligne ou la barre d’outils le ferait. Ouverture du courriel actuel renvoie `refused current`. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | Demande d’ouverture de le courriel identifié par `{id}`. L’email actuel n’a aucune action ouverte. |
| `sf-mail-letters-copy` | `{ id: any }` | Demander une copie du courriel identifié par `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | Demande de renommer le courriel identifié par `{id}`. L’application demande le nouveau titre. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | Demande de suppression de ce courriel: `{ids: [id], id}`. L’application confirme et effectue la suppression. |
| `sf-mail-letters-create` | objet vide | Un nouveau courriel a été demandé. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-mail-letters>`, contrat `smart.mail-letters`, version `1.1.3` |
| Distribution | paquet `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Accessibilité | Annoncé comme une liste. Le composant fournit son propre nom. Contrôles clavier: `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| Convention de nommage des classes | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
