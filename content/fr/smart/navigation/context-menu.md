---
title: "Menu contextuel"
description: "Proposez les actions applicables à un objet dans un menu utilisable au clavier."
---

# Menu contextuel

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

Un menu contextuel regroupe les actions disponibles sur une page, une ligne de tableau, un fichier ou un profil. Fournissez les entrées sous forme de données et ouvrez le menu près d’un bouton avec `openFor`. Le composant gère alors la navigation au clavier et la fermeture. Pour choisir une valeur de formulaire, utilisez [Liste déroulante](/fr/smart/navigation/dropdown/). Pour un panneau de préférences dédié, utilisez [Réglages](/fr/smart/navigation/settings/).

[Menu contextuel](/fr/components/navigation/context-menu/) permet de reproduire le même menu avec des classes CSS dans du HTML statique sans JavaScript.

## Exemple

:::example {id="smart-components/context-menu/overview" label="Actions sur le fichier"}
:::

## Balisage

Donnez au menu un nom accessible et des entrées. `popup` garde le menu masqué jusqu’à l’ouverture.

```html
<sf-menu-context popup aria-label="Actions sur la page"></sf-menu-context>
```

Fournissez les entrées via `entries`. `popup` garde le menu masqué jusqu’à l’ouverture. `toggleFor({anchor: bouton})` ouvre le menu près du bouton ou le ferme s’il est déjà ouvert. Sélectionner une entrée émet `sf-menu-context-select`.

:::example {id="smart-components/context-menu/standard" label="Menu des actions"}
:::

### Entrées fournies par des données

`entries` accepte un tableau via une propriété ou du JSON dans un attribut. Lorsqu’il est défini, `entries` remplace `items` et les enfants de l’élément. Une entrée sans `type` est une commande de menu :

- `id` identifie l’élément dans les événements de sélection, et `text` est l’étiquette.
- `icon` nomme une icône Material Symbols placée avant le libellé. `caption` ajoute une seconde ligne sous celui-ci.
- En fin de ligne, `value` indique la valeur courante, par exemple la langue, et `shortcut` le raccourci clavier. Ces deux indications sont informatives.
- `kind: 'check'` ou `kind: 'radio'` rend l’entrée sélectionnable. `checked` indique son état. La coche de `check` apparaît à gauche dans la colonne des icônes, tandis que la sélection de `radio` est indiquée par le fond de la ligne ;
- `submenu` est un tableau d’entrées de sous-menu qui s’ouvre à côté de l’entrée ;
- `danger` signale une action destructive, `disabled` une entrée indisponible et `current` l’emplacement courant ;
- `href` est l’adresse d’un lien et `lang` la langue du libellé ;
- `avatar` affiche une image, comme un logo ou un portrait, à la place de l’icône principale. Sans image, `initials` fournit des initiales de repli.

`type` peut aussi valoir `{type: 'separator'}` pour un séparateur ou `{type: 'heading', text}` pour un titre de groupe. Dès qu’une entrée comporte une icône, toutes réservent la même colonne afin d’aligner les libellés.

### Entrées déclarées dans le code

Sans `entries`, le menu affiche ses enfants dans `slot="content"`, notamment `<sf-button>`, les éléments natifs `<button>` et `<a href>`. Une entrée typique utilise `<sf-button>` avec `ghost`, `on-surface` et la taille `1/2`. Gardez la même taille pour toutes les entrées. Les libellés sont alignés en début de ligne.

