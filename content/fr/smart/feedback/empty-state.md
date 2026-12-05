---
title: "État vide"
description: "Expliquez pourquoi une liste, un panneau ou une page est vide : absence de données, recherche sans résultat, accès refusé ou erreur."
---

# État vide

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

Un état vide explique pourquoi rien ne s’affiche dans une liste, un panneau ou une page. Chaque cause associe une icône, un titre, une explication et, si nécessaire, une action.

## Exemple

:::example {id="smart-components/empty-state/overview" label="Quatre causes"}
:::

## Balisage

Il suffit d’indiquer la cause. Sans `kind`, le composant utilise `no-data`.

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

`heading-level` (de 2 à 6, 3 par défaut) fixe le niveau du titre dans la structure de la page : généralement 2 pour une page entière et 3 ou 4 dans un panneau. Le niveau ne change pas l’apparence. Placez les actions dans le slot `actions`, qui accepte des `sf-button`.

## Variantes

### Cause

`kind`, `icon`, `heading` • [référence](#attributs)

| `kind` | Icône | Titre et texte par défaut |
|:---|:---|:---|
| `no-data` (par défaut) | `inbox` | « Aucune donnée pour le moment » / « Les éléments apparaîtront ici dès qu’ils seront disponibles. » |
| `nothing-found` | `search_off` | « Aucun résultat » / « Essayez de modifier votre recherche ou vos filtres. » |
| `no-access` | `lock` | « Accès refusé » / « Contactez votre administrateur. » |
| `error` | `error` | « Échec du chargement » / « Veuillez réessayer », avec un bouton « Réessayer » |
| `first-use` | `inbox` | Première visite dans une rubrique : explication et action principale « Créer » |
| `offline` | `cloud_off` | « Hors connexion », avec un bouton « Réessayer » et une nouvelle tentative automatique au retour du réseau |
| `processing` | Indicateur de chargement | Traitement autonome : indique l’opération en cours et la durée prévue. Avec `value`, un anneau affiche le pourcentage. |

Les textes par défaut suivent la langue de la page. Avec `icon`, `heading` et `text`, précisez la situation, par exemple « Aucune machine pour le moment » et « Créez votre première machine ». Utilisez `heading` pour le titre : le navigateur affiche l’attribut HTML `title` dans une infobulle au survol.

:::example {id="smart-components/empty-state/kinds" label="Causes et textes personnalisés"}
:::

Première utilisation, perte de connexion et préparation des données :

:::example {id="smart-components/empty-state/more-kinds" label="first-use, offline et processing"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

- `size="1/2"` dans un tableau ou un panneau ;
- `size="1"` par défaut ;
- `size="2"` sur une page entière.

La taille règle l’icône, le style du titre, le texte et les espacements. La largeur maximale est de 28 rem ; vous pouvez la modifier avec `--sf-empty-state-max-inline-size`.

:::example {id="smart-components/empty-state/sizes" label="Tailles de l’état vide"}
:::

### Présentation compacte

`layout`, `size`, `text` • [référence](#attributs)

`layout="inline"` (et systématiquement `size="1/3"`) occupe une seule ligne de la hauteur d’un contrôle de taille 1/2. Cette présentation reprend les marges d’une ligne de liste, avec une petite icône, le texte de `text` ou le titre de la cause à défaut, au plus un lien d’action et aucun titre distinct. Utilisez-la dans les menus, listes déroulantes et recherches. Dans `listbox` ou dans un menu, placez-la en dehors des éléments de la liste pour éviter qu’elle soit comptée parmi les choix.

:::example {id="smart-components/empty-state/inline" label="Présentation compacte"}
:::

## Comportement

### Actions

Fournissez les actions via le slot `actions` avec des `sf-button`, ou via la propriété `actions` avec une liste de `[{id, text, appearance}]`. Les boutons issus de la propriété reprennent la taille du composant et émettent `sf-empty-state-action` avec `{id}`. Sans action personnalisée, `kind="error"` propose « Réessayer » (`id: retry`). Un tableau vide dans `actions = []` ou des boutons dans le slot `actions` remplacent aussi l’action par défaut. Pour la rétablir, affectez `actions = null`.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## Accessibilité

- Avec `live="auto"` (par défaut), l’absence de résultats et les erreurs sont annoncées poliment (`role="status"`) ; les autres causes restent silencieuses. Utilisez `live="alert"` pour une erreur qui suit une action de l’utilisateur et `live="off"` lorsque l’application assure elle-même l’annonce.
- Le titre est une vraie rubrique de niveau `heading-level` et apparaît dans la structure des titres de la page.
- L’icône est décorative.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `kind` | chaîne de caractères | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | La cause définit l’icône, la tonalité, le titre et le texte par défaut. first-use propose « Créer » (identifiant create) ; error et offline proposent « Réessayer » (retry). offline relance automatiquement au retour du réseau. processing montre un indicateur pour un traitement autonome, ou un anneau de progression si value est fourni. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` utilise toujours la présentation sur une ligne. `1/2` convient à un tableau ou un panneau et `2` à une page entière. L’icône, le style du titre et le texte suivent la taille ; les espacements reprennent ceux de sf-placeholder à toutes les tailles. |
| `icon` | chaîne de caractères | vide | — | Icône de rubrique (la même que dans le menu) pour no-data et first-use. L’icône par défaut est inbox. Utilisez filter_alt_off pour une recherche sans résultat après filtrage. Les autres causes gardent leur propre icône si vous n’en spécifiez pas. |
| `heading` | chaîne de caractères | vide | — | — |
| `value` | nombre | — | de 0 à 100 | Uniquement pour processing : pourcentage entier borné entre 0 et 100. Si défini, sf-progress-ring affiche le pourcentage dans le cercle ; sinon, un indicateur tourne. La forme sur une ligne conserve l’indicateur. Le nom de l’attribut est provisoire. |
| `text` | chaîne de caractères | vide | — | — |
| `heading-level` | nombre entier | `3` | De 2 à 6 | Niveau du titre dans la structure de la page. Son apparence dépend de la taille. |
| `layout` | chaîne de caractères | `block` | `block`, `inline` | inline affiche une seule ligne dans un menu, une liste déroulante ou une recherche : petite icône, texte et au plus un lien d’action, sans titre distinct. |
| `live` | chaîne de caractères | `auto` | `auto`, `alert`, `off` | auto annonce poliment nothing-found et error. alert signale une erreur consécutive à une action de l’utilisateur. off laisse l’application gérer l’annonce. |
| `expressive` | oui/non | non | — | Ajoute un cercle discret de couleur primary derrière l’icône de l’état vide en pleine page (taille 2), pour l’absence de données ou de résultats. Listes, tableaux et cartes gardent une présentation simple. Désactivé par défaut : data-sf-style=« expressive » l’active sur une racine ou un conteneur ; data-sf-style=« strict » le désactive à nouveau. |
| `actions` | Liste | — | — | — |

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
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | L’utilisateur a activé une action (retry pour error ou offline sans action personnalisée, create pour first-use). Pour offline, l’événement est aussi envoyé automatiquement avec auto: true lorsque l’événement online de la fenêtre signale le retour du réseau. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-empty-state>`, contrat `smart.empty-state`, version `1.6.10` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un état. Le composant fournit son nom. Touches : `Tab`, `Enter` et `Espace`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## Voir aussi

- [États vides dans les composants composites](/fr/guide/smart-components/data/#état-vide)

- [Squelette de chargement](/fr/smart/feedback/skeleton/)
- [Présentation des données](/fr/sets/view/table/)
- Recettes : [« Structure de l’interface d’administration »](/fr/recipes/navigate/admin-frame/), [« Bas de liste »](/fr/recipes/find/list-bottom/), [« Premiers pas »](/fr/recipes/progress/onboarding-checklist/), [« Premier affichage d’une page »](/fr/recipes/progress/first-paint/), [« Rubrique vide et première action »](/fr/recipes/progress/empty-state/), [« Liste d’enregistrements »](/fr/recipes/find/resource-list/) et [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/)
