---
title: "Fil d’Ariane"
description: "Affiche le chemin de la racine du site à la page courante et replie les niveaux intermédiaires si la place manque."
---

# Fil d’Ariane

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

Le fil d’Ariane situe une page dans la hiérarchie du site. Il présente les liens vers les rubriques parentes, puis le nom de la page courante. Un chemin trop long se replie automatiquement. Définissez-le par une chaîne ou des données structurées. À partir du troisième niveau, il permet de revenir directement à une rubrique parente.

Équivalent CSS pour un balisage statique sans JavaScript : [Fil d’Ariane](/fr/components/navigation/breadcrumbs/).

## Exemple

:::example {id="smart-components/breadcrumbs/overview" label="Chemin vers le produit" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## Balisage

Définissez les éléments avec `items`.

```html
<sf-breadcrumbs aria-label="Chemin vers le produit" items="Catalogue::href=/catalog|Lampes"></sf-breadcrumbs>
```

Dans la notation courte, `|` sépare les éléments. Après `::`, séparez les champs d’un élément par une virgule, par exemple `Catalogue::href=/catalog|Lampes`. Les champs acceptés sont `href`, `icon`, `target`, `rel`, `aria-label` et le drapeau `disabled`. Vous pouvez aussi fournir un tableau JSON avec les mêmes champs et un libellé dans `label`, ou utiliser des éléments enfants `<sf-breadcrumbs-item>` avec les attributs correspondants.

Le dernier élément désigne la page courante. Il s’affiche sous forme de texte et porte `aria-current="page"`. Parmi les éléments précédents, un élément avec `href` devient un lien. Sans adresse, il devient un bouton dont l’application traite l’événement d’activation.

## Variantes

### Icône

`separator-icon`, `home-label`, `home-icon` • [référence](#attributs)

Le champ `icon` ajoute une icône à un élément. `separator-icon` choisit le séparateur, qui vaut `chevron_right` par défaut. `home-label` et `home-icon` définissent le libellé et l’icône du premier élément lorsqu’il n’a pas de libellé propre.

:::example {id="smart-components/breadcrumbs/icons" label="Icône"}
:::

### Chemin long

`max-items` • valeur par défaut : `0` • [référence](#attributs)

Si le chemin ne tient pas sur une ligne, un bouton « … » remplace les niveaux intermédiaires. Le premier élément et les derniers restent visibles. Lors de l’activation, `item.hiddenItems` contient les éléments masqués. Une valeur de `max-items` supérieure ou égale à 3 fixe également un nombre maximal d’éléments visibles. Avec `0` (valeur par défaut), seule la place disponible limite l’affichage.

:::example {id="smart-components/breadcrumbs/long-path" label="Chemin long"}
:::

### Page courante

`current` • valeur par défaut : `last` • [référence](#attributs)

Avec `current="last"`, le dernier élément désigne la page courante et s’affiche sans lien. Avec `current="none"`, le fil ne contient que les rubriques parentes : le titre de la page donne son nom et chaque élément doté d’une adresse reste un lien. L’en-tête `sf-header-page` utilise ce second mode par défaut.

:::example {id="smart-components/breadcrumbs/current" label="Dernier élément et rubriques parentes au-dessus du titre"}
:::

### Rubriques du même niveau

`siblings` • [référence](#attributs)

`siblings` ajoute un bouton fléché après tout élément dont le champ `siblings` contient une liste d’objets `{label, href}`. Il ouvre le menu des rubriques du même niveau. On peut ainsi passer de « Poêles » à « Casseroles » sans remonter au catalogue. En l’absence de rubriques voisines, aucun bouton ne s’affiche.

:::example {id="smart-components/breadcrumbs/siblings" label="Menu des rubriques du même niveau"}
:::

## États

### Élément désactivé

Le drapeau `disabled` désactive l’élément.

:::example {id="smart-components/breadcrumbs/state-disabled" label="Élément désactivé"}
:::

## Comportement

### Activation d’un élément

Un clic émet l’événement annulable `sf-breadcrumbs-press`, qui se propage. Son objet `event.detail` contient `item`, les données de l’élément (`label`, `href`, `value`, `ellipsis`, etc.), `index`, sa position parmi les éléments visibles, et `items`, la liste complète des éléments visibles. Pour le bouton « … », `item` contient `ellipsis: true` et `hiddenItems`. La méthode `onItemClick(handler)` transmet au gestionnaire l’élément, `detail` puis l’événement lui-même : `(item, detail, event)`.

`event.preventDefault()` empêche l’ouverture du menu « … ». Les liens dotés de `href` conservent leur comportement de navigation.

Dans une application monopage, renseignez `value` sans `href`. Le composant affiche un bouton et laisse l’application effectuer la navigation.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

Dans cet exemple, chaque rubrique possède une valeur `value` sans `href`. Un petit routeur affiche la rubrique choisie sans recharger la page.

:::example {id="smart-components/breadcrumbs/router" label="Navigation sans rechargement" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## Accessibilité

- Le composant expose un repère de navigation `nav` nommé « Fil d’Ariane » en français. Si la page en contient plusieurs, donnez à chacun un nom distinct avec `aria-label`.
- Le nom accessible du bouton « … » suit la langue de la page : « Afficher les niveaux masqués » en français. Personnalisez-le avec `expand-label`.
- Les liens et le bouton « … » font partie du parcours avec `Tab`. La page courante porte `aria-current="page"` et ne reçoit pas le focus.
- Les séparateurs et les icônes décoratives sont masqués aux technologies d’assistance. Pour un élément qui contient uniquement une icône, fournissez un nom avec `aria-label`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `current` | chaîne de caractères | `last` | `last`, `none` | Avec `last`, l’élément marqué `current` désigne la page courante. Par défaut, c’est le dernier, sauf s’il porte `current: false`. Avec `none`, le chemin contient uniquement les parents et chaque élément doté d’une adresse reste un lien. Le slot `path` de sf-header-page utilise `none` par défaut. |
| `siblings` | oui/non | non | — | Affiche un menu des rubriques de même niveau définies dans `items[].siblings`. Désactivé par défaut. |
| `separator-icon` | chaîne de caractères | `chevron_right` | — | — |
| `home-icon` | chaîne de caractères | `home` | — | — |
| `home-label` | chaîne de caractères | vide | — | — |
| `item-class` | chaîne de caractères | vide | — | — |
| `link-class` | chaîne de caractères | vide | — | — |
| `current-class` | chaîne de caractères | vide | — | — |
| `separator-class` | chaîne de caractères | vide | — | — |
| `container-class` | chaîne de caractères | vide | — | — |
| `expand-label` | chaîne de caractères | — | — | Si la valeur est vide, reprend le libellé dans la langue de la page : « Afficher les niveaux masqués » en français. |
| `expand-on-ellipsis` | oui/non | oui | — | Ouvre le menu des éléments masqués à côté du bouton « … ». Avec `false`, l’application traite elle-même sf-breadcrumbs-press. |
| `max-items` | entier | `0` | à partir de 0 | À partir de 3, limite la longueur visible du chemin au premier élément, au bouton « … » et aux derniers éléments. Avec 0, le chemin se replie uniquement lorsqu’il ne tient pas sur une ligne. |
| `aria-label` | chaîne de caractères | vide | — | Si la valeur est vide, reprend le nom dans la langue de la page : « Fil d’Ariane » en français. |
| `items` | liste | `[]` | — | — |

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
| `getCapturedItems()` | liste d’objets | Convertit les enfants sf-breadcrumbs-item en objets avec les champs `label`, `href`, `icon`, `current`, `active`, `disabled`, `ellipsis`, `target`, `rel`, `itemClass`, `containerClass`, `ariaLabel`, `value` et `hiddenItems`. |
| `getDisplayItems(items?: array)` | liste d’objets | Renvoie les éléments visibles. Tant que le menu est fermé, les éléments masqués par manque de place ou par `max-items` sont regroupés dans l’élément « … ». Les éléments sont réindexés et un seul au maximum désigne la page courante. |
| `setState(nextState?: object)` | objet | Convertit chaque clé camelCase en attribut kebab-case. Un tableau est sérialisé en JSON, `true` crée un attribut vide et `false`, `null` ou `undefined` retire l’attribut. Renvoie l’élément. |
| `onItemClick(handler: function, options?: object\|boolean)` | objet | Abonne le gestionnaire à sf-breadcrumbs-press et lui transmet `(item, detail, event)`. Renvoie l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-breadcrumbs>`, contrat `smart.breadcrumbs`, version `1.2.11` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement, le serveur réserve une ligne avec `data-sf-skeleton="line"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Repère de navigation à nommer par un libellé ou `aria-label`. Au clavier : `Tab` pour parcourir les commandes, `Enter` sur les liens, `Enter` ou `Espace` sur « … ». |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/breadcrumbs` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-breadcrumbs` |

## Voir aussi

- [Étapes](/fr/smart/navigation/steps/) — présenter les étapes successives d’un processus.
- [Arborescence](/fr/smart/navigation/tree/) — afficher toute la hiérarchie des rubriques.
- [Fil d’Ariane en CSS](/fr/components/navigation/breadcrumbs/) — afficher le même chemin avec du HTML statique.
- Recettes : [« Structure de l’interface d’administration »](/fr/recipes/navigate/admin-frame/), [« Fiche d’enregistrement »](/fr/recipes/edit/record-card/), [« Liste d’enregistrements »](/fr/recipes/find/resource-list/)
