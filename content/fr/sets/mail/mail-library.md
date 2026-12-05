---
title: "Bibliothèque de blocs"
description: "Parcourez les blocs d’un courriel par groupe ou par catégorie. Recherchez un bloc ou choisissez une variante d’en-tête ou de pied de page."
---

# Bibliothèque de blocs

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

La bibliothèque regroupe les blocs disponibles par fonction. Elle propose des filtres de catégorie, la recherche par titre et description, et des variantes d’en-tête et de pied de page. Chaque ligne communique la sélection. L’application choisit où insérer le bloc et met à jour l’e-mail. Placez la bibliothèque dans la colonne de gauche de l’éditeur.

**Composant du kit `mail`.** Il est distribué avec [SIMAI Mail](/fr/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Courriel](/fr/sets/mail/#version-du-kit).

## Exemple

:::example {id="smart-components/mail-library/overview" label="Blocs par groupe et variante actuelle de l’en-tête"}
:::

## Balisage

Le balisage n’a besoin que de la balise. Passez les données de bloc par des propriétés dans un script, en utilisant la langue user.

- `groups` contient des entrées `{id, title}` dans l’ordre d’affichage. Une ligne dont le groupe est manquant reste cachée.
- `items` contient une entrée `{type, title, purpose, icon, group, sample}` par bloc. Le champ `sample` est facultatif.
- `places` décrit les positions présentes dans chaque email: `{family, title, current, items}`.

## Variantes

### Catégorie

Définir `category` à `all` ou le `id` d’un groupe. Les puces au-dessus de la liste mettent à jour cette valeur et défilent en une seule ligne lorsque nécessaire. Sélectionner une catégorie spécifique masque la section d’en-tête et de pied de page car les catégories filtrent les blocs de contenu. Un `id` inconnu montre tous les groupes, donc un filtre obsolète ne laisse jamais la liste vide.

:::example {id="smart-components/mail-library/category" label="Catégorie sélectionnée : « Produits»"}
:::

### Groupe unique

Le composant affiche les puces seulement lorsqu’il y a plus d’un groupe.

:::example {id="smart-components/mail-library/one-group" label="Un groupe sans filtres de catégorie"}
:::

## États

### Aucun résultat

Le champ de recherche met à jour `query` comme types d’utilisateurs. Les blocs correspondent par titre, but ou type. Les groupes sans lignes correspondantes sont cachés. S’il n’y a pas de blocs correspondants, le composant affiche un message sans résultats.

:::example {id="smart-components/mail-library/nothing-found" label="Recherche sans résultat"}
:::

## Comportement

### Données et événements

- `sf-mail-library-add` — `{type}` identifie le bloc demandé à partir d’une ligne.
- `sf-mail-library-replace` — `{family, type}` demande une autre variante d’en-tête ou de pied de page. L’application fait le remplacement comme un changement impossible et passe la mise à jour `current` en arrière dans `places`.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Produits'}];
library.items = [
  {type: 'heading', title: 'Titre', purpose: 'Message principal du courriel', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Prix', purpose: 'Prix et ancien prix', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### En-tête et pied de page

Un coche marque la variante `current`. Le clic ne dégage à nouveau aucun événement. La section est visible uniquement dans la catégorie All.

### Actions

L’application peut effectuer les mêmes actions que l’utilisateur : `search {query}`, `filter {category}`, `add {type}` et `replace {family, type}`. Un bloc ou une variante inconnu renvoie `refused unknown`. Sélectionner la variante courante renvoie `refused current`.

## Accessibilité

- `Tab` passe dans le champ de recherche, les puces, puis chaque ligne. Les lignes sont des boutons standard. Appuyez sur `Enter` ou `Space` pour ajouter un bloc ou choisir une variante.
- La puce sélectionnée et la variante actuelle ont `aria-pressed="true"`.
- Chaque groupe a `role="group"` et un nom. Chaque nom accessible de bouton , inclut ses mots visibles dans l’ordre : titre de bloc, but, et action.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `query` | chaîne de caractères | vide | — | Termes de recherche mis à jour par le champ comme types d’utilisateur. Correspond au titre, à la finalité et au type du bloc. |
| `category` | chaîne de caractères | `all` | — | `all` ou `id` d’un groupe, tel que sélectionné par sa puce de catégorie. Un groupe obsolète `id` montre tous les groupes. |
| `items` | liste d’objets | `[]` | — | Les blocs disponibles, une entrée `{type, title, purpose, icon, group, sample?}` par ligne, avec du texte orienté vers l’utilisateur. Les lignes en dehors `groups` restent cachées. |
| `groups` | liste d’objets | `[]` | — | Groupes dans l’ordre d’affichage : `{id, title}`. Avec plus d’un groupe, le sélecteur de catégorie affiche Tous et un segment pour chaque groupe. |
| `places` | liste d’objets | `[]` | — | Positions présentes dans chaque email (en-tête et pied de page) et leurs variantes: `{family, title, current, items: [{type, title, purpose, icon}]}`. Le choix actuel est marqué et ne peut pas être sélectionné à nouveau. Visible seulement en Tout. |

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
| `search(args: object)` | objet | Définissez immédiatement `query` et filtrez, comme le champ de recherche le ferait. |
| `filter(args: object)` | objet | Afficher un ou tous les groupes comme le segment correspondant de la catégorie. |
| `add(args: object)` | objet | Emit `add {type}` à partir d’une ligne de blocs. Renvoie `refused unknown` pour un bloc inconnu. |
| `replace(args: object)` | objet | Emit `replace {family, type}` à partir d’une ligne de variante. Renvoie `refused current` pour la variante déjà dans le courriel. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | Demande d’ajout du bloc sélectionné : `{type}`. L’application décide où l’insérer. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | Demander une variante différente pour une position : `{family, type}`. L’application remplace le bloc. Sélectionner la variante actuelle n’émet aucun événement. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-mail-library>`, contrat `smart.mail-library`, version `1.0.8` |
| Distribution | paquet `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Accessibilité | Annoncé en groupe. Le composant fournit son propre nom. Contrôles clavier: `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| Convention de nommage des classes | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
