---
title: "Menu"
description: "Construisez la navigation d’un site à partir de données ou d’une liste de liens, en colonne à branches dépliables ou en barre à panneaux."
---

# Menu

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

Le menu permet de parcourir un site, une rubrique ou un espace personnel. Il affiche les sous-rubriques, indique la page active et permet d’ouvrir ou de fermer les branches. Fournissez des données ou une liste de liens imbriqués. Placez-le dans un en-tête, une barre latérale ou un sommaire. Pour agir sur un objet, utilisez [Menu contextuel](/fr/smart/navigation/context-menu/). Dans une application d’administration, utilisez [Menu d’administration](/fr/sets/admin/admin-menu/).

Équivalent CSS pour un balisage statique sans JavaScript : [Menu](/fr/components/navigation/menu/).

## Exemple

:::example {id="smart-components/menu/overview" label="Barre de navigation avec un trait sous la rubrique active et les rubriques en excédent dans « Plus »»"}
:::

Le menu indique la page affichée. Sur un site, suivre un lien charge la page et actualise cette indication. Les exemples interceptent la navigation et déplacent eux-mêmes le repère, comme dans [Navigation et événements](#navigation-et-événements).

## Balisage

`items` définit les entrées sous forme de tableau `{id, label, href, icon, badge, current, disabled, open, children}`. Passez le tableau à la propriété ou sa représentation JSON à l’attribut. `children` contient les enfants d’une branche. `label` donne un nom à la navigation (`aria-label` de son `<nav>`).

```html
<sf-menu label="Rubriques" items='[{"id":"about","label":"À propos","href":"/about/"}]'></sf-menu>
```

En l’absence de `items`, le menu lit la liste imbriquée `<ul><li><a>` placée dans son contenu. Les liens imbriqués dans `<sf-menu>` fonctionnent sans scripts. Le composant ajoute le dépliage des branches et la navigation au clavier. Placez `aria-current="page"` sur le lien de la page active.

:::example {id="smart-components/menu/markup" label="Menu construit à partir de liens, avec « Contacts » comme page active»"}
:::

## Variantes

### Ligne

`orientation="horizontal"` aligne le premier niveau sur une ligne. Les panneaux des branches s’ouvrent dessous, puis sur le côté aux niveaux suivants. Si la place manque, un bouton « Menu » ouvre les mêmes liens en colonne. `collapse` accepte `auto`, `always`, `narrow` ou `none`. Avec `overflow="more"`, les dernières entrées passent dans « Plus ». La souris ouvre les branches au survol (`open-on="hover"` par défaut) ou uniquement au clic (`open-on="click"`). Sur écran tactile et au clavier, utilisez le chevron.

Sur téléphone, la barre se trouve dans [l’en-tête du site](/fr/smart/composite/site-header/) `sf-header-site`. L’en-tête place les rubriques dans un volet coulissant et le menu y devient une arborescence (voir [Téléphone](#téléphone)). Dans ces exemples, `collapse="md"` est donc défini sur l’en-tête, et `collapse="none"` sur le menu. C’est l’en-tête qui se replie. Le maintien de la barre horizontale sur écran étroit n’est actuellement pas pris en charge.

Le deuxième niveau s’ouvre sous la rubrique, les troisième et quatrième sur le côté. Près du bord de la fenêtre, le sens d’ouverture s’inverse. Un trait de 2 px de la couleur principale sur le bord gauche du panneau et un libellé en gras indiquent le chemin actif. Le chevron › signale la présence de sous-rubriques. L’exemple appelle `open(id)` pour afficher d’emblée les panneaux.

:::example {id="smart-components/menu/horizontal" label="Panneaux du catalogue sous la barre, puis sur le côté"}
:::

### Méga-menu

`region` sur une entrée de premier niveau de la barre • [référence](#attributs)

Une grande rubrique peut ouvrir un méga-menu sur toute la largeur de l’en-tête. Une entrée avec `region: "nom"` présente le contenu de `<template slot="region-nom">` défini dans le menu. Sans ce modèle, chaque sous-rubrique forme une colonne avec son titre et ses pages. Les sous-rubriques sans enfants occupent une ligne en bas. Le chevron ouvre le méga-menu comme une branche. À la souris, le délai de survol est de 0,5 s.

:::example {id="smart-components/menu/mega" label="Méga-menu du catalogue avec une colonne par sous-rubrique"}
:::

### Navigation en colonne

`bordered`, `search` • [référence](#attributs)

Sans `orientation="horizontal"`, `appearance="navigation"` présente jusqu’à quatre niveaux en colonne. Chaque niveau ajoute un retrait. Le chemin vers la page active est ouvert et son fond est coloré. `bordered` encadre la colonne. Si la branche active est repliée, un trait de 2 px de la couleur principale sur la bordure indique sa position. `search` ajoute un champ de recherche au-dessus de la colonne.

:::example {id="smart-components/menu/column" label="Colonne encadrée avec recherche et quatre niveaux"}
:::

### Interface d’administration simple

Pour un espace personnel ou d’administration, utilisez la même colonne sur deux niveaux avec des icônes au premier et une densité compacte (`data-sf-density="compact"` sur le conteneur). Les entrées du deuxième niveau s’alignent sur les libellés du premier. Les titres de groupes gardent la même taille avec une couleur atténuée.

:::example {id="smart-components/menu/admin" label="Deux niveaux compacts et des icônes au premier niveau"}
:::

### Téléphone

Sur téléphone, [l’en-tête du site](/fr/smart/composite/site-header/) `sf-header-site` déplace les rubriques dans un volet coulissant. Le menu y devient une arborescence où le chemin vers la page active est déjà déplié. Appuyez sur « Menu » pour l’essayer.

Les lignes du volet mesurent 44 px de haut pour faciliter l’utilisation tactile. Les branches menant à la page active s’ouvrent automatiquement.

:::example {id="smart-components/menu/phone" label="En-tête du site sur téléphone avec menu dans un volet coulissant"}
:::

### Arborescence de documentation

`appearance="documentation-tree"` affiche une arborescence sans bordure, avec un retrait par niveau, comme un sommaire de documentation.

:::example {id="smart-components/menu/documentation-tree" label="Arborescence de documentation"}
:::

### Barre d’icônes

`appearance="rail"` affiche uniquement les icônes du premier niveau. Le texte reste dans le nom accessible du lien et les branches restent fermées.

:::example {id="smart-components/menu/rail" label="Barre d’icônes"}
:::

### Navigation dans l’en-tête

`appearance="navigation"` est le style utilisé dans ces exemples. Les lignes n’ont ni cadre ni fond au repos. Un fond léger apparaît au survol et la page active a un fond de la couleur principale et un libellé en gras. La hauteur, l’espacement, la police et l’arrondi sont ceux d’une ligne de menu. Le focus utilise l’anneau commun. Comme `default`, ce style accepte une barre ou une colonne selon `orientation` et conserve branches, panneaux, bouton « Menu » et navigation au clavier.

Dans la barre, la rubrique contenant la page active a un libellé en gras et un trait de 2 px sur le bord inférieur de l’en-tête (`indicator="line"` par défaut). Avec un en-tête sans bordure inférieure, par exemple transparent ou sur une photo, `indicator="fill"` remplace le trait par un fond. Une rubrique simplement ouverte reçoit un fond gris.

:::example {id="smart-components/menu/navigation" label="Indication de la rubrique active par un trait ou par un fond"}
:::

| État | Fond |
|:---|:---|
| au repos | transparent |
| survol | `--sf-surface-state-hover` (4 %) |
| appui | `--sf-surface-state-active` (12 %) |
| branche ouverte dans la barre | `--sf-surface-state-select` (8 %) |
| page active | `--sf-primary-container-active` (couleur principale à 20 % dans le thème clair et 32 % dans le thème sombre) |

Le fond de la page active reste identique au survol. En mode de couleurs forcées, une bordure l’identifie. Les lignes sont espacées de `--sf-space-1/4`, sauf si `--sf-menu-gap` définit une autre valeur.

### Groupes de rubriques

`group`, `collapsible` et `open` dans les entrées de `items` • [référence](#attributs)

La navigation latérale d’une fiche de site, d’un enregistrement ou de réglages peut comporter des groupes titrés. Une entrée de premier niveau avec `group: true` représente un groupe. Ses entrées figurent dans `items` ou `children`. Elles gardent l’alignement des entrées de premier niveau. Le titre du groupe fait la hauteur d’une ligne et reprend sa police et son alignement dans une couleur atténuée.

Un groupe est ouvert sauf si `open: false` est défini. Avec `collapsible: true`, son titre devient un bouton. `Enter` et `Espace` replient et déplient le groupe, ce qui déclenche `sf-menu-toggle` avec le `id` du groupe. Sans `collapsible`, le groupe reste ouvert. Celui qui contient la rubrique active s’ouvre automatiquement. Dans le balisage, placez `data-group` sur `<li>` pour créer un groupe et ajoutez `data-collapsible` pour le rendre repliable.

Dans la barre (`orientation="horizontal"`) et la barre d’icônes, les entrées du groupe apparaissent directement à sa place, sans titre.

:::example {id="smart-components/menu/groups" label="Deux groupes" preview=sandbox log_console=true log_open=false}
:::

### Indicateur d’état et compteur

`status` et `count` dans les entrées de `items` • [référence](#attributs)

`status` ajoute un point coloré en fin de ligne avec `success`, `warning`, `error`, `info` ou `neutral`. Le lecteur d’écran annonce son état avec le libellé : normal, attention, erreur, nouveauté ou absence de données. `count` ajoute un compteur après le libellé, équivalent à un `badge` numérique. Au-delà de 99, il affiche `99+`. Zéro est masqué. Si les deux sont présents, le point précède le compteur.

:::example {id="smart-components/menu/status" label="Cinq indicateurs d’état"}
:::

## États

### Entrée active

`current` indique le `id` de l’entrée active. Son lien reçoit `aria-current="page"`. `current-from-location` identifie cette entrée à partir de l’adresse de la page.

Les entrées du chemin actif ont un libellé de graisse moyenne. Dans la barre, la rubrique de premier niveau est soulignée d’un trait de 2 px de la couleur principale sur le bord inférieur de l’en-tête (`indicator="line"` par défaut) ou reçoit un fond (`indicator="fill"`, pour un en-tête sans bordure). Dans une colonne encadrée (`bordered`) et dans les panneaux, un trait de 2 px marque la bordure de chaque entrée du chemin. `search` affiche le champ de recherche au-dessus de la colonne.

:::example {id="smart-components/menu/state-current" label="Entrée active « Ordinateurs portables »»"}
:::

Le menu indique la page affichée. Sur un site, suivre un lien charge la page et actualise cette indication. Les exemples interceptent la navigation et déplacent eux-mêmes le repère, comme dans [Navigation et événements](#navigation-et-événements).

### Élément désactivé

`disabled: true` désactive une entrée.

:::example {id="smart-components/menu/state-disabled" label="Élément désactivé"}
:::

## Comportement

### Données d’une source

`data-sf-source` • `data-sf-fields`

Avec l’attribut `data-sf-source`, le menu lit lui-même ses entrées depuis une source sur le serveur. Tant qu’elles sont en cours de chargement, une ligne avec un spinner « Chargement du menu » et `aria-busy` occupe la place du menu ; pour un menu replié en bouton, cette ligne se trouve dans le panneau du bouton. Si la lecture échoue : « Impossible de charger le menu » avec « Réessayer », « Accès refusé » ou la phrase du serveur. Sans source, le réglage `loading` et la méthode `loadFailed()` activent la même chose. Pour en savoir plus, voir [Données de la page](/fr/guide/smart-components/data/#données-de-la-page-data-sf-source).

```html
<sf-menu label="Sections" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### Navigation et événements

Avant de suivre un lien, le menu émet `sf-menu-navigate` avec `id`, `href` et `item`. `preventDefault()` annule la navigation du navigateur pour permettre à l’application d’afficher elle-même la page. Le clic avec une touche de modification ou avec le bouton central ne déclenche pas cet événement. `sf-menu-toggle` signale l’ouverture ou la fermeture d’une branche.

:::example {id="smart-components/menu/navigate" label="Le clic déplace le repère de page active" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### Commande des branches

`open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)` et `closeAll()` pilotent les branches par code. Pour ouvrir, fermer ou basculer une branche, vous pouvez aussi passer un objet : `open({id})`. Le résultat vaut `{outcome: 'applied'}` si l’état a changé, sinon `{outcome: 'refused', reason}` avec une raison : `unknown` si la branche est introuvable, `compact` si la barre d’icônes (`rail`) empêche son ouverture, `disabled` si l’entrée est désactivée, `already` si l’état est déjà atteint et `fixed` si un groupe sans `collapsible` ne peut pas se replier.

## Accessibilité

- Le menu est un `<nav>` dont le nom provient de `label`. Il contient de vrais liens et chaque branche a un bouton avec `aria-expanded` et `aria-controls`. Si une branche mène aussi à une page, son lien et son bouton se côtoient dans la barre.
- `Tab` parcourt les liens et les boutons dans l’ordre. `Enter` et `Space` ouvrent et ferment une branche. `Escape` ferme le panneau ouvert le plus profond et rend le focus à son bouton. En colonne, aucun panneau ne s’ouvre : `Escape` reste à la disposition de la page et ne replie pas les groupes.
- Le composant suit le modèle de navigation WAI-ARIA. Il n’emploie pas le rôle `menu` des menus applicatifs.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `loading` | oui/non | non | — | Première lecture en cours : à la place d’un menu vide, une seule ligne avec un spinner et « Chargement du menu » (sf-empty-state processing inline, `loading-text`), avec `aria-busy`. `items` et `load-failed` y mettent fin ; la source sf.data (`data-sf-source`) la pose elle-même. Quand le menu est replié en bouton, la ligne se trouve dans le panneau que le bouton ouvre. |
| `orientation` | chaîne de caractères | `vertical` | `vertical`, `horizontal` | vertical : colonne où les branches se déplient sur place. horizontal : barre de premier niveau avec panneaux en dessous, puis sur le côté, positionnés par le Framework. |
| `appearance` | chaîne de caractères | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default` affiche le menu du site comme une navigation, avec des lignes sans bordure et la page courante marquée par un fond en colonne ou un trait de 2 px en en-tête. `documentation-tree` est un arbre sans bordures, avec un retrait par niveau. `rail` désigne l’ancien nom de `first-level="rail"`, accepté jusqu’au 1er janvier 2027. Il affiche les icônes du premier niveau, avec leurs noms en infobulle, et ouvre les branches dans des panneaux flottants. `SF.deprecations` l’enregistre sous `value-menu-appearance-rail-to-first-level`. `navigation` affiche les sections de l’en-tête en ligne ou en colonne, selon `orientation`, sans bordure ni fond au repos, avec un fond au survol et un repère sur la page courante. `framed` conserve l’ancien style par défaut, avec une bordure de 1 px sur chaque ligne et sans repère de page courante. Il reste accepté jusqu’au 1er janvier 2027. La classe `sf-menu--framed` est enregistrée sous `class-c238-menu-default-navigation`. L’ancienne valeur `compact` reste un alias de `rail` jusqu’au 1er janvier 2027 et est enregistrée sous `value-menu-appearance-compact-to-rail`. Désormais, `compact` désigne uniquement la densité. |
| `first-level` | chaîne de caractères | `expanded` | `expanded`, `overlay`, `rail` | Contrôle le premier niveau sur ordinateur. `expanded` affiche les noms et icônes dans le flux normal. `overlay` affiche une barre d’icônes. Après 300 ms de survol ou dès l’arrivée du focus clavier, le premier niveau se déploie au-dessus du contenu, dans la couche supérieure. Il se referme 150 ms après la sortie du pointeur. `rail` affiche uniquement les icônes, leurs noms et compteurs en infobulle et le deuxième niveau dans des panneaux flottants. Sur tablette, de md à xl, `adapt="auto"` remplace `expanded` par `overlay` (R10). Sur téléphone, un menu vertical s’ouvre dans un panneau coulissant via le bouton « Menu », sauf avec `collapse="none"` (R11). Sur écran tactile, `overlay` se comporte comme `rail` (R14). `data-first-level` indique le mode affiché (`expanded`, `overlay`, `rail` ou `drawer`) et `data-resolved` donne les règles qui l’ont modifié. |
| `panels` | chaîne de caractères | `one` | `one`, `two` | `one` réunit les deux premiers niveaux dans un panneau. `two` est réservé au menu d’administration `sf-admin-menu`. Dans `sf-menu`, cette valeur se comporte comme `one` (R1). |
| `branches` | chaîne de caractères | `inline` | `inline`, `flyout`, `drill` | Dans un menu à panneau unique, détermine comment le deuxième niveau et les suivants s’ouvrent. `inline` ouvre les branches sur place, à la manière d’un accordéon. `flyout` ouvre un panneau latéral à côté de l’entrée racine, uniquement pour la barre d’icônes étroite (R7). Il devient `inline` en modes `expanded` et `overlay` (R8). `drill` entre dans la branche et ajoute une ligne « Retour ». Sur téléphone, `flyout` devient `drill` (R12). Le menu horizontal ignore cet attribut (R6). |
| `side` | chaîne de caractères | `start` | `start`, `end` | Bord logique de la page sur lequel se place le menu vertical. Il s’inverse dans les écritures de droite à gauche. Les superpositions et panneaux flottants s’ouvrent vers l’intérieur de la page, tandis que le panneau sur téléphone coulisse depuis ce bord. La valeur apparaît dans `data-side`. Le menu horizontal l’ignore (R6). |
| `adapt` | chaîne de caractères | `auto` | `auto`, `none` | `auto` affiche `expanded` sous la forme `overlay` sur tablette, de md à xl, pour laisser de la place au contenu (R10). `none` garde le mode configuré jusqu’à la disposition pour téléphone. La règle du téléphone (R11) s’applique dans les deux cas. |
| `remember` | chaîne de caractères | vide | — | Nom utilisé pour enregistrer l’état du raccourci Cmd/Ctrl+B et du bouton d’épinglage. La clé SF.Preferences est `sf-menu/<remember>` avec pour valeur `{v: 1, collapsed, from}`. L’état est relu avant le premier affichage. Il est écarté si `from` diffère de `first-level`. Sans nom, le raccourci fonctionne sans mémoriser l’état. |
| `current-from-location` | oui/non | non | — | Sans `current`, l’entrée dont le lien mène à la page est active. Un lien d’ancre (`#adresse`) est actif lorsque sa section est affichée. Les déplacements dans l’historique sont pris en compte. |
| `collapse` | chaîne de caractères | `auto` | `auto`, `always`, `narrow`, `none` | `auto` transforme la barre en bouton lorsque la place manque (avec `overflow="collapse"`, valeur par défaut). Il ouvre les mêmes liens en colonne ; la barre revient dès que la place le permet. `always` affiche le bouton dans les deux orientations. `narrow` l’affiche sous le seuil `md` sur téléphone ; il reprend alors le libellé et l’icône de l’entrée active. `none` désactive le repli. |
| `overflow` | chaîne de caractères | `collapse` | `more`, `collapse`, `none` | Lorsque le premier niveau déborde, les valeurs correspondent à celles d’overflow dans sf-tabs lorsque le sens est identique. more déplace les dernières entrées dans « Plus » (more-label), en conservant la rubrique active tant qu’elle tient à côté. Si aucune entrée ne tient, « Plus » est annoncé comme « Menu » (toggle-label). collapse, valeur par défaut, utilise « Plus » au-dessus de md et le bouton « Menu » sous md sur téléphone (collapse auto). none conserve la barre entière. sf-menu-overflow indique les entrées déplacées. |
| `more-label` | chaîne de caractères | — | — | Libellé de la branche « Plus » quand `overflow="more"` est actif. Par défaut, il dépend de la langue de la page. |
| `keep-current` | oui/non | oui | — | Avec `overflow="more"` ou avec la barre par défaut au-dessus de `md`, la rubrique active reste à côté de « Plus » tant que possible et prend la place de la dernière rubrique visible. Avec `false`, elle rejoint « Plus » dans son ordre normal. La branche reçoit alors le repère actif et son nom annonce qu’elle contient la page active. |
| `open-on` | chaîne de caractères | `hover` | `click`, `hover` | `hover` (par défaut) ouvre une branche après 300 ms de survol, ou 500 ms pour le méga-menu. Elle se ferme 500 ms après que la souris a quitté la branche et son panneau. `click` exige un clic. Au toucher, au stylet et au clavier, on utilise toujours le chevron. Une rubrique menant à une page comporte un lien sur son nom et un bouton « &lt;rubrique&gt; : sous-rubriques » à côté. |
| `indicator` | chaîne de caractères | `line` | `line`, `fill` | Indication de la rubrique de premier niveau active ou contenant la page active : `line` (par défaut) souligne toute l’entrée d’un trait de 2 px de la couleur principale le long du bord inférieur de l’en-tête, comme pour des onglets (`sf-header-site` fournit cette bordure), avec un libellé en gras. `fill` utilise un fond pour les en-têtes sans bordure, transparents ou sur une photo. Une rubrique simplement ouverte prend le fond neutre de sélection. |
| `label` | chaîne de caractères | vide | — | Nom de la navigation (aria-label de son `<nav>`). À défaut, la valeur provient de l’aria-label du composant ou du `<nav>` qu’il contient. |
| `toggle-label` | chaîne de caractères | — | — | Libellé du bouton du menu replié. Le libellé par défaut dépend de la langue de la page. |
| `sticky` | oui/non | non | — | Garde le menu visible pendant le défilement de la page. Un menu plus haut que la fenêtre défile indépendamment. Utile pour une navigation latérale sur une longue page. |
| `bordered` | oui/non | non | — | Encadre la colonne d’une bordure fine de couleur `outline-variant` avec le rayon de la surface et un quart de pas d’espacement intérieur. Un trait de 2 px de la couleur principale au début de la branche repliée et un libellé en gras indiquent le chemin actif. Sans bordure, seul le libellé le marque. Sans effet dans la barre : ses panneaux affichent toujours le trait. |
| `search` | oui/non | non | — | Ajoute un champ de recherche au-dessus de la colonne. Il est désactivé par défaut, quel que soit le nombre d’entrées. Il filtre les libellés et les titres de groupe à la saisie, sans distinction de casse et en assimilant la lettre russe io à ie. Les parents des résultats restent ouverts, leurs enfants restent repliés et un titre correspondant conserve son groupe. Les mots trouvés sont surlignés (`::highlight(sf-menu-match)`, `--sf-mark`). Flèche bas passe du champ aux résultats. Les flèches les parcourent et Flèche haut sur le premier revient au champ. Échap efface le champ ou y revient depuis les résultats. Une région active polie annonce le nombre de résultats ou leur absence. Lorsque l’application fixe la hauteur du menu, les résultats défilent sous le champ fixe. Sans effet dans la barre. |
| `search-placeholder` | chaîne de caractères | — | — | Texte indicatif et nom accessible du champ de recherche. Par défaut, ils dépendent de la langue de la page. |
| `current` | chaîne de caractères | vide | — | Identifiant de l’entrée active. Avec `current-from-location`, l’adresse de la page détermine l’entrée active. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `items` | liste d’objets | `[]` | par exemple `[{"id":"about","label":"À propos","href":"/about/"},{"id":"catalog","label":"Catalogue","children":[{"id":"solutions","label":"Solutions","href":"/catalog/solutions/"}]},{"id":"contacts","label":"Contacts","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"Site","group":true,"items":[{"id":"address","label":"Adresse","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"Code","href":"#code","icon":"code"}]},{"id":"data","label":"Données","group":true,"collapsible":true,"items":[{"id":"tables","label":"Tableaux","href":"#tables","count":12}]}]` | Entrées `[{id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?}]` et groupes de premier niveau `{group: true, label, collapsible?, open?, items}`. Passez un tableau à la propriété ou le même tableau en JSON à l’attribut. Sans `items`, le composant lit les `<ul><li><a>` imbriqués dans son contenu (`data-group`, `data-collapsible` et `data-status` sur `<li>`). |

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
| `open(args: object\|string)` | objet | Ouvre la branche indiquée. Dans la barre, ferme les panneaux autres que ses ancêtres. Chaque branche modifiée émet `sf-menu-toggle`. `applied` signale la réussite ; un refus indique la raison. |
| `close(args: object\|string)` | objet | Ferme la branche indiquée et, dans la barre, les panneaux qu’elle contient. `applied` signale la réussite ; un refus indique la raison. |
| `toggle(args: object\|string)` | objet | Ouvre une branche fermée ou ferme une branche ouverte. `applied` signale la réussite ; un refus indique la raison. |
| `closeAll()` | objet | Ferme les panneaux ouverts de la barre et le volet du menu replié. Les groupes en colonne conservent leur état. Renvoie applied si un panneau a été fermé, sinon refused avec la raison already. |
| `isOpen(id: string)` | oui/non | Indique si la branche est ouverte. |
| `loadFailed(args: object)` | objet | La première lecture a échoué et il n’y a rien à montrer : à la place d’un menu vide, une seule ligne d’erreur, comme pour sf-search (sf-empty-state inline). `error` : source indisponible, « Impossible de charger le menu » et « Réessayer », qui envoie `retry` ; `no-access` : accès refusé ; `refused` : phrase de l’hôte (`text`), rien à cliquer. Les `items` suivants l’effacent. La source sf.data (`data-sf-source`) l’appelle elle-même. |
| `toggleCollapsed()` | objet | Effectue la même action que Cmd/Ctrl+B. Bascule entre `expanded` et `rail`, ou épingle `overlay` déployé dans le flux, puis le libère à nouveau. Mémorise l’état sous `remember`. Renvoie `applied` ou refuse avec `drawer` pour le panneau de téléphone, `row` pour le menu horizontal ou `fixed` pour l’arbre de documentation. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | Un lien vers une page du site a été activé dans l’onglet courant. L’événement contient id, href et item. Annulez-le pour gérer le changement de page dans l’application. Ouvrir un nouvel onglet ou une nouvelle fenêtre ne le déclenche pas. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | Une branche s’est ouverte ou fermée. Donne son `id` et son `item` (`null` pour le panneau ouvert par le bouton d’un menu replié), `open` et `source`. `user` correspond à l’activation, à une touche, à la pause ou à la sortie du pointeur, ou au départ du focus. `method` couvre `open`, `close`, `toggle` et `closeAll`. L’événement se déclenche une fois par branche modifiée. `layer` indique ce qui s’est ouvert : `overlay` ou `drawer` avec `id` et `item` nuls, `flyout` avec l’ID racine, `panel` pour un menu horizontal ou un panneau ouvert par un bouton, et `inline` pour une branche verticale ou l’entrée en mode `drill`. |
| `sf-menu-retry` | objet vide | « Réessayer » dans l’erreur (`load-failed error` ; vocabulaire §5, `retry`) : le composant affiche l’indicateur de chargement et l’hôte relance la même requête (la source sf.data le fait elle-même). Annuler l’événement laisse l’erreur. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | La liste des entrées de premier niveau d’une barre avec `overflow="more"` a changé. `hidden` contient, dans l’ordre, les identifiants déplacés dans « Plus », ou reste vide si tout tient à nouveau. `fits` vaut `false` si aucune rubrique ne tient à côté de « Plus ». Le conteneur peut alors se replier, comme `sf-header-site` avec `collapse="auto"`. |
| `sf-menu-search` | `{ query: string, count: number }` | La recherche a changé. `query` contient la saisie sans espaces de début ou de fin, ou une chaîne vide après effacement. `count` donne le nombre d’entrées et de titres de groupes correspondants. |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | La disposition effective du menu a changé. Donne `firstLevel`, `branches`, `panels`, `side`, `collapsed` et `resolved`, les identifiants des règles qui ont modifié les valeurs configurées. `source` vaut `user` pour Cmd/Ctrl+B ou le bouton d’épinglage, `adapt` lorsqu’un seuil de largeur ou un mode de saisie change, et `method` pour `toggleCollapsed()`. L’événement se déclenche uniquement après le premier affichage. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-menu>`, contrat `smart.menu`, version `1.18.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Le lecteur d’écran l’annonce comme une navigation. Donnez-lui un libellé ou `aria-label`. Commandes clavier : `Tab`, `Enter`, `Espace` et `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## Voir aussi

- [Menu en classes CSS](/fr/components/navigation/menu/) reprend ce menu en HTML statique.
- [Menu contextuel](/fr/smart/navigation/context-menu/) regroupe les actions sur l’objet sélectionné.
- Recettes : [« Structure de l’interface d’administration »](/fr/recipes/navigate/admin-frame/), [« Premier affichage d’une page »](/fr/recipes/progress/first-paint/), [« En-tête du site »](/fr/recipes/navigate/site-header/)
