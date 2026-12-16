---
title: "Chronologie"
description: "Présente un historique court sur un axe vertical, regroupé par jour : activité récente, journal d’audit ou historique d’une fiche."
---

# Chronologie

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

Utilisez la chronologie pour un historique qui se lit depuis le haut : activité du serveur, journal d’audit, modifications d’une fiche, notifications ou tâches. Chaque événement sur l’axe vertical comporte un repère d’état, un titre, une heure, un auteur et un texte. Les événements d’un même jour sont regroupés. Un bouton en fin de liste permet d’en afficher davantage.

Pour une discussion ou un journal de sortie dont les entrées les plus récentes se trouvent en bas, utilisez le [fil de commentaires](/fr/smart/content/list-feed/).

## Exemple

:::example {id="smart-components/list-timeline/overview" label="Actions" preview=sandbox log_console=true log_open=false}
:::

## Balisage

Fournissez les événements dans l’ordre d’affichage, via un bloc JSON généré par le serveur ou la propriété `items`.

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "Sauvegarde du site créée", "actor": "Planificateur",
       "text": "1,2 Go, conservation : 30 jours"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "Panneau mis à jour", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

Champs de chaque événement

| Champ | | Valeur |
|:---|:---|:---|
| `id` | obligatoire | Identifiant de l’événement. Les événements dont le `id` est déjà présent sont ignorés. |
| `title` | obligatoire | Description de ce qui s’est passé. |
| `time` | | Instant ISO 8601 avec décalage horaire (`2026-10-27T11:58:00+03:00`) ou en millisecondes. Sans heure, l’événement rejoint la journée de l’événement précédent. |
| `status` | | `success`, `warning`, `error` ou `info` détermine la couleur du repère. Par défaut : `neutral`. |
| `icon` | | Icône du repère à la place du point, par exemple `add_circle` ou `system_update_alt`. |
| `actor` | | Auteur : nom seul ou `{name, avatar, hue, system}` pour afficher un avatar et le nom en gras au début de la ligne. |
| `state` | | `done`, `current` ou `upcoming` présente l’événement comme une étape (voir [Étapes](#étapes)). |
| `text` | | Texte sous le titre. |
| `href` | | Transforme le titre en lien. |

La chronologie conserve l’ordre fourni par l’application. Que les événements les plus récents ou les plus anciens se trouvent en haut, les entrées consécutives d’un même jour partagent un titre.

## Variantes

### Regrouper par jour

`group` • valeur par défaut : `day` • [référence](#attributs)

`day` ajoute un titre pour chaque jour, dans le fuseau du lecteur : « Aujourd’hui », « Hier », le jour de la semaine pour les jours proches, puis la date. `none` affiche une liste unique que `label` permet de nommer pour le lecteur d’écran. `heading-level` fixe le niveau des titres, `3` par défaut. Consultez [titre de groupe](/fr/smart/content/list/#titre-de-groupe) pour les classes du titre de groupe en HTML statique.

:::example {id="smart-components/list-timeline/group" label="Groupes par jour ou liste unique" preview=sandbox}
:::

### Heure

`time-format`, `now` • valeur par défaut : `relative` • [référence](#attributs)

`relative` indique un temps relatif (« il y a 2 minutes ») et `exact` une heure précise (« 11:58 »), accompagnée de la date si les jours ne sont pas regroupés. Une infobulle fournit toujours la date et l’heure exactes.

`now` fixe l’instant de référence des jours et du temps relatif. À défaut, la liste utilise l’horloge du lecteur, actualise le temps chaque minute et les jours à minuit. Les exemples fixent `now` pour conserver des dates stables.

:::example {id="smart-components/list-timeline/time-format" label="Temps relatif ou heure exacte" preview=sandbox}
:::

### Étapes

`state` sur l’événement • [champs de l’événement](#balisage)

La chronologie peut représenter le parcours d’une commande, une migration ou la validation d’un document. `state` indique l’avancement : `done` pour une étape terminée, `current` pour l’étape en cours, `upcoming` pour une étape à venir. La forme du repère décrit l’avancement et sa couleur l’état.

- Étape terminée : point plein de la couleur d’accent.
- Étape en cours : point plein entouré d’un anneau séparé par un léger espace.
- Étape à venir : cercle vide au contour atténué.

Une étape avec icône (`icon`) suit les mêmes formes : disque, disque dans un anneau ou cercle vide avec icône. `success`, `warning` et `error` changent la couleur sans modifier la forme. Ainsi, une étape en cours avec avertissement garde son point entouré d’un anneau, en jaune. Le lecteur d’écran annonce l’étape courante (`aria-current="step"`).

:::example {id="smart-components/list-timeline/steps" label="Étapes d’une commande et d’une migration de site" preview=sandbox}
:::

### Densité

`density` • valeur par défaut : `normal` • [référence](#attributs)

`normal` laisse le texte revenir à la ligne et sépare les événements. `compact` garde chaque événement sur une ligne de la hauteur d’un champ de même taille et tronque les textes longs.

:::example {id="smart-components/list-timeline/density" label="Densité normale ou compacte" preview=sandbox}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`1/2` convient aux panneaux latéraux, `1` est la taille courante et `2` la grande taille. Le réglage concerne le titre, l’heure, le texte et le repère.

:::example {id="smart-components/list-timeline/sizes" label="Tailles 1/2, 1 et 2" preview=sandbox}
:::

## États

### Aucun événement

`empty-text` • par défaut : message de chronologie vide • [référence](#attributs)

En l’absence d’événements, la liste affiche un message discret sur une ligne.

:::example {id="smart-components/list-timeline/empty" label="Chronologie vide" preview=sandbox}
:::

### Charger la page suivante

`has-more`, `loading` • [référence](#attributs)

Avec `has-more`, le bouton de chargement apparaît après le dernier événement. Pendant `loading`, il indique le chargement et suspend les nouvelles demandes.

:::example {id="smart-components/list-timeline/more" label="Bouton « Afficher plus»" preview=sandbox}
:::

Dans l’exemple initial, le bouton ajoute les événements suivants en fin de liste puis disparaît.

## Comportement

### Page suivante

Le bouton émet `sf-list-timeline-load-more` avec `{direction: 'after', after}`. `after` correspond à `id` du dernier événement visible. L’application définit `loading`, ajoute la page suivante à `items` et retire `has-more` après la dernière page.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### Lien dans le titre

Un clic sur le titre-lien émet d’abord `sf-list-timeline-navigate` avec `{id, href}`. La page peut annuler l’événement pour gérer le lien avec son routeur. Sinon, le navigateur suit `href`. Dans l’exemple initial, le titre « Panneau mis à jour » est un lien.

## Accessibilité

- Chaque groupe de jours possède un titre de niveau `heading-level`. Ses événements forment une liste ordonnée nommée par ce titre.
- L’état est annoncé en toutes lettres. Le repère graphique est décoratif.
- L’heure est représentée par `time`, qui fournit l’instant exact.
- Pour annoncer un nouvel événement au lecteur d’écran, l’application doit le signaler explicitement.
- La liste elle-même ne reçoit pas le focus. `Tab` parcourt ses liens et le bouton de chargement. `Enter` suit un lien, `Enter` ou `Espace` active le bouton.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `label` | chaîne de caractères | vide | — | Nom accessible de la liste si les événements ne sont pas regroupés par jour et qu’aucun titre ne la nomme. |
| `group` | chaîne de caractères | `day` | `day`, `none` | `day` regroupe les événements sous le titre de leur jour civil dans le fuseau `time-zone`, ou celui du lecteur par défaut. La liste indique aujourd’hui, hier, le jour de la semaine pour les jours proches ou la date. Les jours suivent l’ordre des événements. `none` utilise une seule liste. |
| `time-format` | chaîne de caractères | `auto` | `auto`, `relative`, `exact` | `auto` suit `sf-time`. Sous un titre de jour, seule l’heure apparaît (« 14:32 »), y compris pendant la première heure. Sans groupe, le format adaptatif s’applique (« il y a 5 minutes », « hier à 19:40 », « 5 novembre »). `relative` indique toujours un temps relatif. `exact` affiche l’heure sous le titre d’un jour ou la date et l’heure dans une liste unique. `sf-time` révèle l’instant exact au survol ou au focus ; son `datetime` contient la valeur ISO. |
| `time-zone` | chaîne de caractères | vide | — | Nom de fuseau IANA (`Europe/Moscow`), analogue à `time-zone` sur `sf-time`. Chaque `sf-time` de la liste utilise ce fuseau, de même que les titres de jours et le passage à minuit. Une valeur vide ou inconnue du navigateur utilise le fuseau du lecteur. |
| `now` | chaîne de caractères | vide | — | Instant ISO 8601 de référence pour le temps relatif et les titres de jours, transmis à chaque `sf-time`. Sans valeur, l’horloge du lecteur s’applique : `sf-time` actualise les temps relatifs et la liste renouvelle ses titres à minuit. |
| `collapse` | entier | `5` | à partir de 0 | Seuil de regroupement des événements consécutifs de même auteur et de même type sur une journée. Au-delà, les premiers restent visibles et les suivants sont réunis sous une commande indiquant leur nombre. Un événement isolé reste visible. Les étapes et les événements sans auteur ne sont pas regroupés. Développer une série l’affiche sur place, place le focus sur son premier événement et annonce l’ouverture. Zéro désactive le regroupement. |
| `sticky-headings` | oui/non | non | — | Maintient les titres des jours visibles sur un fond opaque pendant le défilement. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Palier de taille. Le texte principal reprend la police et la hauteur du palier. Les informations secondaires, les légendes, le repère (`.sf-featured-icon`) et l’avatar utilisent une échelle inférieure. `1/2` convient à un panneau latéral. |
| `heading-level` | entier | `3` | de 2 à 6 | Niveau des titres des jours dans la page. |
| `has-more` | oui/non | non | — | Indique que d’autres événements sont disponibles. Le bouton après le dernier événement émet `sf-list-timeline-load-more`. |
| `loading` | oui/non | non | — | Chargement de la page suivante : le bouton signale l’attente et empêche les demandes en double. Tant qu’il n’y a pas d’événements (première page), la liste affiche trois lignes d’attente et annonce « Chargement… », et non une ligne vide (1.7). |
| `empty-text` | chaîne de caractères | — | — | Message discret d’une chronologie vide. Sans attribut, le composant emploie son message par défaut dans la langue de la page. |
| `items` | liste | `[]` | — | Événements dans l’ordre d’affichage (les plus récents d’abord, comme un historique, ou les plus anciens d’abord, comme un journal), chacun sous la forme `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`. `time` est un instant ISO 8601 avec décalage ou un nombre de millisecondes, affiché par sf-time. `actor` est un nom ou `{name, avatar?, hue?, system?}` : sf-avatar et nom en gras au début de la phrase, nom seul pour un acteur système. `status` (success, warning, error, info ; neutre par défaut) teinte le repère : error, warning et success le colorent, info est indiqué en toutes lettres. `icon` définit l’icône du repère (`.sf-featured-icon`), sinon le type détermine l’icône (comment donne chat_bubble, sms donne phone_iphone), ou un point à défaut. Le type `comment` encadre `text` sous la ligne d’informations. `note` (1.7) contient les mots de l’hôte pour n’importe quel événement (motif de la modification d’un champ), dans le même cadre sous la ligne d’informations. `state` (done, current, upcoming) représente les événements comme des étapes, current reçoit `aria-current=step`. `change {label, before, after}` (ou la liste `changes`) affiche sf-change. `href` transforme le titre en lien. `items` définit des événements enfants avec les mêmes champs, des identifiants uniques dans toute la liste et jusqu’à trois niveaux. Repliés sous une ligne discrète d’ouverture avec `summary`, sinon « N événements de plus », ils s’ouvrent sur place un palier plus petit : étapes d’itinéraire, suivi d’un colis ou partie centrale d’un long journal. `slot` désigne le slot de l’élément : contenu de l’hôte sous la ligne d’informations de l’événement, par exemple une fiche de coursier ou des boutons. Fournissez le tableau par propriété ou dans un îlot JSON du serveur, et ajoutez-y les pages suivantes. Les événements sans identifiant ou titre et les doublons d’identifiant sont ignorés. |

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
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | Un clic sur un titre-lien demande la navigation. La page peut annuler l’événement pour utiliser son routeur. Sinon, le navigateur suit `href`. Un clic modifié ou avec le bouton du milieu conserve le comportement natif. |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | Une demande de page fournit `direction` (`after`) et `after`, le `id` du dernier événement visible. L’application définit `loading`, ajoute la page à `items` et retire `has-more` lorsqu’il ne reste plus de pages. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | Activer la commande de développement affiche les événements sur place et place le focus sur le premier. Dans `detail`, `run` est l’identifiant du premier événement replié, `ids` la liste des identifiants révélés, avec `count`. Aucune réponse n’est nécessaire. L’application peut utiliser ce signal pour charger le détail à la demande. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-list-timeline>`, contrat `smart.list-timeline`, version `1.7.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une liste. Un libellé ou `aria-label` est recommandé. `Tab` parcourt dans l’ordre les titres-liens, chaque `sf-time` avec son infobulle, les commandes de développement et le bouton de chargement. `Enter` suit le lien, `Enter` ou `Espace` active le bouton, `Escape` masque l’infobulle de l’heure. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## Voir aussi

- [Fil d’activité](/fr/smart/content/list-feed/) — fil dont l’entrée la plus récente se trouve en bas.
- [Liste](/fr/smart/content/list/) — lignes de liste interactives.
- Recettes : [« Fiche d’enregistrement »](/fr/recipes/edit/record-card/), [« Vue d’ensemble avec tuiles »](/fr/recipes/notify/dashboard/) et [« Statut d’une commande ou d’une demande »](/fr/recipes/progress/order-status/)
