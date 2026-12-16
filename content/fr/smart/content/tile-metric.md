---
title: "Tuile d’indicateur"
description: "Présente un indicateur sur un tableau de bord : libellé, valeur, évolution, seuil avec jauge et bref commentaire d’état."
---

# Tuile d’indicateur

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

Une tuile d’indicateur met en avant une valeur sur un tableau de bord : charge du serveur, espace disque utilisé, visiteurs par rapport à la semaine précédente, longueur d’une file d’attente ou places d’une licence. Elle peut afficher l’unité, l’évolution sur une période, une jauge avec une limite et un état commenté.

Pour plusieurs valeurs concernant une même fiche, utilisez [Sous forme de liste](/fr/smart/content/list/) ou un tableau.

## Exemple

:::example {id="smart-components/tile-metric/overview" label="Tuiles d’indicateurs" preview=sandbox}
:::

## Balisage

Configurez la tuile avec ses attributs. `value` fournit le nombre et `format` son format d’affichage.

```html
<sf-tile-metric label="Disque" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

Regroupez les tuiles dans un conteneur de classe `sf-tile-metric-grid`. Chaque colonne mesure au minimum `--sf-tile-metric-min-width` (14rem). Sur téléphone, la grille utilise une seule colonne.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="Visiteurs" value="12480" previous="11020"
    format="integer" period-text="par rapport à la semaine dernière"></sf-tile-metric>
  <sf-tile-metric label="Disque" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` affiche la valeur dans la langue de la page avec `number`, `integer`, `decimal-2`, `percent` (fraction entre 0 et 1), `compact` (« 1,2 M »), `currency-RUB` ou `unit-gigabyte`. Renseignez `unit` pour une autre unité, par exemple « requêtes/s » ou « sites ». Si l’application formate elle-même la valeur, placez le texte dans `value-text` et conservez le nombre dans `value` pour calculer l’évolution et la jauge.

## Variantes

### Évolution sur une période