`items` accepte aussi des entrées de données. Chaque élément du tableau est un `{component, props}`. Pour `component: 'sf-button'`, les champs de `props` sont `text`, `type` (style du bouton), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled` et le gestionnaire `'@click'`. Sans entrées, `text` affiche du texte simple dans le menu.

## Variantes

### Taille des éléments

Le menu est disponible en deux tailles : `size="1/2"` (par défaut) et `size="1"`. Les lignes du menu ont la même hauteur que la taille du menu ; la taille influence le texte, les icônes, les marges, la barre de recherche et le pied de page. Les sous-menus héritent de la taille du menu parent.

:::example {id="smart-components/context-menu/sizes" label="Dimensions du menu 1/2 et 1"}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), les lignes du menu descendent d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/context-menu/density" label="Normale et compacte" preview=inline}
:::

## États

### Indisponible

`disabled` désactive une entrée : la sélection est bloquée et les flèches la sautent. `danger` signale une action destructive et `current` l’emplacement courant.

:::example {id="smart-components/context-menu/state-disabled" label="Indisponible"}
:::

### Coché

`kind: 'check'` définit une case à cocher : plusieurs entrées peuvent être cochées et `checked` représente l’état. La coche occupe la colonne des icônes à gauche. Toutes les entrées à cocher réservent sa largeur pour préserver l’alignement des libellés. Une entrée non cochée y affiche son icône éventuelle. L’application conserve les états (voir [Sélection d’une entrée](#sélection-d-une-entrée)).

:::example {id="smart-components/context-menu/state-checked" label="Coché"}
:::

### Ligne sélectionnée

Dans un choix exclusif (`kind: 'radio'` ou options d’un panneau par niveaux), la ligne sélectionnée a un fond léger sans coche. Aucune zone de coche n’est réservée en fin de ligne. Les entrées utilisent toute la largeur et la valeur `value` arrive au retrait droit du panneau. Les autres entrées ont un fond neutre au survol et une bordure au focus clavier. `.sf-context-menu-item--chosen` fournit la couleur de sélection.

:::example {id="smart-components/context-menu/state-chosen" label="Ligne sélectionnée"}
:::

## Comportement

### Ouvrir près d’un bouton

`openFor({anchor: bouton, options})` ouvre le menu dans la couche supérieure pour éviter que les conteneurs de défilement ou les tableaux ne le recouvrent. Il s’aligne sous le bouton, du côté du début, et s’inverse ou se décale près du bord. Si sa hauteur dépasse la fenêtre, les lignes défilent. Un sous-menu s’ouvre sur le côté, sa première entrée alignée sur l’entrée parente. Le plus long libellé détermine la largeur entre `--sf-e8` et `--sf-g2` ; `--sf-context-menu--min-inline-size` permet de l’augmenter.

`options` précise `side`, le côté du bouton (`block-end` par défaut, `block-start`, `inline-start` ou `inline-end`), `align`, l’alignement (`start` par défaut, `center` ou `end`), et `focus`, le focus : première entrée (`first` par défaut), dernière (`last`) ou aucun déplacement (`none`). `toggleFor({anchor: bouton, options})` ferme le menu s’il est ouvert près du même bouton et l’ouvre sinon. `close()` ferme le menu et ses sous-menus.

Un menu ouvert par `openFor` se gère lui-même. `Escape` ferme le niveau courant. `Tab`, un clic extérieur ou une sélection ferment tout le menu et rendent le focus à l’élément précédent ou, à défaut, au bouton. `sf-menu-context-open` et `sf-menu-context-close` signalent l’ouverture et la fermeture. `openFor` et `toggleFor` renvoient une promesse de résultat : `{outcome: 'applied', value}` avec `value` pour l’état ouvert après l’appel, `refused` avec `prevented` (ouverture annulée) ou `invalid` (cible qui n’est pas un élément), ou `unavailable` lorsqu’aucun emplacement n’est disponible. Le résultat indique si l’ouverture a abouti.

Chaque bouton d’exemple ouvre le même menu depuis son propre endroit ; le journal enregistre l’ouverture et la fermeture.

:::example {id="smart-components/context-menu/open-side" label="Un menu pour quatre boutons" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### Sélection d’une entrée

Le choix, quel que soit le niveau, y compris dans les sous-menus, se produit par un seul événement `sf-menu-context-select` au sein du menu. `event.detail` et `id`, ainsi qu’une entrée `entry` ; pour l’élément sélectionné `checked`, une indication pour qu’il soit marqué ; pour un élément normal, `null`. Une fois le menu sélectionné, il se ferme. Pour le maintenir ouvert, par exemple dans une liste avec plusieurs éléments marqués, annulez l’événement via `preventDefault()` ou attribuez au point `keepOpen: true`.

L’application conserve les états `check` et `radio`. À la sélection, inscrivez les nouvelles valeurs de `checked` et `value` dans `entries`, comme dans l’exemple précédent.

Dans l’exemple, cocher une colonne laisse le menu ouvert grâce à `keepOpen: true` sur les entrées concernées. Plusieurs colonnes peuvent ainsi être activées à la suite.

:::example {id="smart-components/context-menu/select" label="Cases de visibilité des colonnes" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Largeur et pied du menu

La largeur est déterminée par l’attribut `width` ou le paramètre `openFor({anchor: bouton, options: {width}})` :

- `content` (par défaut) suit la ligne la plus longue dans les limites `--sf-context-menu--min-inline-size` et `--sf-context-menu--max-inline-size` ;
- `trigger` aligne la largeur sur celle du déclencheur, par exemple pour choisir un site ou un profil. Les longs libellés sont tronqués par des points de suspension ;
- Fournir une longueur CSS telle que `16rem` pour une largeur spécifique.

Pour un panneau à contenu personnalisé (`slot="content"`), utilisez `.sf-context-menu-top` pour la recherche ou le titre, `.sf-context-menu-body` pour la liste défilante et `slot="footer"` pour le pied avec des boutons tels que « Réinitialiser » et « Appliquer ». Le pied reste fixe sous les lignes pendant le défilement. Ses boutons se partagent la largeur disponible.

```html
<sf-menu-context popup size="1/2" aria-label="Réglages">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="Réinitialiser"></sf-button>
  <sf-button slot="footer" size="1/2" text="Appliquer"></sf-button>
