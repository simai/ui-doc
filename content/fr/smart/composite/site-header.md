---
title: "En-tête de site"
description: "Alignez la marque, la navigation et les outils dans une barre qui se replie en panneau lorsque la place manque."
---

# En-tête de site

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

L’en-tête occupe toute la largeur de son conteneur. Il réunit la marque, les rubriques, les liens et les outils sur une ligne. Quand l’espace se réduit, un bouton ouvre un panneau latéral contenant les rubriques et les liens. Cet en-tête équipe le catalogue d’effets SIMAI, les sites de documentation et le portail.

L’en-tête assure la disposition. Le site fournit le logo, la navigation, la recherche et les commandes de langue, de thème et de couleur dans les emplacements du composant.

## Exemple

:::example {id="smart-components/site-header/overview" label="En-tête de site" preview=sandbox}
:::

## Balisage

Placez la marque dans `brand`, la navigation dans l’emplacement par défaut, les liens dans `actions` et les outils dans `tools`. L’en-tête déplace les éléments existants. La page conserve une seule navigation, avec son état et ses gestionnaires d’événements.

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="Rubriques">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="Thème"></sf-segmented>
</sf-header-site>
```

| Emplacement | Barre déployée | Barre repliée |
|:---|:---|:---|
| `brand` | Au début de la barre | Reste dans la barre |
| Par défaut (`nav`) | Occupe la place après la marque ; `navigation-align="center"` centre la navigation | Rubriques empilées dans le panneau |
| `actions` | À la fin, avant les outils | Sous les rubriques dans le panneau |
| `tools` | À la fin | La recherche, le profil et les autres outils restent dans la barre. La langue (`sf-language`) et le thème (`theme-switch`) rejoignent les paramètres du panneau. |
| `sheet` | Masqué | À la fin du panneau |

- Fournissez un `<nav aria-label>` ou un [menu](/fr/smart/navigation/menu/) avec `orientation="horizontal" collapse="none"`. L’en-tête adapte son `orientation` pour empiler les éléments dans le panneau.
- Placez la recherche, le profil, la langue, le thème (`<sf-segmented theme-switch>`) et la couleur dans `tools`. Une fois la barre repliée, le bouton de menu, la marque, la recherche et le profil restent visibles. La rubrique « Paramètres » du panneau accueille la langue et le thème sur deux lignes distinctes avec leurs commandes d’origine. Placez les liens secondaires dans `actions` pour qu’ils rejoignent le panneau à faible largeur.
- `sheet` accueille des éléments propres au panneau, par exemple l’arborescence de la documentation. La page peut les charger à la réception de `sf-header-site-opened`.

## Variantes

### Seuil de repli

`collapse` fixe la largeur de l’en-tête au-dessous de laquelle il se replie : `sm` (32rem), `md` (44rem), `lg` (60rem, par défaut), `xl` (72rem). `always` impose le panneau à toute largeur ; `none` garde la barre déployée. Même dans une fenêtre large, une petite colonne ou un exemple étroit peut ainsi se replier. Une requête CSS sur le conteneur applique la disposition dès le premier affichage, y compris sans JavaScript.

Avec `auto`, les outils capables de se réduire en icône (`sf-button` avec `shrink="icon"`) rétrécissent d’abord. Les rubriques passent ensuite une à une dans « Plus ». Lorsque même une rubrique et « Plus » ne tiennent plus ensemble, le bouton du panneau apparaît. Avant le chargement du code, `auto` se comporte comme `md`.

:::example {id="smart-components/site-header/collapse" label="Seuil de repli" preview=sandbox}
:::

### Position du bouton de menu

`menu-placement` · par défaut : `inline-start` · [référence](#attributs)

Le bouton de menu et le panneau se trouvent du même côté. Avec `inline-start`, le bouton précède la marque et le panneau s’ouvre depuis le début de la ligne. Avec `inline-end`, le bouton suit les outils et le panneau s’ouvre à l’autre extrémité. Les deux positions s’inversent en écriture de droite à gauche.

:::example {id="smart-components/site-header/menu-placement" label="Bouton de menu en début ou en fin de ligne" preview=sandbox}
:::

### Bouton de menu personnalisé

`data-header-site`, `aria-controls` · [référence](#méthodes)

Une commande extérieure, par exemple « Catalogue » sous l’en-tête, peut ouvrir le panneau. Donnez au bouton `data-header-site="toggle"` et faites pointer `aria-controls` vers l’`id` de l’en-tête. Le bouton bascule le panneau et l’en-tête actualise `aria-expanded`. Pour une commande d’ouverture ou de fermeture seule, utilisez `data-header-site="open"` ou `"close"`.

Tant que le bouton personnalisé est visible hors du panneau, l’en-tête masque son propre bouton de menu.

:::example {id="smart-components/site-header/own-toggle" label="Ouvrir le panneau depuis la page" preview=sandbox}
:::

### Taille et fixation au défilement

`size` définit la taille des commandes : `1` par défaut ou `1/2`. La hauteur de la barre comprend la commande, un espacement `--sf-space-1` au-dessus et au-dessous et une bordure de 1 px. Utilisez la même taille sur les boutons des emplacements. Avec `sticky`, la barre reste en haut de la fenêtre pendant le défilement.

:::example {id="smart-components/site-header/compact" label="Taille et barre fixe" preview=sandbox}
:::

### Navigation centrée

Par défaut, `navigation-align="start"` place la navigation après la marque. Choisissez `center` pour la centrer entre la marque et les outils, comme dans Docara. Elle reste au centre exact tant que les deux côtés tiennent et se décale ensuite juste assez pour éviter un chevauchement. En présence de liens dans `actions`, le centrage s’effectue entre la marque et ces liens. CSS calcule cette disposition dès le premier affichage. Pour obtenir le style Docara, utilisez un [menu](/fr/smart/navigation/menu/) avec `appearance="navigation"`.

:::example {id="smart-components/site-header/center" label="Navigation centrée" preview=sandbox}
:::

## Comportement

### Panneau et événements

Par défaut, le panneau s’ouvre depuis le début de la ligne, devant un voile. Comme le [panneau latéral](/fr/smart/overlays/drawer/) et la [boîte de dialogue modale](/fr/smart/overlays/modal/), il utilise la pile de superposition de SIMAI Framework. Seule la couche supérieure traite Échap et Tab. Le défilement de la page est verrouillé pendant l’ouverture.

Pilotez le panneau avec `open()`, `close({reason})` et `toggle()`. Annulez `sf-header-site-open` pour empêcher l’ouverture. `sf-header-site-close` indique le motif : `close`, `escape`, `outside`, `cancelled` ou `api`.

Dans cet exemple, le site remplit `sheet` avec l’arborescence lors de la première ouverture.

:::example {id="smart-components/site-header/sheet" label="Charger l’arborescence à l’ouverture" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

Le panneau se ferme par son bouton de fermeture, par un clic sur le voile ou un lien du panneau, ou quand la fenêtre dépasse le seuil `collapse`.

### Marges et placement dans la page

La barre reprend les marges de `.container`. Réglez `--sf-container-gutter` une seule fois pour la page. La barre expose `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap`, `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size` et `--sf-site-header-z-index`. L’écart entre outils détermine également l’espacement entre la pastille de couleur et son bouton de réinitialisation.

## Utilisation

### Recherche, langue, thème et menu utilisateur

Placez ces commandes dans `tools`. La recherche et le profil restent dans la barre repliée ; la langue et le thème passent sous la navigation, dans « Paramètres ». L’exemple aligne une icône de [recherche](/fr/smart/composite/search/), le menu de langue, la commande de [thème](/fr/components/tools/theme/) et un [avatar avec menu utilisateur](/fr/smart/content/avatar/). Tous utilisent la taille `1/2` de la barre. Réduisez la largeur de l’exemple pour ouvrir le panneau.

:::example {id="smart-components/site-header/tools" label="Outils de l’en-tête" preview=sandbox}
:::

## Accessibilité

- Le composant rend un `<header>`. Placé hors de `main`, `article`, `aside`, `nav` et `section`, il sert de repère de bannière pour la page.
- Le site fournit le repère `<nav>` et son `aria-label`. L’en-tête conserve ce repère unique.
- Le bouton de menu porte `aria-haspopup="dialog"`, `aria-controls` et `aria-expanded`. Le panneau ouvert est un dialogue nommé par son titre (`label`).
- `Tab` parcourt la marque, la navigation, les liens et les outils. Dans le panneau ouvert, le focus reste à l’intérieur. Sur le bouton de menu, `Enter` ou Espace ouvre le panneau et place le focus sur le lien courant, ou à défaut sur le premier lien. `Escape` ferme le panneau et ramène le focus au bouton.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `collapse` | chaîne | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | Seuil de repli mesuré sur le conteneur : `sm` 32rem, `md` 44rem, `lg` 60rem, `xl` 72rem. `always` utilise toujours le panneau, `none` conserve la barre. En mode `auto`, les outils se réduisent, le menu transfère des rubriques dans « Plus » et le panneau apparaît en dernier recours. Avant le chargement du script, CSS applique le seuil `md` en mode automatique. L’attribut `data-fitted` indique ensuite que la mesure a eu lieu avant le rendu. |
| `fit` | booléen | faux | — | À partir d’un seuil fixe, ajuste les outils (`sf-button shrink="icon"`, `sf-language shrink="code"`), puis déplace des rubriques dans « Plus ». Le panneau prend le relais lorsque plus aucune rubrique ne tient à côté de « Plus ». Sous le seuil, CSS replie la barre dès le premier affichage. `data-fitted` signale la mesure au-dessus du seuil. Sans effet avec `auto`, `always` ou `none`. |
| `menu-placement` | chaîne | `inline-start` | `inline-start`, `inline-end` | Place le bouton et le panneau du même côté, avant la marque ou après les outils. Leur position suit le sens de lecture. |
| `sticky` | booléen | faux | — | Fixe la barre en haut de la fenêtre. À plat au début de la page, elle reçoit une ombre quand le contenu défile dessous (`data-scrolled`). |
| `size` | chaîne | `1` | `1/2`, `1` | Détermine la hauteur de la barre et la taille des boutons de menu et de fermeture. Donnez la même taille aux boutons fournis par la page. |
| `navigation-align` | chaîne | `start` | `start`, `center` | Aligne la navigation après la marque ou au centre de la barre large. En position centrée, elle évite les chevauchements. Une fois la barre repliée, elle rejoint le panneau. |
| `label` | chaîne | — | — | Titre et nom accessible du panneau. Par défaut : « Menu » dans la langue de la page. |
| `menu-label` | chaîne | — | — | Nom du bouton d’ouverture. Par défaut : « Ouvrir le menu » dans la langue de la page. |
| `close-label` | chaîne | — | — | Nom du bouton de fermeture. Par défaut : « Fermer le menu » dans la langue de la page. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne | vide | — | Classes CSS à appliquer à l’élément rendu. |
| `root-style` | chaîne | vide | — | Styles à appliquer à l’élément rendu, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase. Ainsi, `icon-start` correspond à `iconStart`. La propriété de l’attribut `template` se nomme `templateName`.

### Méthodes

| Méthode | Retour | Description |
|:---|:---|:---|
| `open()` | objet | Ouvre le panneau si la barre est repliée et que la page n’annule pas `sf-header-site-open`. |
| `close(args: object)` | objet | Ferme le panneau. La demande est refusée s’il est déjà fermé ou si la page annule `sf-header-site-close`. |
| `toggle()` | objet | Ouvre ou ferme le panneau selon son état. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes suivent le [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements de l’élément de base, consultez le [modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-header-site-open` | objet vide | Émis avant l’ouverture. Annulez-le pour empêcher l’ouverture. |
| `sf-header-site-opened` | objet vide | Émis après l’ouverture. Utilisez-le pour remplir `sheet` à la demande. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Émis avant la fermeture. Le motif distingue le bouton, Échap, un clic sur le voile, une annulation ou un appel API. Suivre un lien ou franchir le seuil produit `api`. |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Émis après la fermeture avec son motif. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-header-site>`, contrat `smart.header-site`, version `1.17.1` |
| Distribution | Version `ui-22467e65a6a9` de SIMAI Framework. |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer. |
| Avant le chargement du code | Le serveur réserve un bloc avec `data-sf-skeleton="block"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Annoncé comme un en-tête de site. Le composant fournit son nom. Tab parcourt le logo, la navigation, les liens et les outils. Entrée ou Espace ouvre le panneau depuis son bouton. Échap le ferme et ramène le focus au bouton. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/header-site` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-header-site` |

## Voir aussi

- [Menu](/fr/smart/navigation/menu/) — rubriques en ligne ou en colonne.
- [Panneau latéral](/fr/smart/overlays/drawer/) — même pile de superposition.
- [En-tête de page](/fr/smart/composite/page-header/) — commandes au-dessus du contenu d’une page d’application.
- Recette : [en-tête de site](/fr/recipes/navigate/site-header/).
