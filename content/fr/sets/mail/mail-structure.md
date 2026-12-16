---
title: "Structure du courriel"
description: "Affichez les paramètres du courriel, parcourez les blocs dans leur ordre de lecture et demandez l’ajout d’un bloc. L’application applique les changements."
---

# Structure du courriel

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

Le panneau de structure présente les réglages de l’e-mail, une ligne par bloc dans l’ordre du message et une commande pour ajouter des blocs. Il communique les actions demandées. L’application met à jour l’e-mail et renvoie les lignes. Placez le panneau dans la colonne de gauche de l’éditeur, à côté de la bibliothèque.

**Composant du kit `mail`.** Il est distribué avec [SIMAI Mail](/fr/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Courriel](/fr/sets/mail/#version-du-kit).

## Exemple

:::example {id="smart-components/mail-structure/overview" label="Titre sélectionné"}
:::

## Balisage

Le balisage n’a besoin que de la balise et de ses attributs. Un script fournit des données dans la langue de l’utilisateur via des propriétés.

## Variantes

### Paramètres d’e-mail sélectionnés

:::example {id="smart-components/mail-structure/settings" label="Paramètres d’e-mail sélectionnés"}
:::

## États

### Courriel sans blocs

:::example {id="smart-components/mail-structure/empty" label="Courriel sans blocs"}
:::

## Comportement

### Données

```js
structure.rows = [
  {id: 'b1', title: 'En-tête · Logo', icon: 'image', family: 'header'},
  {id: 'b2', title: 'Titre', summary: 'Lettre d’automne', icon: 'title'},
  {id: 'b5', title: 'Pied de page · Simple', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'Base'}, {value: 'text', label: 'Texte', icon: 'notes'}];
```

Un `selected` vide signifie que les paramètres de courriel sont sélectionnés. Si `inserterItems` est absent, il n’y a pas de points d’insertion entre les lignes.

### En-tête et pied de page

Une ligne portant `family` est fixe. Une épingle remplace sa poignée. Les tentatives de déplacement, duplication ou suppression renvoient `refused pinned` et la barre d’état l’annonce. Aucun bloc ne peut précéder l’en-tête ou suivre le pied de page. Lors d’une insertion ou d’un déplacement vers ces emplacements, `index` indique la position autorisée la plus proche. S’il ne reste aucun bloc de contenu, la carte « Ajouter le premier bloc » apparaît juste avant le pied de page et remplace la ligne d’ajout.

### Événements

| Événement | Quand | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | Sélectionnez une ligne ou des paramètres de courriel. Un `id` vide signifie les paramètres. `keyboard` indique une sélection de clavier. | `{id, keyboard}` |
| `sf-mail-structure-move` | Faites glisser une ligne, utilisez Alt+Arrow ou choisissez une action de déplacement dans le menu « ⋯ ». | `{id, index}` |
| `sf-mail-structure-insert` | Choisissez un point d’insertion entre les lignes. | `{type, index}` |
| `sf-mail-structure-add` | Sélectionnez Ajouter un bloc. L’hôte choisit la position. | `{}` |
| `sf-mail-structure-duplicate` | Choisissez « Dupliquer » dans le menu « ⋯ ». | `{id}` |
| `sf-mail-structure-delete` | Sélectionnez Supprimer de -- ou appuyez sur Supprimer. | `{ids: [id], id}` |
| `sf-mail-structure-replace` | Sélectionnez Modifier la variante dans le menu « ⋯ » de l’en-tête ou du pied de page. | `{family}` |

### Actions

| Action | Rôle | Résultat |
|:---|:---|:---|
| `select {id}` | Sélectionnez comme dans une ligne. | `applied`; `refused unknown` |
| `move {id, index}` ou `{id, by}` | Demande un coup de main. | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | Demande un nouveau bloc. | `applied`; `refused unknown` |
| `add` | Comme Ajouter un bloc. | `applied` |
| `duplicate {id}` | Demandez une copie. | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | Demande de suppression. | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | Demander une autre variante pour une position sur pied. | `applied`; `refused unknown`, `not-pinned` |

## Accessibilité

La ligne des paramètres précède la liste. Dans la liste, seule la ligne sélectionnée reçoit le focus avec Tab. Les flèches, Début et Fin parcourent les lignes. Entrée et Espace sélectionnent une ligne. Alt avec les flèches la déplace, Suppr la supprime et Maj+F10 ouvre le menu « ⋯ ». Son nom accessible, « Actions du bloc : `<titre>` », distingue les lignes. La ligne sélectionnée utilise `aria-current` en complément de la couleur.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `selected` | chaîne de caractères | vide | — | Bloc sélectionné. Une valeur vide sélectionne les paramètres du courriel. |
| `rows` | liste d’objets | `[]` | — | Une ligne par bloc dans l’ordre du courriel : `{id, title, summary, icon, family}`. Le champ `family` désigne un emplacement présent dans chaque courriel, comme l’en-tête ou le pied de page. Ces blocs restent fixes et délimitent la zone où déplacer les autres blocs. |
| `inserter-items` | liste d’objets | `[]` | — | Types de blocs proposés aux points d’insertion entre les lignes, au format `sf-sortable` : `{value, label, icon, caption, keywords}` et `{type: 'heading', label}`. Un tableau vide masque les points d’insertion. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `icon-start` donne `iconStart`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `select(id: any)` | objet | Sélectionnez le bloc comme dans sa ligne, ou sélectionnez les paramètres du courriel sans id. Retourne inconnu pour un bloc absent des données. |
| `move(id: any, index: number, by: number)` | objet | Demander un déplacement vers l’index ou par un certain nombre de positions entre les lignes épinglées. Retourne refusé épinglé pour une position épinglée, ou inchangé si le bloc resterait en place. |
| `insert(type: any, index: number)` | objet | Demander un nouveau bloc à partir d’un point d’insertion. Retourne refusé inconnu si le type n’est pas offert. |
| `add()` | objet | Demander un bloc à partir du bloc Ajouter. |
| `duplicate(id: any)` | objet | Demander une copie. Retours refusés sur une position sur pied. |
| `delete(id: any)` | objet | Emit supprimer pour demander la suppression. Retours refusés épinglés pour une position épinglée. |
| `replace(id: any)` | objet | Demander une autre variante pour une position de pilonnage. Retourne refusé non- pionné pour un bloc ordinaire. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | Bloc sélectionné : {id, clavier}. Un id vide sélectionne les paramètres du courriel. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | Déplacez ce bloc vers cette position : {id, index}. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | Insérer un nouveau bloc de ce type à cette position : {type, index}. |
| `sf-mail-structure-add` | objet vide | Un bloc a été demandé. L’application choisit sa position. |
| `sf-mail-structure-duplicate` | `{ id: any }` | Demander une copie de ce bloc : {id}. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | Demander la suppression de ce bloc : {ids: [id], id}. |
| `sf-mail-structure-replace` | `{ family: any }` | Demander une autre variante pour ce poste : {famille}. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-mail-structure>`, contrat `smart.mail-structure`, version `1.1.2` |
| Distribution | paquet `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Accessibilité | Le composant fournit son nom propre. Contrôles clavier: `Tab`, `Enter`, `Espace`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete`, `Shift+F10`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| Convention de nommage des classes | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
