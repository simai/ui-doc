---
title: "Cartes"
description: "Affichez les enregistrements dans une grille sf-view-cards. Chaque carte présente une image, un titre et jusqu’à quatre champs. « Afficher plus » ajoute les enregistrements suivants."
---

# Cartes

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

La vue par cartes organise les enregistrements dans une grille dont le nombre de colonnes dépend de la largeur disponible. Chaque carte affiche une image de couverture issue d’un champ de fichier, un titre et jusqu’à quatre champs. Le bouton Afficher plus demande un lot d’enregistrements supplémentaire à l’application et l’ajoute à la fin de la grille. Utilisez les cartes pour les éléments reconnaissables à leur image, comme les produits, les photos ou les documents avec couverture.

**Preview component dans le jeu `view`.** Inclus dans le jeu [SIMAI View](/fr/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) sous le [Pro](/fr/sets/licence/). Voir [Vues de données](/fr/sets/view/#version-du-kit) pour la version du jeu.

## Exemple

Cette grille de commande affiche six cartes par page. Sélectionnez une carte à envoyer `record.open` à l’application. Afficher plus demande la page suivante et l’ajoute à la fin de la grille.

:::example {id="smart-components/view-cards/overview" label="Commandes sous forme de cartes" preview=sandbox}
:::

## Balisage

En général, [vue de données](/fr/sets/view/view/) affiche les cartes avec `layout="cards"`. Il demande à l’application une fenêtre `{page, per_page}` (24 enregistrements par défaut), transmet la réponse aux cartes et traite leurs actions : ouvrir un enregistrement, le sélectionner ou agir sur la sélection. Sélectionner une carte ouvre [Carte d’enregistrement](/fr/sets/view/properties/) à côté de la liste.

```html
<sf-view layout="cards" aria-label="Produits" preferences-key="shop.products"></sf-view>
```

## Répondre à la demande de données

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* champs de l’enregistrement, comme dans le tableau */],
    records: [/* enregistrements du lot */],
    total: 240,
    view_config: {layouts: {cards: {/* paramètres des cartes */}}},
  },
}
```

Si le total est inconnu, l’application renvoie `has_next: true` à la place de `total`. « Afficher plus » reste disponible tant qu’il reste des enregistrements.

## Réglages des cartes

L’application retourne les paramètres dans `view_config.layouts.cards`.

| Clé | Rôle |
|:---|:---|
| `cover_field` | Champ de fichier contenant des images, ou `null` pour omettre la couverture. Par défaut dans le premier champ d’image. |
| `cover` | `fit`: `cover` cultures pour remplir le cadre, `contain` montre l’image entière. `ratio`: `1:1`, `4:3`, `3:4`, `16:9`. |
| `title_field` | Champ de titre. Limité à deux lignes avec une ellipse. |
| `card_fields` | Jusqu’à quatre champs au-dessous du titre, affichés par des rendus de champ SIMAI Framework partagés. |
| `card_labels` | Afficher les étiquettes de champ. Les lecteurs d’écran peuvent encore lire des étiquettes visuellement cachées. |
| `size` | `s`, `m`, `l`: largeur minimale de la carte. |
| `density` | `default` ou `compact` |
| `more` | `button`: Afficher le bouton Afficher plus sous la grille. |

Pour les enregistrements regroupés en colonnes par valeur de champ, utilisez un [tableau de suivi](/fr/sets/view/board/). Les cartes affichent une grille non groupée.

## Accessibilité

Les touches fléchées naviguent sur la grille par rangée. Entrée ouvre un enregistrement, Space sélectionne une carte, Maj+F10 ouvre son menu et Échap efface la sélection. Afficher plus laisse le focus en place.

## Voir aussi

- [Communication des données](/fr/sets/view/view/) — `layout="cards"` et le port de données.
- [Tableau de suivi](/fr/sets/view/board/) — Enregistrements dans les colonnes par valeur de champ.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `view`, version `view-b3726e054f88`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-view-cards>` |
| Objet | Cartes du jeu `view`. Affiche les enregistrements dans une grille réactive avec une couverture optionnelle rendue par la mise en page, un titre et jusqu’à quatre champs dans le placement Sommaire. Afficher plus d’annexes à la page suivante. `<sf-view layout="cards">` rend les cartes lorsqu’un auteur les permet. |
| Contrat | `smart.view-cards`, version `1.5.4` |
| Distribution | paquet `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur écrit `data-sf-skeleton="block"` et rend son propre squelette pendant les chargements de données (voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

### Attributs

- `template` — `string`. Par défaut: `default`. Valeurs: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `size` — `string`. Par défaut: `1/2`. Valeurs: `1/2`, `1`. Étape de taille pour le texte de la carte et les contrôles.
- `card-size` — `string`, vide par défaut. Valeurs : vide, `s`, `m` ou `l`. La taille choisie est prioritaire sur `size` de `layouts.cards`. Sur ordinateur, `s`, `m` et `l` fixent la largeur minimale de carte à 224, 288 et 352 px (`--sf-measure-28`, `--sf-measure-36` et `--sf-measure-44`). Le nombre de colonnes s’adapte à la largeur disponible. Si la valeur est vide, la vue utilise la taille des paramètres (`m`).
- `selectable` — `boolean`. Par défaut: `true`. Ajoute des cases à cocher pour la sélection des cartes. L’espace sélectionne une et Maj+Espace sélectionne une plage.
- `creatable` — `boolean`. Par défaut: `false`. Affiche Créer dans une liste vide (événement `create`).
- `total` — `integer`. Minimum: 0. Nombre total d’enregistrements filtrés fourni par l’hôte. Par défaut au nombre affiché.
- `has-next` — `boolean`. Par défaut: `false`. Indique une autre page disponible (`has_next` dans la réponse). Si omis, compare `total` au nombre affiché.
- `count-known` — `boolean`. Par défaut: `true`. `false` lorsque l’hôte ne compte pas les enregistrements. Affiche « N éléments affichés » sans indiquer le total.
- `keep-selection` — `boolean`. Par défaut: `false`. Garde les enregistrements hors écran sélectionnés. `sf-view` définit l’attribut pour conserver les sélections sur les pages de carte. Chaque mode d’affichage a sa propre sélection. `selected` peut inclure les enregistrements sur d’autres pages et la barre d’outils les compte tous.
- `all-selected` — `boolean`. Par défaut: `false`. Sélectionne chaque enregistrement filtré en utilisant Sélectionner tout N dans la barre d’outils de la carte. La table conserve son propre état sélectionné Tout N. Chaque carte apparaît sélectionnée, la barre d’outils affiche le total, et une action demande `scope: all`. Désélection d’une carte sort de ce mode.
- `bulk-bar` — `boolean`. Par défaut: `true`. Contrôle si les cartes rendent une barre d’outils de sélection. `sf-view` définit `false` pour utiliser la barre d’outils de liste afin de passer de la table affiche une seule barre d’outils.
- `current` — `string`. Vide par défaut. Enregistrer ouvert dans la carte de détail à côté de la liste. Sa carte grille est surlignée.
- `aria-label` — `string`. Vide par défaut.
- `records` — `array`. Par défaut: `[]`. Les enregistrements visibles en ordre, y compris toutes les pages demandées (fenêtre de `{page, per_page}`).
- `fields` — `array`. Par défaut: `[]`. Définitions des champs (colonnes`sf-view`), y compris les champs de couverture, de titre et de carte.
- `options` — `object`. Par défaut: `{}`. `layouts.cards` dans `simai.view-config/1`: `cover_field` (champ de fichier ou `null`, par défaut dans le champ de première image), `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`, `title_field`, `card_fields` (jusqu’à quatre), `card_labels`, `size` `s|m|l`, `density` `default|compact`, `more` (`button`) et `per_page` (24). Le regroupement n’est pas possible.
- `actions` — `array`. Par défaut: `[]`. Actions d’hôte pour les enregistrements sélectionnés (actions en vrac de `sf-view`). Le menu de la carte les offre pour cet enregistrement individuel.
- `selected` — `array`. Par défaut: `[]`. Sélectionné `id`.
- `empty-context` — `object`. Par défaut: `{}`. Raison de la liste vide déterminée par `sf-view`: `{kind: no-data|nothing-found|no-access|error, message?}`, rendue par `sf-empty-state`.

### Méthodes

- `appendRecords(args: object)` renvoie `object`. Ajoute la page suivante reçue de l’hôte (en réponse à `more`) lorsque celui-ci n’utilise pas `sf-view`. Les enregistrements déjà affichés restent présents une seule fois.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-view-cards-open` — `detail`: `{ id: any, trigger: string }`. L’utilisateur a cliqué sur une carte, a appuyé sur Entrée ou a choisi Ouvrir dans son menu (vocabulaire: `open`, `trigger` est `pointer|keyboard|menu|api`). L’hôte ouvre la carte d’enregistrement (`sf-view-properties` à côté de la liste).
- `sf-view-cards-select` — `detail`: `{ ids: array, all: boolean }`. La sélection a changé (vocabulaire: `select`). `all` est `true` alors que All N sélectionné couvre l’ensemble de la liste filtrée, et `false` quand cela se termine.
- `sf-view-cards-more` — `detail`: `{ page: number, offset: number, per_page: number }`. Afficher plus de requêtes de la page suivante de l’hôte. `sf-view` l’annexe (`records`). Sans vue de données, l’hôte appelle `appendRecords`.
- `sf-view-cards-menu` — `detail`: `{ id: any }`. Le menu de la carte est sur le point d’ouvrir à partir d’un clic droit, Maj + F10, ou -- Annuler pour afficher un menu d’hôte personnalisé.
- `sf-view-cards-apply` — `detail`: `{ action: any, ids: array, scope: string }`. L’action de l’hôte à partir de la barre d’outils de sélection (`scope: selection`) ou du menu carte (`scope: record`). `scope: all` s’applique lorsque chaque enregistrement filtré est sélectionné.
- `sf-view-cards-create` — Pas de charge utile. Créez dans une liste vide.
- `sf-view-cards-reset` — Pas de charge utile. Restaurer le filtre quand aucun enregistrement ne correspond. L’hôte efface la recherche et les filtres.
- `sf-view-cards-refresh` — Pas de charge utile. Recommencer après une défaillance de chargement.

### Accessibilité

- Rôle: liste.
- Nom accessible: fourni en interne.
- Clés: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Focus : La liste prend le nom fourni par `aria-label`, suivi du nombre de cartes, ou « Cartes, N » par défaut. Tab atteint la grille en une seule étape. Les flèches parcourent les rangées dans leur ordre visuel, Entrée ouvre une carte et Espace la sélectionne. Une région dynamique annonce discrètement la position et les changements de sélection. À la fermeture de la fiche, le focus revient sur la carte correspondante.

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