`previous`, `delta`, `delta-format`, `period-text`, `better` • valeurs par défaut : `percent` et `up` • [référence](#attributs)

`previous` fournit la valeur de la période précédente. La tuile calcule l’évolution et l’indique par une flèche et un mot (hausse, baisse ou stabilité). Si la variation est déjà connue, utilisez `delta`. `delta-format` l’affiche en pourcentage (`percent`), en valeur absolue (`absolute`) ou sous les deux formes (`both`). `period-text` indique la période de comparaison.

La couleur dépend du sens de l’évolution. `better="up"` indique une hausse favorable (visiteurs), `better="down"` une hausse défavorable (charge, erreurs, file d’attente) et `better="none"` une évolution neutre.

:::example {id="smart-components/tile-metric/change" label="Évolution sur une période" preview=sandbox}
:::

### Limite

`max`, `limit-text`, `warning-at`, `error-at` • [référence](#attributs)

`max` permet d’afficher « 45 Go sur 100 Go » avec une jauge, par exemple pour un disque, un quota ou une licence. `limit-text` personnalise le texte sous la jauge. `warning-at` et `error-at` fixent les seuils en pourcentage de `max`. Dès qu’un seuil est atteint, la jauge et la tuile prennent l’état d’avertissement ou d’erreur. L’application fixe les seuils ; le composant effectue la comparaison.

:::example {id="smart-components/tile-metric/limit" label="Limite" preview=sandbox}
:::

### État et indication

`status`, `hint` • valeur par défaut : `neutral` • [référence](#attributs)

`status` attribue à la valeur un état parmi `success`, `info`, `warning`, `error` et `neutral`. L’icône correspondante précède `hint`. Si des seuils sont définis, la tuile retient le plus grave entre `status` et l’état atteint.

:::example {id="smart-components/tile-metric/status" label="État et indication" preview=sandbox}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille : `1/2` pour une rangée dense, `1` par défaut et `2` pour l’indicateur principal. Le libellé et les lignes secondaires utilisent un palier de moins et la valeur deux paliers de plus.

:::example {id="smart-components/tile-metric/sizes" label="Paliers 1/2, 1 et 2" preview=sandbox}
:::

### Lien ou bouton

`href`, `openable` • [référence](#attributs)

`href` transforme la tuile entière en lien et `openable` en bouton émettant `sf-tile-metric-open`. La tuile ne contient alors aucun autre lien ni bouton.

:::example {id="smart-components/tile-metric/target" label="Tuile servant de lien" preview=sandbox log_console=true log_open=false}
:::

### Graphique

slot `chart`

Le slot `chart` réserve sous les valeurs une place pour un petit graphique tel que `sf-chart-sparkline` du paquet de graphiques. La tuile déplace l’élément d’origine : la page peut continuer à actualiser ses données.

```html
<sf-tile-metric label="Requêtes" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

L’exemple utilise une courbe SVG pour illustrer l’emplacement du graphique.

:::example {id="smart-components/tile-metric/chart" label="Tuile avec graphique" preview=sandbox}
:::

## États

Avec `loading`, le libellé reste visible et des blocs provisoires réservent la place de la valeur, de l’évolution et de la jauge. Le chargement des nombres ne déplace pas la tuile. Sans `value`, elle affiche « — ».

:::example {id="smart-components/tile-metric/states" label="Chargement ou valeur absente" preview=sandbox}
:::

## Accessibilité

- Une tuile ordinaire constitue un groupe dont `label` fournit le nom accessible. À défaut, le composant utilise le terme générique de la langue de la page.
- La tuile-lien et la tuile-bouton occupent un seul arrêt de `Tab`. `Enter` suit le lien. `Enter` ou `Espace` active le bouton. Le contour de focus entoure toute la tuile.
- L’évolution est exprimée en toutes lettres en plus de la flèche et de la couleur. La jauge annonce la valeur et sa limite, par exemple « 45 Go sur 100 Go ».
- Pendant le chargement, la tuile signale qu’elle est occupée.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `label` | chaîne de caractères | vide | — | Libellé court, par exemple « Disque », « Mémoire d’échange » ou « Visiteurs ». Il nomme aussi le groupe pour le lecteur d’écran. Sans libellé, un nom générique est utilisé. |
| `value` | nombre | — | — | Valeur numérique. Sans valeur, la tuile affiche « — ». |
| `value-text` | chaîne de caractères | vide | — | Texte déjà formaté par la page, par exemple « 83 % » ou « 1,2 M ». L’évolution et la jauge restent calculées à partir de `value`. |
| `format` | chaîne de caractères | `number` | — | Format localisé de la valeur, de l’évolution et de la limite (formats `SF.format.number`) : `number`, `integer`, `decimal-<n>`, `percent` (fraction de 0 à 1), `compact`, `currency-<CODE>` ou `unit-<unité Intl>` (`unit-gigabyte`, `unit-percent`). Séparez le format de la précision par une espace. Les montants sont entiers par défaut (`currency-RUB`, par exemple « 1 111 111 ₽ »). `decimal-2` conserve les décimales (`currency-RUB decimal-2`) et `compact` abrège les millions (`currency-RUB compact`). Pour une tuile étroite, utilisez `1/2` (C168 (2)). |
| `unit` | chaîne de caractères | vide | — | Unité ne figurant pas dans `format`, par exemple « requêtes/s » ou « sites ». Elle s’affiche en plus petit sur la même ligne que la valeur. |
| `previous` | nombre | — | — | Valeur de la période précédente servant au calcul de l’évolution si `delta` est absent. |
| `delta` | nombre | — | — | Variation déjà calculée par l’application. Prioritaire sur `previous`. |
| `delta-format` | chaîne de caractères | `percent` | `percent`, `absolute`, `both` | `percent` exprime l’évolution en pourcentage de la valeur précédente, `absolute` en différence absolue et `both` sous les deux formes. Sans valeur précédente, seule la différence est disponible. |
| `period-text` | chaîne de caractères | vide | — | Référence de comparaison affichée après l’évolution, par exemple « par rapport à la semaine dernière ». |
| `better` | chaîne de caractères | `up` | `up`, `down`, `none` | Sens d’une hausse : `up` pour une hausse favorable, `down` pour une hausse défavorable, `none` pour une variation neutre. La couleur exprime ce sens. |
| `max` | nombre | — | — | Limite de la jauge : affiche la valeur sur `max`, par exemple l’espace disque, un quota ou les places d’une licence. |
| `limit-text` | chaîne de caractères | vide | — | Texte personnalisé sous la jauge à la place de « 45 Go sur 100 Go ». |
| `warning-at` | nombre | — | de 0 à 100 | Seuil d’avertissement en pourcentage de `max`. À partir de ce niveau, la jauge et la tuile signalent un avertissement. La page fixe le seuil. |
| `error-at` | nombre | — | de 0 à 100 | Seuil d’erreur en pourcentage de `max`. À partir de ce niveau, la jauge et la tuile indiquent une erreur. |
| `status` | chaîne de caractères | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | État fourni par la page : `success`, `info`, `warning`, `error` ou `neutral`. L’icône d’état apparaît avant l’indication. Si des seuils s’appliquent, le composant retient l’état le plus grave. |
| `hint` | chaîne de caractères | vide | — | Explication courte, par exemple « Mémoire insuffisante sur le serveur ». Sans texte, un état autre que neutral affiche son nom localisé (chaînes status-*). |
| `href` | chaîne de caractères | vide | — | Transforme la tuile entière en lien vers cette adresse. |
| `openable` | oui/non | non | — | Sans `href`, transforme toute la tuile en bouton émettant `sf-tile-metric-open`. |
| `loading` | oui/non | non | — | Pendant le chargement, des blocs provisoires animés conservent l’emplacement du contenu attendu sous le libellé : valeur, indicateur d’évolution (avec `previous`, `delta` ou `period-text`, ou sans `max`), jauge et sa légende (avec `max`), statut (avec `status` ou `hint`). `aria-busy` vaut `true`. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille de la tuile : `1/2` pour une rangée dense, `1` pour la taille courante, `2` pour l’indicateur principal. Règle le libellé, la valeur et les marges intérieures. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | Une tuile dotée de `openable` a été activée par clic, `Enter` ou `Espace`. `id` contient le `id` de l’élément. La page ouvre la vue détaillée. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tile-metric>`, contrat `smart.tile-metric`, version `1.6.4` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Fournissez un libellé ou `aria-label`. Une tuile interactive constitue un seul arrêt de `Tab`. `Enter` suit le lien, `Enter` ou `Espace` active le bouton. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tile-metric` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tile-metric` |

## Voir aussi

- [Barre de progression](/fr/smart/feedback/progress-bar/) — même jauge avec seuils, hors de la tuile.
- [Badges](/fr/smart/feedback/badges/) — indicateur d’évolution utilisé dans la tuile.
- Recettes : [« Vue d’ensemble avec tuiles »](/fr/recipes/notify/dashboard/), [« Période d’un rapport »](/fr/recipes/find/report-period/)
