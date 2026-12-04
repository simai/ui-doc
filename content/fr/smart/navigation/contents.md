---
title: "Sommaire"
description: "Affiche les rubriques de la page et suit la lecture au défilement, en colonne, en liste repliable, en repères latéraux ou en barre de liens."
---

# Sommaire

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Le sommaire renvoie aux rubriques d’une même page et indique la rubrique courante au fil du défilement. Ses quatre présentations conviennent à une documentation, une aide, un article long ou un formulaire de réglages. Pour passer à la page voisine, utilisez [Navigation entre pages](/fr/smart/navigation/pager/). Pour parcourir les rubriques du site, utilisez [Menu](/fr/smart/navigation/menu/).

## Exemple

:::example {id="smart-components/contents/overview" label="Colonne" preview=sandbox}
:::

## Balisage

Une seule balise suffit :

```html
<sf-contents target="#article"></sf-contents>
```

Par défaut, le sommaire collecte les titres `h2` et `h3` dans le `<main>` de la page ou, à défaut, dans `<body>`. Pour choisir une autre zone, renseignez son sélecteur CSS dans `target`. Placez le sommaire dans une cellule de grille à côté de l’article ; voir [Hauteur nécessaire pour une colonne fixe au défilement](#hauteur-nécessaire-pour-une-colonne-fixe-au-défilement) pour le balisage de la page.

- `levels` détermine les niveaux de titres inclus : un niveau (`2`) ou une plage (`2-3` par défaut). Les niveaux plus profonds sont en retrait.
- Un titre sans `id` reçoit un identifiant dérivé de son texte. Les titres situés dans `[hidden]` ou `[data-sf-contents-skip]` sont exclus du sommaire.
- `label` donne le titre du sommaire et le nom du repère de navigation. Par défaut, le composant utilise l’équivalent de « Sur cette page » dans la langue de la page.

Pour fournir une liste déjà constituée, utilisez la propriété `items` ou insérez des liens dans l’élément. Voir [Sources des rubriques](#sources-des-rubriques).

## Variantes

`layout` choisit la présentation. Les rubriques et le comportement de navigation restent les mêmes.

| `layout` | Présentation | Usage |
|:---|:---|:---|
| `column` | Titre et liste le long d’une ligne ; un segment marque la rubrique courante. Le sommaire reste visible au défilement. | Documentation et aide sur grand écran. |
| `sheet` | Bouton portant le nom de la rubrique courante et une barre de progression de lecture ; ouvre la liste. | Téléphone ou colonne étroite. |
| `rail` | Un trait par rubrique sur le bord de la page, plus long pour la rubrique courante. Les titres apparaissent au survol ou au focus. | Articles et pages de présentation où le sommaire doit rester discret. |
| `bar` | Barre de liens d’ancrage qui reste visible au défilement. La rubrique courante est soulignée. | Formulaires longs et pages de réglages. |
| `auto` | `column` à partir du seuil `collapse`, `sheet` en dessous. | Documentation sur toutes les largeurs d’écran. |

L’[Exemple](#exemple) en début de page illustre la présentation en colonne.

### Liste repliable

`layout` • valeur par défaut : `auto` • [référence](#attributs)

`layout="sheet"` affiche un bouton avec le titre de la rubrique courante, souligné par la progression de lecture. Le bouton ouvre la liste complète. Choisir une rubrique, appuyer sur `Escape` ou cliquer à l’extérieur la referme.

:::example {id="smart-components/contents/sheet" label="Bouton"}
:::

### Repères latéraux

`layout` • valeur par défaut : `auto` • [référence](#attributs)

`layout="rail"` affiche un trait par rubrique et allonge celui de la rubrique courante. Les noms apparaissent au survol et au focus. Le lecteur d’écran dispose toujours du nom de chaque lien.

:::example {id="smart-components/contents/rail" label="Repères latéraux"}
:::

### Barre de liens d’ancrage

`layout` • valeur par défaut : `auto` • [référence](#attributs)

`layout="bar"` aligne les liens au-dessus des rubriques et souligne le lien courant. La barre reste en haut pendant le défilement. Elle convient aux formulaires dont toutes les rubriques figurent sur la même page.

:::example {id="smart-components/contents/bar" label="Barre de liens d’ancrage"}
:::

Les rubriques qui ne tiennent pas sont déplacées entières, dans l’ordre, dans le menu « Plus (n) » à la fin de la barre. La rubrique courante reste visible, comme dans [Onglets](/fr/smart/navigation/tabs/). Pour faire défiler la barre horizontalement, utilisez `overflow="scroll"`.

:::example {id="smart-components/contents/bar-narrow" label="Barre étroite avec menu Plus»"}
:::

### Adaptation à la largeur

`layout`, `collapse` • [référence](#attributs)

`layout="auto"` (par défaut) affiche une colonne à partir du seuil `collapse` et une liste repliable en dessous. `collapse` accepte les seuils de la grille du Framework : `sm` (32 rem), `md` (44 rem), `lg` (60 rem, par défaut) et `xl` (72 rem). Une règle `@media` applique le bon affichage avant le chargement du script. L’exemple utilise `collapse="sm"` : réduisez la largeur de l’aperçu pour transformer la colonne en bouton.

:::example {id="smart-components/contents/auto" label="Colonne" preview=sandbox}
:::

### Taille

`size` • valeur par défaut : `1/2` • [référence](#attributs)

`size` règle la taille du texte et du bouton en mode repliable : `1/2` (par défaut) ou `1`.

:::example {id="smart-components/contents/sizes" label="Deux tailles"}
:::

### Trait

`line` • valeur par défaut : `own` • [référence](#attributs)

Dans la colonne, les liens suivent une ligne fine et un segment marque la rubrique courante. Avec `own`, le sommaire trace sa ligne. Avec `edge`, il utilise le séparateur du conteneur : placez-le contre celui-ci pour que le repère le recouvre. Avec `none`, seule la couleur distingue la rubrique courante.

:::example {id="smart-components/contents/line" label="Ligne du composant, séparateur du conteneur ou absence de ligne"}
:::

### Rubriques imbriquées

`expand` • valeur par défaut : `all` • [référence](#attributs)

`expand="all"` affiche tous les niveaux. `expand="current"` déploie uniquement la branche en cours de lecture ; les autres sont repliées au premier niveau. Le sommaire d’une page longue reste ainsi facilement accessible. Les repères latéraux et la barre horizontale affichent toujours toutes les rubriques.

:::example {id="smart-components/contents/expand" label="Tous les niveaux ou branche courante"}
:::

## Comportement

### Hauteur nécessaire pour une colonne fixe au défilement

Un élément en position sticky reste dans les limites de son parent. La colonne, les repères latéraux et la barre d’ancrage restent visibles seulement si leur conteneur a la hauteur du contenu voisin. Une cellule de grille s’étire par défaut. `align-items: start` ou `align-self: start` sur la cellule réduit celle-ci à la hauteur du sommaire, qui défile alors avec la page.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* sans align-items: start: aside s’étire à la hauteur de l’article */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

Dans une ligne `flex`, conservez `align-self: stretch` sur `aside`. La colonne s’arrête à `--sf-contents-inset-block-start` du haut de la fenêtre (`--sf-space-1` par défaut). Une page avec un en-tête fixe y indique la hauteur de celui-ci. `sticky="false"` désactive le positionnement sticky.

### Sources des rubriques

Le sommaire utilise la première source disponible dans cet ordre :

1. `items` est une liste de `[{id, text, level?}]` fournie par le serveur, par exemple par Docara. Passez-la par propriété ou dans un bloc JSON enfant. `level` indique le niveau du titre, `2` par défaut.
2. Les liens enfants `<a href="#id">texte</a>` peuvent préciser `data-level="3"` (ou `aria-level`) pour un niveau plus profond. Le composant les lit une fois et affiche la liste.
3. À défaut, le composant collecte les titres de `target` dans la plage `levels`.

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "Introduction", "level": 2},
    {"id": "cdn", "text": "Avec CDN", "level": 3}
  ]}</script>
</sf-contents>
```

Le sommaire contient des liens ordinaires (`<a href="#intro">`). Sans script, le navigateur les suit jusqu’à la rubrique. Le serveur utilise le rendu initial du composant (`static/default/*.html`) : la balise, le bloc de données et la liste marquée `data-sf-static`.

### Rubrique courante

La rubrique courante est la dernière dont le haut a atteint ou dépassé le haut de la zone de défilement. En fin de défilement, c’est la dernière rubrique visible. Le seuil tient compte de `scroll-padding-top` : une page à en-tête fixe définit `html { scroll-padding-top: … }` pour aligner la navigation et le repère. Si les rubriques sont dans un panneau défilant, le sommaire suit leur ancêtre défilant le plus proche, comme dans ces exemples.

- Le lien de la rubrique courante porte `aria-current="location"`.
- La propriété `current` contient son `id`.
- `sf-contents-change` signale un changement de rubrique par défilement ou activation d’un lien et fournit `detail: {id, previous}`. Aucune notification n’est émise lors de la détermination initiale.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

Dans cet exemple, les rubriques défilent dans un panneau. La ligne située dessous utilise `sf-contents-change` pour consigner les rubriques consultées, comme le ferait un outil de mesure d’audience.

:::example {id="smart-components/contents/change" label="Changement de rubrique" preview=sandbox log="sf-contents-change" log_open=false}
:::

### Navigation et adresse de la rubrique

Le lien fait défiler la page jusqu’à la rubrique et y place le focus. Si le titre n’a pas de `tabindex`, le composant lui ajoute `tabindex="-1"`. Le défilement est fluide sauf si la réduction des animations est activée. Avec `hash` (par défaut), le sommaire ajoute `#id` à l’adresse via `history.replaceState` sans allonger l’historique. En mode de suivi du défilement, la rubrique atteinte inscrit aussi son `id`. Avec `hash="false"`, l’adresse reste intacte, comme dans ces exemples. Un clic assorti d’une touche de modification conserve le comportement natif du navigateur.

### Actions

- `refresh()` collecte de nouveau les titres lorsque le contenu de la page a changé après le premier rendu.
- `toggle()` ouvre ou ferme la liste repliable. L’action est refusée dans les autres présentations.

### Apparence

| Variable | Effet | Par défaut |
|:---|:---|:---|
| `--sf-contents-color` | Couleur des liens | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | Lien courant, repère, trait ou soulignement et progression de lecture | `--sf-primary` |
| `--sf-contents-line-color` | Ligne verticale, bord de la barre d’ancrage et fond de la progression | `--sf-outline-variant` |
| `--sf-contents-background-color` | Fond de la barre d’ancrage et de la liste ouverte | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | Retrait des niveaux imbriqués | `--sf-space-1/2` |
| `--sf-contents-gap` | Espacement entre les liens | `0` (colonne), `--sf-space-1/2` (repères), `--sf-space-1/4` (barre d’ancrage) |
| `--sf-contents-inset-block-start` | Distance d’arrêt de la colonne, des repères et de la barre sous le haut de la fenêtre | `--sf-space-1` |
| `--sf-contents-z-index` | Ordre de superposition de la barre et de la liste ouverte | `--sf-z-index-5` |

## Accessibilité

- Le composant rend un `<nav>` nommé par `label`, qui constitue le repère de navigation. Évitez de l’imbriquer dans un second `<nav>`.
- `Tab` parcourt chaque lien. Le lien courant porte `aria-current="location"`.
- Le bouton de la liste repliable annonce « titre : rubrique » et expose `aria-expanded`. `Enter` ou `Espace` ouvre la liste. `Escape` la ferme et ramène le focus sur le bouton. Un clic à l’extérieur ou le choix d’une rubrique la ferme également.
- Les noms des repères latéraux apparaissent au survol et au focus et restent accessibles aux lecteurs d’écran.
- L’indicateur de progression de lecture est décoratif et masqué aux technologies d’assistance.
- Le focus passe à la rubrique choisie, de sorte que `Tab` poursuit la navigation dans son contenu.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `layout` | chaîne de caractères | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | `column` affiche une liste latérale avec un repère courant ; `sheet` affiche un bouton, la progression de lecture et une liste à ouvrir ; `rail` affiche des repères nommés au survol, au focus ou au toucher ; `bar` affiche une barre d’ancrage fixe au défilement et un menu « Plus (n) ». En mode `auto`, une règle CSS affiche la colonne au-dessus du seuil et le bouton en dessous, dès le premier rendu. Sous `md` (44 rem), la liste du mode `sheet` s’ouvre en bas de l’écran. Pour un sommaire affiché une seule fois en début d’article sur téléphone, utilisez une colonne avec `sticky="false"`. L’ancienne valeur `compact` est interprétée comme `sheet` jusqu’au 1er janvier 2027 et signalée dans SF.deprecations. |
| `collapse` | chaîne de caractères | `lg` | `sm`, `md`, `lg`, `xl` | En mode `auto`, seuil sous lequel la colonne devient une liste repliable : `sm` (32 rem), `md` (44 rem), `lg` (60 rem) ou `xl` (72 rem). |
| `target` | chaîne de caractères | vide | — | Sélecteur CSS de la zone où chercher les titres en l’absence de `items`. Par défaut, utilise `main` puis `body`. Attribue un identifiant aux titres sans `id`. |
| `levels` | chaîne de caractères | `2-3` | — | Un niveau de titre (`2`) ou une plage (`2-3`). Les titres de niveau plus profond sont en retrait. |
| `size` | chaîne de caractères | `1/2` | `1/2`, `1` | Taille du texte et des commandes de la liste repliable. |
| `sticky` | oui/non | oui | — | Maintient chaque présentation visible au défilement avec `position: sticky` et un décalage défini par --sf-contents-inset-block-start. Le bouton de la liste repliable utilise le fond opaque de la page. |
| `line` | chaîne de caractères | `own` | `own`, `edge`, `none` | Ligne de la colonne ou de la barre : `own` trace une ligne de 1 px ; `edge` place le repère de 2 px sur le séparateur du parent (bord de début pour la colonne, bord inférieur pour la barre). Placez le composant en premier enfant, contre la bordure ou l’ombre intérieure du parent. `none` distingue le lien courant uniquement par la couleur et la graisse du texte. --sf-contents-inset-inline règle la distance entre le texte et la ligne. |
| `expand` | chaîne de caractères | `all` | `all`, `current` | `all` (par défaut) affiche tous les niveaux. `current` déplie uniquement la branche de la rubrique courante dans la colonne ou la liste repliable. Les repères latéraux et la barre montrent toujours tous les liens. |
| `overflow` | chaîne de caractères | `more` | `more`, `scroll` | En mode `bar`, `more` (par défaut) range les liens excédentaires dans le menu « Plus (n) », dans leur ordre, et conserve le lien courant dans la barre, comme sf-tabs. `scroll` fait défiler la barre horizontalement sans barre de défilement visible. |
| `hash` | chaîne de caractères | `choose` | `choose`, `scroll`, `false` | Mise à jour de l’adresse via `history.replaceState`, sans ajouter d’entrée à l’historique : `choose` (par défaut) écrit le fragment lors d’un clic, `scroll` le met aussi à jour au défilement, `false` conserve l’adresse. `true` et un attribut vide équivalent à `choose`. |
| `label` | chaîne de caractères | — | — | Titre visible et nom accessible de la navigation. Par défaut, le composant utilise la traduction de « Sur cette page ». |
| `heading-level` | entier | `2` | de 2 à 6 | Niveau du titre du sommaire dans la colonne (`role="heading"`, `aria-level`). Le titre nomme la navigation dans tous les modes. |
| `items` | liste | `[]` | par exemple `[{"id":"intro","text":"Introduction","level":2},{"id":"cdn","text":"Avec CDN","level":3,"count":2,"status":"error"}]` | Liste fournie par le serveur : `[{id, text, level?, count?, status?}]`. Le composant suit alors les éléments portant ces identifiants sans collecter les titres. `level` vaut 2 par défaut. Un `count` positif et un `status` (`error`, `warning`, `success`) ajoutent un badge à la taille du texte (sf-badge avec `line="text"`) et complètent le nom, par exemple « Contacts : 2 erreurs ». L’ouverture d’une rubrique en erreur place le focus sur le premier champ invalide. Sur des liens enfants, utilisez `data-count` et `data-status`. |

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
| `refresh()` | objet | Collecte de nouveau les titres après une modification du contenu. |
| `toggle()` | objet | Ouvre ou ferme la liste en mode `sheet`. Les autres modes refusent l’action avec le motif historique `not-compact`. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | Un défilement ou une sélection a changé la rubrique courante. Cette notification est émise comme `sf-contents-change` après la détermination initiale. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-contents>`, contrat `smart.contents`, version `1.9.0` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Repère de navigation nommé par le composant. `Tab` parcourt les liens. `Enter` suit le lien puis place le focus sur la rubrique. Entrée ou Espace ouvre la liste repliable ; Échap la ferme et redonne le focus au bouton. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/contents` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-contents` |

## Voir aussi

- [Navigation entre pages](/fr/smart/navigation/pager/) — passer à une page voisine.
- [Menu](/fr/smart/navigation/menu/) — parcourir les rubriques du site.
- [Onglets](/fr/smart/navigation/tabs/) — afficher différents panneaux au même emplacement.
