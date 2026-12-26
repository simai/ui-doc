---
title: "Vue de données"
description: "Reliez sf-view à un port de données pour rechercher, filtrer, trier et paginer les enregistrements. Présentez-les dans un tableau, sur un tableau de suivi, en cartes ou dans un calendrier."
---

# Vue de données

La vue de données relie une liste d’enregistrements à l’application. Quand une personne lance une recherche, filtre, trie, change de page ou choisit une action, la vue transmet la demande. L’application gère le stockage et les requêtes réseau, puis renvoie les enregistrements. La vue transmet la réponse au tableau, au tableau Kanban, aux cartes ou au calendrier, ainsi qu’aux commandes de pagination. Utilisez-la pour intégrer l’un de ces modes d’affichage.

**Composant du kit `view`.** Il est fourni par [SIMAI View](/fr/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Cette page présente le tableau. Les autres présentations ont leur propre exemple : [Tableau de suivi](/fr/sets/view/board/), [Cartes](/fr/sets/view/cards/) et [Calendrier](/fr/sets/view/calendar/). Les versions des composants figurent dans [Vues de données](/fr/sets/view/#version-du-kit).

## Exemple

Ici, quelques lignes de JavaScript et un tableau de projets tiennent lieu d’application. Utilisez les boutons au-dessus du tableau pour simuler une réponse avec des données, un refus d’accès ou une erreur du serveur.

:::example {id="smart-components/table/application" label="Vue reliée à l’application"}
:::

## Balisage

```html
<sf-view aria-label="Commandes" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="Commandes" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

Les emplacements `toolbar`, `content` et `pagination` sont facultatifs. Chacun dispose d’un rendu par défaut.

## Choisir la présentation

L’attribut `layout` détermine la façon dont la vue présente les enregistrements :

| `layout` | Élément affiché | Page |
|:---|:---|:---|
| `auto`, `table`, `list` | Tableau `<sf-view-table>`. Avec `auto`, le tableau devient une liste lorsque la largeur disponible est insuffisante. | [Tableau](/fr/sets/view/table/) |
| `board` | Tableau de suivi `<sf-view-board>`, avec une colonne par valeur de champ | [Tableau de suivi](/fr/sets/view/board/) |
| `cards` | Grille de cartes `<sf-view-cards>` | [Cartes](/fr/sets/view/cards/) |
| `calendar` | Calendrier `<sf-view-calendar>` | [Calendrier](/fr/sets/view/calendar/) |

La valeur par défaut est `layout="auto"`. Une valeur inconnue produit un seul avertissement dans la console puis affiche le tableau. La méthode `switchLayout(kind)` change de présentation sans recharger la page. La recherche, les filtres, le tri et la sélection sont conservés.

Chaque présentation demande une fenêtre d’enregistrements différente à l’aide de l’intention `query.change` : une page de tableau, les colonnes du tableau de suivi, un lot de cartes ou les jours visibles du calendrier. L’application transmet les réglages de présentation dans `view_config.layouts.<présentation>`.

## Port de données

Une fois l’élément personnalisé défini, l’application lui associe un adaptateur :

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise` peut répondre immédiatement ou via une promesse. La réponse est de type `applied`, `conflict`, `refused` ou `unavailable`. Avant toute écriture, l’application valide les droits, les champs autorisés, les actions et les révisions. La présence d’un bouton et les décomptes transmis par le navigateur ne suffisent pas à autoriser une action.

Lors de `query.change`, le composant transmet `sequence` et la requête actuelle. La réponse `applied` contient `records`, `columns`, `total` et `echo`. Les enregistrements comportent `id`, `revision` et `actions`. Seule la réponse portant le dernier `sequence` actualise la vue. Si le total est approximatif, l’application ajoute `total_exact: false`. La vue affiche alors « ~N » et demande le total exact avant une action sur les résultats filtrés (`query.count`).

Les états `loading`, `populated`, `empty` et `error` apparaissent dans `data-state` et sont annoncés par `sf-view-state`. En cas d’erreur, les lignes précédentes restent visibles et `sf-view-answer` explique le refus ou le conflit. Les intentions, réponses, présentations et préférences personnelles sont détaillées dans [Tableau](/fr/sets/view/table/#port-hôte).

## Accessibilité

`aria-label` nomme la région de la vue. À défaut, elle s’appelle « Vue de données ». Sur la grille du tableau, `aria-rowcount` indique le nombre d’enregistrements. À partir de la deuxième page, `aria-rowindex` donne la position de chaque ligne dans la liste. À la fermeture d’une fiche ouverte à côté de la vue, le focus revient à la ligne de l’enregistrement. Les raccourcis du tableau de suivi, des cartes et du calendrier figurent sur leurs pages respectives.

## Voir aussi

- [Tableau](/fr/sets/view/table/) décrit les colonnes, les lignes, les actions et l’API de `<sf-view>` et `<sf-view-table>`.
- [Fiche d’enregistrement](/fr/sets/view/properties/) permet de consulter et de modifier un enregistrement.
- [Charger le kit](/fr/sets/connect/) — `data-sf-sets="view"`.