</sf-menu-context>
```

Le menu du site reprend la largeur du bouton et tronque la ligne longue. Le filtre utilise un panneau dont les boutons de pied occupent des largeurs égales.

:::example {id="smart-components/context-menu/width-footer" label="Largeur du déclencheur et boutons en pied de panneau"}
:::

### Menu piloté par la page

Sans `popup`, le menu reste à sa place dans le balisage. La page le montre après un clic ou un clic droit puis appelle `focus()` après le rendu. Sur `Escape` ou après un choix, elle masque le menu et rend le focus au bouton. Une commande utilise un `click` ordinaire sur le bouton. Masquez le conteneur du menu : `<sf-menu-context>` ne prend pas de place dans la disposition et son attribut `hidden` ne le masque pas.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

Le menu associé à la « Fichier » apparaît et disparaît automatiquement ; `Escape` et le choix d’un élément le masquent et renvoient le focus sur le bouton.

:::example {id="smart-components/context-menu/page-owned" label="Menu affiché par la page"}
:::

### Menu d’actions partagé par la page

`SF.menu.open()` ouvre le menu standard des actions près d’un bouton ou à partir d’un point de la fenêtre, sans balisage personnalisé. La page partage une instance ; le chargeur récupère `<sf-menu-context>` au premier appel. Dans une boîte modale ouverte, le menu apparaît dans cette boîte. La promesse renvoie l’entrée choisie `{id, entry}` ou `null` en cas de fermeture sans choix, sans rejet.

```js
const choice = await SF.menu.open({
  anchor: button,                       // ou x et y — Point dans la fenêtre
  label: 'Actions sur le fichier',            // Nom de menu pour le lecteur d’écran.
  entries: [{id: 'rename', text: 'Renommer'}, {id: 'delete', text: 'Supprimer', danger: true}],
  returnTo: row,                        // Élément auquel rendre le focus
});
if (choice?.id === 'delete') remove(row);
```

Un deuxième clic sur le même bouton ferme le menu. L’ouverture d’un autre ferme le précédent, dont la promesse renvoie `null`. `entries` accepte les mêmes entrées que `<sf-menu-context>`. `size` fixe la taille ; à défaut, elle vient du déclencheur. Le focus revient à `returnTo` ou à l’élément précédemment actif. Le bouton « ⋯ » d’une ligne, le bouton « Plus » d’une barre, le clic droit et la touche Menu ouvrent les mêmes actions.

:::example {id="smart-components/context-menu/page-menu" label="Actions sur une ligne" preview=sandbox log_console=true log_open=false}
:::

### Sous-menu dans le même panneau

`submenu="flyout"` ouvre le sous-menu à côté du menu parent par défaut. `submenu="drill"` garde un seul panneau : le sous-menu y remplace les lignes et l’en-tête affiche une flèche de retour avec le libellé du parent.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="Style"></sf-menu-context>
```

En mode par niveaux, `value` apparaît sous le titre du sous-menu. Les valeurs longues sont tronquées avec une infobulle sans déplacer la flèche. Un long titre peut revenir à la ligne. Les déplacements entre niveaux conservent la largeur fixée du panneau.

