---
title: "Navigation entre pages"
description: "Permet de passer à une page ou à une fiche voisine par cartes, liens ou compteur. Les anciens modes de parcours par étapes et par leçons restent disponibles."
---

# Navigation entre pages

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Ce composant parcourt une suite ordonnée de pages de documentation, de billets, de produits ou de fiches dans une application. Pour sélectionner le numéro d’une page de résultats (1, 2, 3…), utilisez [Pagination](/fr/smart/navigation/pagination/). Pour un processus par étapes, choisissez [Étapes](/fr/smart/navigation/steps/). Pour les rubriques d’une seule page, utilisez [Sommaire](/fr/smart/navigation/contents/).

## Exemple

:::example {id="smart-components/pager/overview" label="Deux cartes en bas de page" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

Les cartes de cet exemple pointent vers de vraies pages de documentation. Le gestionnaire annule la navigation pour que vous restiez dans la démonstration. Le journal affiche la demande `sf-pager-navigate`.

## Balisage

Fournissez les destinations sous l’une des deux formes suivantes.

- **Deux destinations** avec `prev-href`, `prev-title`, `next-href` et `next-title` (modes `cards` et `row`). Le serveur les rend sous forme de liens utilisables avant le chargement du script.
- **Une liste et une position** avec `items`, un tableau de `{id, title, href?}`, et `current`, l’index à partir de zéro. C’est la source du mode `counter`. Les modes `cards` et `row` en tirent également leurs destinations si les attributs de lien ne sont pas renseignés.

```html
<sf-pager prev-href="/docs/install/" prev-title="Connexion"
  next-href="/docs/fields/" next-title="Champs de saisie"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "Demande № 1040"}, {"id": "1041", "title": "Demande № 1041"},
               {"id": "1042", "title": "Demande № 1042"}, {"id": "1043", "title": "Demande № 1043"}]}
  </script>
</sf-pager>
```

Fournissez `items` comme propriété JavaScript ou dans un bloc JSON enfant, comme dans la seconde balise. La liste ne se transmet pas par attribut.

Le composant affiche les liens, les boutons et la position, gère le clavier et émet une demande avant chaque navigation. L’application charge les lots de données suivants et ouvre les fiches.

## Variantes

`appearance` choisit la présentation. Les libellés « Retour », « Suivant » et la position suivent la langue de la page.

### Cartes

`appearance` • valeur par défaut : `cards` • [référence](#attributs)

`appearance="cards"` (par défaut) affiche les cartes « ‹ Retour / titre » et « Suivant › / titre » sous la page de documentation. Une destination absente conserve sa place : sur la première page, la carte suivante reste dans la deuxième colonne.

:::example {id="smart-components/pager/first-page" label="Cartes"}
:::

### Ligne

`appearance` • valeur par défaut : `cards` • [référence](#attributs)

`appearance="row"` place les titres aux extrémités d’une ligne sous un billet, une actualité ou un produit. Chaque titre occupe au plus deux lignes. Sur téléphone, ils se superposent. Le lecteur d’écran annonce le sens de navigation, qui n’est pas affiché à l’écran.

:::example {id="smart-components/pager/row" label="Ligne"}
:::

### Compteur

`appearance`, `total`, `has-next`, `list-href`, `keys` • [référence](#attributs)

`appearance="counter"` affiche la position, par exemple « ‹ 3 sur 240 › », dans une fiche. La personne qui ouvre une demande depuis une liste peut consulter les demandes voisines sans rouvrir la liste.

- **La position porte sur toute la liste.** `total` indique le nombre total de fiches, `current` la position de celle qui est ouverte. `items` contient uniquement les fiches déjà chargées. Au bout du lot, le composant émet quand même `sf-pager-navigate` avec l’`index` de la prochaine fiche et un `id` vide. L’application charge le lot suivant et l’ajoute à `items`.
- **Total inconnu.** Sans `total`, la position indique par exemple « 3 sur beaucoup ». Le bouton Suivant reste actif tant que `has-next` indique la présence d’une autre fiche.
- **Clavier.** Avec `keys`, les touches `←` et `→`, ainsi que `[` et `]`, permettent de naviguer lorsque le focus se trouve en dehors d’un champ.
- **Retour à la liste.** `list-href` contient l’adresse de la liste d’origine, filtres et page compris. Un lien discret « Retour à la liste » apparaît avant les flèches.

L’exemple contient 240 demandes. Seules les 20 premières sont chargées au départ. En arrivant à la demande nº 1060, vous déclenchez le chargement de la deuxième page.

:::example {id="smart-components/pager/counter" label="Compteur" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` choisit la taille `1` (par défaut) ou `1/2`. Les boutons, les lignes de texte, les images et les espacements des cartes suivent cette taille.

:::example {id="smart-components/pager/sizes" label="Deux tailles"}
:::

## Comportement

### Cartes ou pagination

Ce composant permet de passer à la page voisine ou à la fiche suivante. Si le lecteur parcourt une longue liste par numéro de page et choisit sa taille de page, utilisez [Pagination](/fr/smart/navigation/pagination/). Pour suivre une procédure, utilisez [Étapes](/fr/smart/navigation/steps/). Les compteurs et points de navigation des images relèvent de [Galerie](/fr/smart/content/gallery/) et [Carrousel](/fr/smart/content/slider/).

### Autoriser ou annuler la navigation

Avant chaque navigation de l’utilisateur, même par un lien, le composant émet la demande annulable `sf-pager-navigate` avec `{direction, index, id, href}`. `direction` peut valoir `prev`, `next` ou `go-to`. `index` indique l’index de la destination dans la liste, ou `null` si elle provient de `prev-href` ou `next-href`. Appelez `preventDefault()` pour rester sur une fiche contenant des modifications non enregistrées, ou pour confier la navigation au routeur de l’application.

:::example {id="smart-components/pager/validation" label="Autorisation de navigation"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

Un élément doté de `href` dans le mode `counter` s’ouvre si la demande est autorisée.

### Événement après navigation

`sf-pager-change` signale une navigation de l’utilisateur dans `items` et fournit `{previous, current, complete, item}`. Une navigation par lien est effectuée par le navigateur et n’émet pas `sf-pager-change`. Les actions programmatiques et les valeurs définies de l’extérieur ne l’émettent pas non plus.

### Actions

`prev()`, `next()` et `goTo({index})` passent par la même demande annulable qu’une activation manuelle, sans émettre `sf-pager-change`. Le résultat est `applied` ou `refused` si la destination dépasse la liste, est déjà courante ou si la demande est annulée.

### Libellés

`label` nomme le repère de navigation : « Pages adjacentes » par défaut en français. `prev-label` et `next-label` remplacent les libellés « Retour » et « Suivant ».

### Apparence

Les liens utilisent le rôle de thème `--sf-primary`, les indications secondaires `--sf-on-surface-variant`. Les cartes utilisent `--sf-surface-card`, avec une bordure `--sf-outline-variant` qui devient `--sf-primary-outline` au survol.

| Variable | Par défaut | Effet |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | Espacement entre les parties |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | Fond des cartes |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | Bordure des cartes |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | Rayon des angles |
| `--sf-pager-link-color` | `var(--sf-primary)` | Titres dans les cartes et la ligne |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | Indications de direction et de position |

### Premier affichage

Les cartes et la ligne utilisent des liens issus des paramètres textuels. Leur rendu initial correspond au HTML du serveur : les liens fonctionnent et leur emplacement est réservé avant l’exécution du script. Le compteur réserve son espace d’après ses paramètres ; son texte de position tient sur une ligne avec des points de suspension.

## Accessibilité

- L’élément rend un repère `<nav>` dont le nom vient de `label`.
- Les liens portent `rel="prev"` et `rel="next"`. Leur nom accessible comprend le sens et le titre de la destination.
- La position du compteur est une région dynamique polie : après la navigation, le lecteur d’écran annonce la nouvelle position.
- Les boutons du compteur se nomment « Élément précédent » et « Élément suivant ». Le lien de retour se nomme « Retour à la liste ».
- Si un bouton devient indisponible en fin de liste, le focus passe à l’autre bouton.
- `keys` laisse les flèches aux champs de saisie et respecte les touches déjà prises en charge par un autre composant. Sur une page de droite à gauche, les flèches inversent leur sens.
- Les transitions sont désactivées lorsque `prefers-reduced-motion` est actif.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `appearance` | chaîne de caractères | `cards` | `cards`, `row`, `steps`, `course`, `counter` | Présentation des destinations : `cards` affiche deux cartes sous une page de documentation. `row` affiche les deux titres sur deux lignes au maximum, l’un au-dessous de l’autre sur téléphone. `counter` affiche la position dans toute la liste avec `total` ou `has-next`, la navigation au clavier et le retour par `list-href`. Les anciens modes `steps` (Retour, étape courante, Suivant) et `course` (points des leçons et leçon suivante) restent disponibles jusqu’au 1er janvier 2027. Pour un assistant, utilisez sf-wizard. Pour parcourir des images, voir sf-gallery et sf-slider. |
| `size` | chaîne de caractères | `1` | `1/2`, `1` | Taille des boutons, du texte, des images et des marges internes des cartes. |
| `prev-href` | chaîne de caractères | vide | — | Adresse de la page précédente pour `cards` et `row`. Avec un titre, le serveur produit un lien utilisable sans script. |
| `prev-title` | chaîne de caractères | vide | — | Titre de la page précédente pour `cards` et `row`. Sans `prev-href` ni `prev-title`, le composant cherche la destination dans `items`. À défaut, il garde l’emplacement vide. |
| `next-href` | chaîne de caractères | vide | — | Adresse de la page suivante pour `cards` et `row`. |
| `next-title` | chaîne de caractères | vide | — | Titre de la page suivante pour `cards` et `row`. |
| `total` | entier | `0` | à partir de 0 | En mode `counter`, nombre de fiches sur l’ensemble des pages. `current` donne leur index global à partir de zéro. Une demande `navigate` peut dépasser les fiches de `items` : l’application reçoit l’index du prochain lot à charger. Si le total vaut 0, le composant déduit le nombre de `items`, ou le considère inconnu avec `has-next`. |
| `has-next` | oui/non | non | — | En mode `counter` sans `total`, indique la présence d’une fiche suivante. L’interface affiche par exemple « 3 sur beaucoup » et laisse Suivant actif tant que cette valeur est vraie. |
| `list-href` | chaîne de caractères | vide | — | En mode `counter`, adresse de retour à la liste. L’application y conserve le filtre et la page. Un lien « Retour à la liste » apparaît avant les flèches. |
| `label` | chaîne de caractères | — | — | Nom du repère de navigation. Par défaut : « Pages adjacentes » en français. |
| `prev-label` | chaîne de caractères | — | — | Libellé du lien ou bouton précédent. Par défaut : « Retour » en français. |
| `next-label` | chaîne de caractères | — | — | Libellé du lien ou bouton suivant. Par défaut : « Suivant » en français. |
| `done-label` | chaîne de caractères | — | — | Libellé de la dernière action d’une étape ou d’un cours. Par défaut : « Terminé » en français. |
| `keys` | oui/non | non | — | Active les flèches gauche et droite pour passer à la fiche voisine, en sens inverse en écriture de droite à gauche. Le compteur accepte aussi les touches [ et ]. Les champs de saisie et les autres composants gardent la priorité. |
| `current` | entier | `0` | à partir de 0 | Position courante dans `items`, à partir de zéro. |
| `complete` | oui/non | non | — | Indique que le parcours est terminé : dernière étape accomplie ou cours terminé (`steps`, `course`). |
| `items` | liste | `[]` | — | Liste ordonnée de pages, d’étapes, de leçons ou de fiches, chacune de forme `{id, title, href?, meta?}`. `current` donne la position dans la liste. Fournissez la liste par propriété ou bloc JSON côté serveur. `meta` est une indication sur la leçon, par exemple « 6 minutes ». |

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
| `prev()` | objet | Passe à l’élément précédent après la demande `sf-pager-navigate`. Un refus survient au premier élément ou si l’application annule la demande. Comme une valeur attribuée de l’extérieur, cette action n’émet pas d’événement de changement. |
| `next()` | objet | Passe à l’élément suivant. À la dernière étape ou leçon, termine le parcours (`direction` `finish`, `complete` vaut true). Émet d’abord `sf-pager-navigate`, sans événement de changement. Refuse s’il n’y a pas de destination ou si l’application annule la demande. |
| `goTo(args: object)` | objet | Passe à l’élément d’index `index` dans les limites de `items` après la même demande annulable. N’émet pas d’événement de changement. Refuse l’élément courant et toute demande annulée. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | Demande annulable de navigation vers une page, une étape ou une fiche, par exemple pour valider l’étape courante ou laisser le routeur agir. `index` est l’index de la destination dans `items` (l’index courant pour `finish`), ou `null` pour une destination fournie par `prev-href` ou `next-href`. Si le lien est autorisé, le navigateur le suit. |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | Après une navigation de l’utilisateur dans `items` (clic, touche ou destination tirée de `items`), fournit les positions précédente et actuelle, l’état d’achèvement et l’élément courant. Une action programmatique ou une valeur attribuée de l’extérieur n’émet pas cet événement. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-pager>`, contrat `smart.pager`, version `1.4.7` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Repère de navigation nommé par le composant. `Tab` parcourt les liens et boutons ; `Enter` ou `Espace` active un bouton, `Enter` suit un lien. Avec `keys`, `←` et `→` parcourent les fiches voisines. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/pager` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-pager` |

## Voir aussi

- [Pagination](/fr/smart/navigation/pagination/) — parcourir une liste par numéro de page.
- [Étapes](/fr/smart/navigation/steps/) — afficher les étapes d’un processus sans boutons de navigation.
- [Sommaire](/fr/smart/navigation/contents/) — parcourir les rubriques d’une même page.