`Escape` et `←` remontent d’un niveau et placent le focus sur l’entrée qui l’avait ouvert. Au niveau supérieur, ils ferment le menu. `→` et `Enter` descendent d’un niveau. Un clic déplace aussi le focus au nouveau niveau, sans anneau visible, pour que le clavier reste opérationnel. À la prochaine ouverture, le menu repart du niveau supérieur. Les mêmes méthodes restent disponibles : `drillInto(Chemin)` et `drillBack()`.

Un panneau affiché par la page sans `popup` remonte aussi d’un niveau avec `Escape` et `←`. À l’intérieur d’un niveau imbriqué, `Escape` n’atteint pas la page. Celle-ci masque le menu uniquement depuis le niveau supérieur.

Ouvrez « Tri » : le sous-menu occupe le même panneau, la valeur longue est tronquée sous le titre et la flèche d’en-tête permet de revenir.

:::example {id="smart-components/context-menu/drill" label="Sous-menu dans une seule barre." preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Menu du profil

Trois types d’entrées complètent le menu du profil. `{type: 'header'}` présente la personne : nom dans `text`, lignes secondaires dans `caption` (chaîne ou tableau) et photo dans `avatar`. Sans photo, les initiales viennent du nom ou de `initials`. `{type: 'choice'}` aligne plusieurs options `options`, par exemple pour le thème. La sélection est immédiate et le menu reste ouvert. L’événement contient `id` de l’option et `group`, le `id` de la ligne. `keepOpen: false` sur la ligne permet de fermer après le choix. `{type: 'note'}` ajoute une explication en petit texte.

`search: {placeholder, empty}` sur une entrée ouvre un sous-menu avec recherche. Il filtre les libellés, les lignes secondaires et les mots-clés `keywords`. `empty` définit le message en l’absence de résultats. Le champ reçoit le focus même si l’ouverture a lieu à la souris.

:::example {id="smart-components/context-menu/profile" label="Menu du profil"}
:::

### Lignes de signification

Une entrée avec `type` de type `switch`, `choice` ou `range` affiche et modifie une valeur. Elle convient à un menu mêlant commandes et une ou deux préférences, comme le thème d’un profil. Le changement passe par `sf-menu-context-change` (annulable, avant l’écriture), `sf-menu-context-changed` (après écriture) et les méthodes `setValue`, `setAll`, `show` et `reset` détaillées ci-dessous. Pour un panneau dédié aux préférences, [Réglages](/fr/smart/navigation/settings/) (`<sf-settings>`) offre trois présentations, un déclencheur ou un affichage dans la page, et la persistance des choix.

L’exemple associe deux commandes à un interrupteur et à un curseur de zoom. Le journal affiche `sf-menu-context-changed` avec la nouvelle et l’ancienne valeur.

:::example {id="smart-components/context-menu/value-rows" label="Les paramètres et les options regroupés dans un menu." preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### Recherche

`search: {placeholder, empty}` place un champ de recherche au-dessus des lignes, ou active la recherche dans le sous-menu si la propriété appartient à une entrée. Le champ filtre le libellé, la ligne secondaire et les mots-clés `keywords`. `empty` définit le message sans résultat. Le champ reçoit le focus à l’ouverture. `↓` passe aux lignes.

Le champ reste fixe. Seules les lignes défilent dans la zone située dessous. La barre de défilement commence sous le champ. Celui-ci a une marge de 8 px, comme le panneau dans les deux tailles. Les lignes conservent leur alignement. Ce comportement vaut au premier niveau, dans les sous-menus et dans les panneaux à plusieurs niveaux.

:::example {id="smart-components/context-menu/search" label="Recherche" preview=sandbox log_console=true log_open=false}
:::

### Recherche sur le système

Lorsque les entrées sont trop nombreuses pour être toutes transmises, l’hôte assure la recherche. `search` ajoute le champ. `search: {remote: true}` désactive le filtrage local ; chaque recherche émet `sf-menu-context-search` avec `detail.query` et l’hôte fournit les résultats dans `entries`. Pour un sous-menu, définissez `search: {remote: true}` sur son entrée. Fermer le menu n’émet aucune demande de recherche.

```js
menu.search = {placeholder: 'Rechercher un site', empty: 'Aucun résultat', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

L’hôte choisit le nombre de résultats et traite les réponses périmées. Dans l’exemple, le serveur répond avec un délai et renvoie les six premiers sites. Une ancienne réponse arrivée après une recherche plus récente est ignorée.

:::example {id="smart-components/context-menu/host-search" label="Recherche de site" preview=sandbox log_console=true log_open=false}
:::

### Panneau des paramètres de la liste

Pour un panneau à sections ou à onglets, par exemple des colonnes ou un filtre de liste, utilisez [Réglages](/fr/smart/navigation/settings/) avec `look="panel"`.

## Cas d’utilisation

### Choix de la langue dans le chapeau.

Le bouton à icône `translate` ouvre la liste des langues. Chaque option porte son nom dans sa propre langue avec `lang`. La langue active a `radio` et un fond de sélection. La page appelle `SF.language.use(code)` puis définit `lang` et `dir` sur le document. L’arabe se lit de droite à gauche. Le nom accessible du bouton indique la langue, par exemple « Langue : français », tandis que son icône reste identique. Voir [Langue de l’interface](/fr/guide/size-and-type/language/) pour la langue des composants.

:::example {id="smart-components/context-menu/language" label="Menu des langues"}
:::

## Accessibilité

- Sur écran tactile, chaque ligne (commande, case ou option) mesure au moins 44 px de haut. À la souris, la hauteur suit la taille du menu.
- Le menu doit avoir un nom accessible : `aria-label` sur `<sf-menu-context>`. Le sous-menu doit avoir un nom basé sur la description de l’élément qui l’a ouvert.
- Les entrées de `entries` reçoivent les rôles `menuitem`, `menuitemcheckbox` ou `menuitemradio` avec `aria-checked`. Un sous-menu expose `aria-haspopup` et `aria-expanded` sur son entrée. L’en-tête du profil et les explications restent du texte simple. Les options d’une ligne de choix sont des `menuitemradio` au sein d’un groupe.
- Une seule entrée appartient au parcours `Tab`. Les flèches haut et bas parcourent les entrées de manière cyclique, `Home` et `End` atteignent la première et la dernière, `Enter` et `Space` sélectionnent. Les entrées masquées et désactivées sont sautées.
- Dans un menu ouvert via `openFor`, `→` ouvre un sous-menu, `←` et `Escape` ferment le niveau courant et `Tab` ferme l’ensemble. Tapez le début du libellé pour atteindre l’entrée correspondante suivante. Les flèches gauche et droite parcourent les options d’une ligne de choix.
- Dans un menu avec recherche, le champ reçoit le focus et conserve les lettres ainsi que les flèches latérales pour la saisie. `↓` passe aux entrées.
- Une ligne `radio` signale sa sélection avec `aria-checked="true"` en plus de la couleur de fond.
- Le déclencheur reçoit `aria-haspopup="menu"` et `aria-expanded` pendant l’ouverture. Pour un menu piloté par la page, celle-ci actualise `aria-expanded` sur son bouton.
- Une valeur de `role` différente de `menu` désactive les commandes clavier du menu. Réservez-la aux entrées qui ne représentent pas des commandes.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `text` | chaîne de caractères | vide | — | — |
| `content-class` | chaîne de caractères | vide | — | — |
| `popup` | oui/non | non | — | Masque le menu jusqu’à l’ouverture avec `openFor()`. Sans cet attribut, il est rendu sur place et le reste après l’appel de `openFor()`. Dans ce cas, `openFor()` émet un avertissement unique dans la console. |
| `submenu` | chaîne de caractères | `flyout` | `flyout`, `drill` | `flyout` ouvre par défaut un second panneau près de la ligne. `drill` remplace le contenu du panneau par le sous-menu et ajoute un retour avec le nom du parent dans l’en-tête. Sa largeur reste stable à chaque niveau. |
| `size` | chaîne de caractères | `1/2` | `1/2`, `1` | Palier de taille appliqué aux lignes, à leur texte et à leurs marges, à la recherche et au pied du menu. Par défaut, 1/2 donne 32 px de hauteur et 14 px de texte, ou 28/12 en zone compacte. Sur téléphone, les cibles tactiles font au moins 44 px. Le palier 1 donne 40/16 ou 32/14 en zone compacte. La densité vient du déclencheur ou de l’élément au point d’ouverture. Les sous-menus héritent de la taille du parent. |
| `width` | chaîne de caractères | `content` | — | Largeur de `openFor()` selon son contenu, avec les paliers du noyau `--sf-popup-*-width` ajustés à la densité. `content` adapte le menu au plus long libellé entre `--sf-popup-menu-min-width` et `--sf-popup-menu-max-width` (10–18rem, 9–16rem en densité compacte). `list` donne aux options au moins la largeur du bouton et jusqu’à `--sf-popup-list-max-width` ou la largeur du bouton si elle est supérieure. `panel` fixe le panneau de recherche et d’actions à `--sf-popup-panel-width` ou à la largeur du bouton si elle est supérieure. `form` et `form-wide` utilisent `--sf-popup-form-width` et `--sf-popup-form-wide-width` pour des formulaires. Sous 44rem, ils occupent toute la largeur en bas sur un fond assombri. Le premier champ reçoit le focus et Échap ferme le panneau. `trigger` reprend exactement la largeur du déclencheur et tronque les lignes longues. Une longueur CSS est également acceptée. La largeur reste limitée à l’écran. Le menu ouvert expose la largeur du déclencheur dans `--sf-context-menu-trigger-inline-size` ; `openFor(anchor, {width})` permet de la remplacer. |
| `active-tab` | chaîne de caractères | vide | — | id ou numéro de l’onglet sélectionné ; l’application affiche les lignes de cet onglet dans le slot « content ». |
| `closable` | oui/non | non | — | Le bouton de fermeture à la fin de la barre d’outils. |
| `for` | chaîne de caractères ou liste | vide | — | Identifiant de la zone concernée (liste, tableau, arborescence) ou plusieurs identifiants séparés par des espaces. Clic droit, touche Menu (Maj+F10) et appui prolongé ouvrent le menu sur la ligne d’origine (ligne de corps du tableau, élément de rôle `row`, `option`, `treeitem` ou `listitem`, entrée de liste), ou sur la zone elle-même. Le bouton « ⋯ » ouvert par `openFor()` transmet le même objet : un gestionnaire `open` suffit pour toutes les ouvertures. Sur une ligne sélectionnée (`aria-selected="true"`), les actions concernent toute la sélection et le menu indique son nombre. Une ligne sélectionnable encore inactive est d’abord sélectionnée seule. Les liens, champs de texte (`input` textuel, `textarea`, contenu éditable, `textbox`, `searchbox` ou `combobox` avec saisie), sélections de texte et Maj+clic droit gardent le menu du navigateur. Les cases, interrupteurs, boutons radio, `select` et boutons peuvent ouvrir le menu de la ligne. Sur téléphone, il apparaît depuis le bas. Le composant recherche la zone dans sa racine, dans celle de la cible, puis dans le document. Pour une zone inaccessible par identifiant, passez une liste d’éléments ou d’identifiants via `menu.for = [table, ...]` ; elle reste active jusqu’à l’affectation d’une chaîne. Dans une racine Shadow DOM, l’événement utilise le premier élément de son chemin composé. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `role` | chaîne de caractères | `menu` | — | — |
| `items` | liste d’objets | `[]` | — | — |
| `entries` | liste d’objets | `[]` | — | Menu fourni (soit une propriété, soit un JSON dans un attribut). Voir « item_contract ». Si spécifié, remplace les éléments et le contenu. |
| `search` | objet | — | — | `{placeholder, empty, remote}` ajoute un champ de recherche au-dessus des lignes via une propriété. La recherche est locale par défaut. Avec `remote: true`, le menu émet `sf-menu-context-search` `{query}` et affiche les résultats fournis par l’hôte. Une entrée de sous-menu transmet ce réglage par `search`. |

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
| `openFor(args: object)` | `Promise<object>` | Ouvre le menu près de l’élément, par-dessus la page. Il se décale ou change de côté si la place manque. Le focus va sur la première entrée, ou selon `'last'` ou `'none'`. Échap, Tab, un clic extérieur ou une sélection ferment le menu et rétablissent le focus précédent. |
| `toggleFor(args: object)` | `Promise<object>` | Ferme le menu s’il est déjà ouvert pour cet élément, sinon appelle openFor(). |
| `openAt(args: object)` | `Promise<object>` | Ouvre le menu avec son coin au point indiqué, sans espace sous le pointeur, en l’inversant ou en le décalant aux bords (C164). Le menu se gère ensuite comme avec `openFor()`. Le focus revient à la cible fournie ou à l’élément précédemment actif. |
| `close(args: object)` | oui/non | Cette option ferme ce menu et tous ses sous-menus. |
| `chooseTab(args: object)` | objet | Sélectionne l’onglet par numéro et envoie `sf-menu-context-tab`. |
| `requestClose()` | oui/non | Ferme le menu géré par le composant. Pour un menu géré par l’hôte, émet `sf-menu-context-close` afin qu’il le ferme. |
| `setValue(args: object)` | objet | Enregistre la valeur de la configuration dans son champ : la réponse de l’application à `change` ou la valeur restaurée au chargement. Cette valeur réside dans le champ et n’est nulle part ailleurs, donc aucune deuxième carte ne peut y être associée ; le menu ne provoque aucune action. Refus si `id` n’existe pas dans aucun champ. |
| `setAll(args: object)` | objet | Affecte le dictionnaire de préférences `{id: value}` aux entrées portant les `id` correspondants. Réinitialisez un panneau depuis le stockage en un appel au lieu d’appeler `set-value` sur chaque ligne. Aucun événement. L’opération est refusée si aucun `id` ne correspond. |
| `show(args: object\|string)` | objet | Accède à un réglage. En navigation par niveaux, le panneau ouvre son sous-menu s’il en existe un, sinon le niveau de sa ligne, puis y place le focus. Refuse un `id` inconnu. Cette opération n’est pas disponible dans un menu à panneaux latéraux. |
| `reset()` | objet | Rétablit les valeurs déclarées au chargement des entrées et émet `reset`. Annuler `reset` conserve les valeurs courantes. |
| `focus(options?: object)` | vide | Place le focus sur la première entrée disponible. L’application qui gère son menu attend le rendu et prend en charge l’ouverture et la fermeture. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | Une entrée a été sélectionnée à un niveau quelconque. Annuler l’événement garde le menu ouvert. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | Demande de modification d’une ligne à valeur, émise avant l’écriture, après `select` et seulement si `select` est accepté. Une commande émet uniquement `select`. Annuler la demande conserve la valeur précédente à l’écran. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | La valeur a été écrite et la ligne l’affiche. Une application qui conserve les préférences peut s’abonner à cet événement. `reset` l’émet une fois par ligne modifiée. `set-value` et `set-all` ne signalent pas en retour les valeurs affectées depuis l’extérieur. |
| `sf-menu-context-reset` | objet vide | Demande de rétablissement des valeurs déclarées. Annuler la demande conserve les valeurs. Sinon, le menu les rétablit, émet `changed` par ligne modifiée et laisse l’application les enregistrer comme pour `sf-tabs-settings-reset`. |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | Demande d’ouverture annulable via `openFor()`, `openAt()` ou un objet de la zone `for`. Elle remonte et franchit les limites du Shadow DOM. Elle contient l’objet et l’ensemble des cibles afin que l’hôte fournisse les entrées appropriées. |
| `sf-menu-context-opened` | objet vide | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Le menu ouvert avec openFor() est fermé. L’événement remonte avec composed: true et ne transmet aucun détail. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | Demande de recherche adressée à l’application (search.remote). |
| `sf-menu-context-tab` | `{ id: string, index: number }` | La barre d’outils a changé d’onglet. L’application affiche les lignes correspondantes. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-menu-context>`, contrat `smart.menu-context`, version `1.29.1` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un menu. Donnez-lui un libellé ou `aria-label`. Commandes clavier : `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Espace`, `Esc`, `Tab` et recherche par les premières lettres. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## Voir aussi

- [Panneau contextuel](/fr/smart/overlays/popover/) ouvre le menu près d’un bouton et prend en charge la fermeture et la restitution du focus.
- [Liste déroulante](/fr/smart/navigation/dropdown/) sélectionne les valeurs d’une liste.
- [Menu contextuel en classes CSS](/fr/components/navigation/context-menu/) reprend ce menu en HTML statique.
- Recettes : [« Fiche d’enregistrement »](/fr/recipes/edit/record-card/)
