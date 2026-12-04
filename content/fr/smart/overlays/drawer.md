---
title: "Volet latéral"
description: "Ouvrez depuis le bord de l’écran un panneau modal, un volet non modal, une colonne ancrée ou un volet inférieur."
profile: reference
---

# Volet latéral

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

Le panneau coulisse depuis le bord de l’écran. Il peut recouvrir la page avec un fond assombri (par défaut), rester non modal (`modal="false"`), s’ancrer comme colonne (`docked`) ou s’ouvrir depuis le bas (`placement="bottom"`). Utilisez-le pour des filtres, une fiche, l’aide d’un formulaire ou les outils d’un éditeur de pages. `modal` est un réglage ordinaire du panneau.

`sf-modal` avec `position="inline-start"`, `"inline-end"` ou `"bottom"` est l’ancienne syntaxe pour les panneaux latéraux et inférieurs. Elle reste prise en charge jusqu’au 1er janvier 2027 et est signalée dans `SF.deprecations.list()`. Utilisez `sf-drawer` pour les nouveaux panneaux.

## Exemple

:::example {id="smart-components/drawer/overview" label="Panneau non modal" preview=sandbox}
:::

## Balisage

Donnez au panneau un `id`, un titre et un mode. Le bouton peut alors l’ouvrir sans script supplémentaire :

```html
<button type="button" data-drawer="toggle" aria-controls="help">Infobulle</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="Infobulle">
  <p>Le nom apparaît dans l’onglet du navigateur.</p>
</sf-drawer>
```

Le bouton utilise `data-drawer="toggle"`, `open` ou `close`, ainsi que `aria-controls` avec le `id` du panneau. `open` sur `<sf-drawer>` ouvre le panneau dès le rendu. Le panneau crée son bouton de fermeture dans l’en-tête. `show-close="false"` le masque, `close-placement="outside"` le place à l’extérieur et `close-label` change son nom. `close-on-esc` et `close-on-overlay` règlent la fermeture par `Escape` et par clic sur le fond.

Par défaut, le panneau modal assombrit la page, retient le focus et bloque son défilement. À la fermeture, le déclencheur retrouve le focus. À l’ouverture, la priorité revient à l’élément avec `autofocus`, puis au premier champ, puis au panneau nommé par son titre. Si le contenu ne comporte aucun champ, par exemple une fiche à lire, un lien ou une valeur à copier, le premier bouton ne prend pas le focus. `modal="false"` permet de continuer à utiliser la page sans fond assombri, blocage du défilement ni confinement du focus. `overlay="false"` masque seulement le fond d’un panneau modal.

Le bouton de fermeture utilise [bouton de fermeture](/fr/smart/actions/close/) `sf-button-close`.

`heading` fournit le titre visible, et `label` le nom accessible d’un panneau sans titre.

## Variantes

### Côté d’ouverture

`placement` accepte `inline-start` ou `inline-end`. Ces côtés s’inversent dans une page écrite de droite à gauche. `placement="bottom"` ouvre [le volet inférieur](#volet-inférieur).

:::example {id="smart-components/drawer/placement" label="Côté d’ouverture" preview=sandbox}
:::

### Taille

Trois largeurs et un mode pleine largeur sont disponibles. `size="1/2"`, `"1"` et `"2"` représentent 44, 52 et 64 caractères de l’échelle `--sf-measure-44/52/64`, soit 352, 416 et 512 px avec un texte de 16 px. Elles suivent la taille du texte. `full` occupe toute la largeur sans arrondi. La valeur par défaut est `1`. Ces mesures comprennent les marges intérieures de 20 px de chaque côté sur ordinateur. Pour une largeur libre, ajoutez [une poignée de redimensionnement](/fr/smart/overlays/resizer/) au panneau avec les limites `1/2` et `2`. Jusqu’au 1er janvier 2027, `width` accepte les largeurs hors échelle mais les signale une fois dans la console et dans `SF.deprecations.list()`.

Déclarez la largeur de la colonne latérale (rubriques ou sommaire) dans `aside-width`. Elle s’ajoute à la largeur normale afin que les champs gardent toute la place prévue. `1` avec `aside-width="240px"` donne 416 + 240 px. L’ensemble reste limité à la fenêtre. Sur téléphone, la colonne n’ajoute aucune largeur.

Sur téléphone (moins de 44rem), toutes les tailles occupent l’écran sans bordure ni arrondi. Faites glisser le panneau vers son bord pour le fermer. Il suit le doigt et se ferme après un quart de sa largeur ou un geste rapide. Ce geste laisse fonctionner les champs, les boutons et les éléments à défilement horizontal.

L’exemple utilise un bureau de 1 280 px et défile horizontalement dans la colonne de documentation. Sous 44rem, les quatre tailles occuperaient tout l’écran.

:::example {id="smart-components/drawer/sizes" label="Taille" preview=sandbox viewport=desktop}
:::

### Panneau ancré

`docked` transforme le panneau en colonne `role="region"` à côté de la page, sans fond assombri, blocage du défilement ni confinement du focus. Identifiez le conteneur de page avec `data-sf-drawer-dock-host`. SIMAI Framework y réserve la largeur totale des panneaux ouverts à gauche et à droite.

:::example {id="smart-components/drawer/docked" label="Panneaux ancrés" preview=sandbox}
:::

La largeur de l’hôte `data-sf-drawer-dock-host` détermine le comportement : au seuil et au-dessus, le panneau décale la page ; en dessous, il se superpose. Le composant suit les changements de largeur. Sans hôte, il mesure la fenêtre. L’exemple est plus étroit que le seuil. Ouvrez l’aperçu adaptatif en largeur bureau pour voir le décalage de la page.

### Volet inférieur

`placement="bottom"` ouvre un volet en bas de l’écran, à coins supérieurs arrondis, avec une poignée de 24 × 4 px. Il occupe toute la largeur disponible jusqu’à 44rem, puis reste centré. Sur téléphone, les menus, réglages, formulaires flottants et dialogues utilisent la même présentation et le même geste de fermeture.

- `snap="auto|half|full"` règle la hauteur au repos : contenu dans la limite de l’espace sous l’en-tête, moitié de cet espace ou totalité.
- La poignée est un bouton de hauteur de contrôle 1/2. Un clic ou `Enter` bascule entre la moitié et la totalité. Les flèches haut et bas parcourent `auto`, `half` et `full`. Chaque changement émet `sf-drawer-snapped`. Utilisez `setSnap()` pour le commander par code.
- Glisser vers le bas depuis la poignée ou l’en-tête ferme le volet, ou le ramène de `full` à `half`. Glisser vers le haut le déploie. Le volet suit le doigt.
- Un volet inférieur modal retient le focus et le restitue à la fermeture. `Escape` ferme uniquement la couche la plus haute.
- Le volet respecte la zone sûre en bas de l’écran et apparaît sans animation si les mouvements réduits sont activés.

`docked` n’a pas d’effet sur le volet inférieur, qui reste au-dessus de la page.

:::example {id="smart-components/drawer/sheet" label="Volet inférieur" preview=sandbox}
:::

## Comportement

### Seuil d’ancrage

Le seuil par défaut est de 48rem. Définissez `dock-breakpoint` sur le panneau ou `--sf-drawer-dock-breakpoint` à son emplacement (racine, hôte ou ancêtre). L’attribut est prioritaire. La longueur accepte `rem`, `em` ou `px` et se calcule séparément pour chaque panneau. Une colonne de lecture avec panneaux latéraux peut nécessiter un seuil supérieur pour éviter de comprimer le texte. `--sf-drawer-dock-breakpoint: 64rem` à la racine définit le seuil général et `dock-breakpoint="80rem"` celui d’un seul panneau.

La colonne utilise le fond `--sf-surface-page` de la page avec une bordure et sans ombre. Lorsqu’elle se superpose faute de place, elle retrouve un fond surélevé et une ombre. La racine expose `data-sf-drawer-column="true"` ou `"false"` selon la présentation. `--sf-drawer-background` personnalise le fond dans les deux cas.

Les largeurs occupées sont exposées par `--sf-drawer-dock-inline-start` et `--sf-drawer-dock-inline-end`. `--sf-drawer-dock-block-start` définit la hauteur de l’en-tête au-dessus des panneaux.

### Panneaux sous l’en-tête de l’application

Par défaut, le panneau commence au bord supérieur de la fenêtre et recouvre l’en-tête de l’application. `--sf-drawer-block-start` indique la hauteur à réserver. Les panneaux, y compris modaux et inférieurs, ainsi que leur fond, commencent alors sous l’en-tête, qui reste accessible. `block-start` définit le décalage d’un panneau. Pour les panneaux ancrés, utilisez `--sf-drawer-dock-block-start` ou, à défaut, `--sf-drawer-block-start`.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="Structure">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="Aperçu">…</sf-drawer>
```

### Panneau avec commande externe

Lorsqu’un bouton d’en-tête ou de navigation mobile ouvre et ferme le panneau, son bouton de fermeture peut être superflu. Avec `controlled`, il disparaît si un déclencheur extérieur visible désigne le `id` du panneau dans `aria-controls`. Il revient si le déclencheur disparaît dans une autre disposition. `Escape` continue de fermer le panneau. `show-close="false"` masque toujours le bouton.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">Structure</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="Structure">…</sf-drawer>
```

Le déclencheur peut aussi masquer une colonne ancrée et libérer sa place. Il reçoit `aria-expanded` avec `true` pendant que le panneau est visible et `false` quand il est masqué. Sans `controlled`, le panneau ancré conserve son propre bouton de fermeture.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">Conversations</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="Conversations">…</sf-drawer>
```

### Pied de page

Placez les boutons dans `slot="footer"`, le pied fixe sous le contenu défilant. L’action principale vient en premier, suivie d’« Annuler », avec un écart de 8 px (4 en mode compact). Pour un filtre, placez « Appliquer (N) » puis « Réinitialiser ». L’action sur la fiche elle-même (`data-apart`) se place à l’autre extrémité. Sur téléphone, les deux boutons se partagent la ligne. Les bordures du pied et de l’en-tête apparaissent uniquement lorsque le contenu défile derrière eux.

```html
<sf-drawer id="filters" heading="Filtres" size="1/2">
  …champ…
  <div slot="footer">
    <sf-button text="Appliquer (3)"></sf-button>
    <sf-button text="Réinitialiser" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="Filtres avec pied de panneau" preview=sandbox}
:::

### En-tête et titres du contenu

Le titre du panneau (`heading`) utilise le style des titres de dialogue : gras, 20 px sur ordinateur et 16 px sur téléphone, quelle que soit la densité.

Tous les titres du contenu ont la même taille, un niveau sous celui du panneau : 20/16 px sur ordinateur et 16/14 sur tablette et téléphone. Dans le corps et le pied, `h1` utilise `h5` et `h2` à `h4` utilisent `h6`. Seule la taille visuelle change. Les lecteurs d’écran conservent les niveaux déclarés ; l’ordre et l’espacement distinguent les sections. Les tailles explicites définies par la page sont respectées.

Outre le titre et la fermeture, l’en-tête peut contenir une action `slot="header-action"`, par exemple « Modifier ». Les boutons y ont la taille `1/3`, y compris ceux dans `edge`. La page précise `size="1/3"` pour les aligner sur le bouton de fermeture. Placez plusieurs actions dans le pied. Sur écran tactile, la fermeture, le retour et l’action ont une cible de 44 px.

### Boutons de bord

`edge` accueille des actions telles que « Ouvrir en pleine page » ou « Copier le lien ». Avec la fermeture `close-placement="outside"`, elles forment une colonne de boutons ronds sombres à icône blanche, dans les deux thèmes. Lorsqu’il manque de la place à côté du panneau, notamment sur téléphone ou avec `size="full"`, les boutons rejoignent l’en-tête, la fermeture en dernier.

```html
<sf-drawer id="record" heading="Commande 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="Modifier"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="Ouvrir en pleine page"></sf-button-icon>
  …
</sf-drawer>
```

### Ouvrir un panneau depuis un panneau

Ouvrir un second panneau du même côté remplace le contenu du panneau courant et ajoute une flèche « Retour » dans l’en-tête. « Retour » et `Escape` rétablissent le contenu précédent. La fermeture, le fond et le geste de balayage ferment tout le panneau. Un seul fond est affiché. Pour une surface distincte, ouvrez un panneau d’un autre côté ou un dialogue ([une boîte de dialogue modale](/fr/smart/overlays/modal/)).

La fiche de commande propose une action dans l’en-tête et des boutons de bord. Le lien « Société du Nord » ouvre la fiche client dans le même panneau.

:::example {id="smart-components/drawer/record" label="Fiche avec boutons de bord et panneau imbriqué" preview=sandbox}
:::

### Aligner la fermeture sur le déclencheur

Si le bouton désigne le panneau (`aria-controls` ou `data-drawer`), se trouve du même côté et termine sa ligne, comme ☰ dans l’en-tête, la fermeture s’aligne sur lui dans l’en-tête du panneau. Du côté de début, la fermeture précède le titre ; en écriture de droite à gauche, la disposition s’inverse. Si le déclencheur est de l’autre côté ou si le panneau s’ouvre autrement (`open()` par script ou ligne d’une liste), la fermeture reste en fin de ligne. Ce réglage ne concerne ni les volets inférieurs ni les panneaux imbriqués ou ancrés, ni la fermeture extérieure.

```html
<header><sf-button-icon icon="menu" aria-label="Rubriques" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="Rubriques">…</sf-drawer>
```

### Marges de l’en-tête et du contenu

L’en-tête et le corps utilisent le même retrait pour aligner titre et contenu. Ajustez `gutter`, par exemple `gutter="var(--sf-space-3)"`, ou la variable de thème `--sf-drawer-gutter`. Une marge ajoutée uniquement au corps désalignerait le titre. `overlay-class`, `panel-class`, `header-class`, `body-class` et `close-class` définissent les classes des parties ; `panel-style` définit les variables du panneau.

### Panneau à l’intérieur d’un bloc

Par défaut, le panneau est rendu à la fin de `body` et se superpose à la page. Si `<sf-drawer>` est dans un élément portant `data-sf-overlay-container`, le panneau est rendu à l’intérieur et suit les limites du bloc. Celui-ci reçoit `contain: layout` et détermine la hauteur du panneau. Un panneau modal local ne bloque pas le défilement de toute la page. Cette solution convient à un éditeur ou à un exemple de documentation, comme ici. Le même attribut contient aussi [une boîte de dialogue modale](/fr/smart/overlays/modal/#dialogue-dans-un-bloc).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="Infobulle">…</sf-drawer>
</div>
```

La page fixe la hauteur du bloc, qui devient la hauteur du panneau.

### Méthodes et événements

`open()`, `close()`, `toggle()`, `getState()` et `setState(state)` pilotent la même instance. `sf-drawer-open` et `sf-drawer-close` sont annulables. `sf-drawer-opened` et `sf-drawer-closed` suivent la transition. `drawer:ready` et `drawer:update` suivent le rendu.

Comme les autres événements de `sf-*`, ils remontent jusqu’à `document`. `event.detail.drawerId` identifie l’émetteur. Les aides `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()` et `onAfterClose()` écoutent uniquement leur propre panneau ; un gestionnaire DOM sur un panneau parent reçoit aussi les événements imbriqués et doit vérifier `event.detail.drawerId`.

Dans l’exemple, `unsaved` signale des modifications en attente. `onBeforeClose()` empêche la fermeture par la croix, Échap ou le fond tant que les modifications ne sont ni enregistrées ni abandonnées. Le journal affiche chaque demande et sa raison.

:::example {id="smart-components/drawer/unsaved" label="Panneau avec modifications non enregistrées" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## Accessibilité

- `heading` sert de titre visible et de nom accessible. Pour un panneau sans titre, donnez-lui `label`.
- Le panneau modal retient le focus, bloque le défilement et rend le focus après fermeture.
- Les panneaux non modaux et ancrés laissent la page utilisable. `Tab` permet de passer librement de la page au panneau. Le déclencheur garde le focus à l’ouverture ; la fermeture le restitue à sa position précédente.
- `Escape` ferme le panneau supérieur, sauf si un éditeur ou un déplacement a déjà traité `Escape`. Si le panneau contient `sf-popover`, `Escape` ferme d’abord cette surface. Chaque `Escape` ferme uniquement la couche la plus profonde (calendrier, liste ou aide) et conserve le texte saisi.
- Le bouton de fermeture possède un nom accessible dans la langue de la page.
- La position respecte le sens d’écriture. `prefers-reduced-motion` désactive les animations.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `placement` | chaîne de caractères | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | Bord d’ouverture : préférez `inline-start` et `inline-end` pour suivre le sens d’écriture. `left` et `right` indiquent des bords physiques (`right` par défaut reste à droite même en écriture de droite à gauche). `bottom` ouvre un volet inférieur. |
| `snap` | chaîne de caractères | `auto` | `auto`, `half`, `full` | Hauteur du volet inférieur au repos : contenu, moitié ou totalité de l’espace sous l’en-tête de l’application. |
| `overlay` | oui/non | oui | — | Affiche le fond assombri derrière un panneau modal. |
| `modal` | oui/non | oui | — | Le fonctionnement modal par défaut assombrit la page, y bloque le défilement, retient le focus puis le restitue à la fermeture (C157 (1), sf-drawer pour les surfaces de bord). `false` laisse la page utilisable. Un panneau ancré reste non modal tant que l’espace suffit. |
| `docked` | oui/non | non | — | Réserve une colonne si la largeur de l’hôte ou de la fenêtre atteint `dock-breakpoint`, sinon le panneau se superpose à la page. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2`, `full` | Trois largeurs nommées et plein écran. `1/2`, `1` (par défaut), et `2` donnent 44, 52, et 64 caractères (`--sf-measure-44/52/64`): 352, 416, et 512 px à une taille de texte de 16 px, à l’échelle avec le texte. `full` remplit l’écran. L’étape spécifie la largeur extérieure. Le contenu se trouve à l’intérieur `--sf-space-2` rembourrage (20 px par côté sur le bureau, 16 en densité compacte et sur les téléphones), laissant 312, 376 ou 472 px sur le bureau. Pour les largeurs réglables, utiliser sf-resizer entre `1/2` et `2`. Un `width` explicite remplace l’étape. |
| `close-on-esc` | oui/non | oui | — | Échap ferme le panneau supérieur si la fermeture est autorisée. |
| `close-on-overlay` | oui/non | oui | — | Cliquer sur le fond ferme le panneau supérieur si la fermeture est autorisée. |
| `preserve-scroll-gap` | oui/non | oui | — | Pendant le blocage de la page, ajoute la largeur de la barre de défilement à sa marge de fin pour éviter un déplacement du contenu. `false` conserve la marge initiale. |
| `show-close` | oui/non | oui | — | Affiche le bouton de fermeture, sauf si le déclencheur externe d’un panneau piloté est visible. Si le panneau recouvre le déclencheur et qu’aucun bouton de fermeture n’est fourni dans son contenu, le bouton reste disponible (C104). |
| `controlled` | oui/non | non | — | Un déclencheur extérieur désignant le panneau dans `aria-controls` peut l’ouvrir et le fermer. La fermeture propre du panneau est alors masquée tant que le déclencheur est visible et accessible. |
| `close-placement` | chaîne de caractères | `inside` | `inside`, `outside` | Emplacement de la fermeture : dans l’en-tête ou en dehors, près du bord sur le fond assombri (sf-button-close `appearance="media"`, disque sombre, croix et anneau de focus blancs). Si le panneau occupe toute la largeur ou si l’espace manque, les actions de bord deviennent des boutons d’en-tête et la fermeture arrive en dernier (C14). |
| `heading` | chaîne de caractères | vide | — | Titre de l’en-tête au palier h4 : 20 px sur ordinateur, 16 sur téléphone, en gras (C157 (7), comme sf-modal, C159 (5)), indépendamment de la densité (C44). Si `label` est vide, le titre nomme le panneau. |
| `label` | chaîne de caractères | vide | — | Nom accessible du panneau (`aria-label`). À défaut, utilise le titre. |
| `close-label` | chaîne de caractères | — | — | Sans valeur, utilise le libellé de fermeture dans la langue de la page. |
| `width` | chaîne de caractères | vide | — | Largeur CSS du panneau (`--sf-drawer-width`) ou, par défaut, largeur du palier. Les largeurs hors échelle (44, 52, 64 caractères ou pleine largeur) restent rendues jusqu’au 1er janvier 2027 avec un avertissement unique par élément dans la console et `SF.deprecations.list()`. Choisissez un palier ou ajoutez sf-resizer entre `1/2` et `2`. |
| `aside-width` | chaîne de caractères | vide | — | Largeur CSS de la colonne latérale déclarée. Elle s’ajoute au palier du panneau de contenu (ou à `width`). Ainsi, `1` avec `aside-width` de 240 px donne 416 + 240 px sans réduire les 52 caractères du palier. Le palier comprend le retrait `--sf-space-2` de 20 px de chaque côté sur ordinateur et 16 px en densité compacte ou sur téléphone. Avec un texte de 16 px, les paliers 352, 416 et 512 px laissent respectivement 312, 376 et 472 px au contenu. Configure `--sf-drawer-aside-width`. Le panneau reste dans la fenêtre. Sur téléphone, il occupe tout l’écran et la colonne ne lui ajoute aucune largeur. Aucun avertissement de largeur hors échelle. |
| `stack-offset` | chaîne de caractères | vide | — | Conservé pour compatibilité (C157 (6)). Deux panneaux ouverts depuis le même bord partagent désormais une seule surface avec un retour. Cette valeur indiquait auparavant la partie visible des panneaux empilés. |
| `dock-breakpoint` | chaîne de caractères | vide | — | Seuil d’ancrage mesuré sur l’hôte ou, à défaut, sur la fenêtre. Sous ce seuil, le panneau se superpose et devient modal sauf avec `modal=false`. Longueur en rem, em ou px. Sans valeur, utilise `--sf-drawer-dock-breakpoint` à l’emplacement du panneau, puis 48rem. |
| `block-start` | chaîne de caractères | vide | — | Décalage supérieur du panneau pour l’en-tête de l’application. --sf-drawer-block-start le définit pour tous les panneaux. |
| `gutter` | chaîne de caractères | vide | — | Retrait horizontal commun de l’en-tête et du corps (par exemple var(--sf-space-3)). Par défaut, --sf-space-2 réserve 20 px depuis le bord extérieur, ou 16 en densité compacte ou sur téléphone. Un thème peut définir --sf-drawer-gutter. |
| `z-index` | chaîne de caractères | vide | — | `z-index` explicite au lieu de la position normale du panneau dans les couches (par défaut `var(--sf-drawer-z-index)` plus sa profondeur dans la pile). |
| `overlay-class` | chaîne de caractères | vide | — | Classes du fond assombri. |
| `panel-class` | chaîne de caractères | vide | — | Classes du panneau. |
| `panel-style` | chaîne de caractères | vide | — | Déclarations de propriétés personnalisées sur le panneau pour son fond, ses arrondis et son ombre. Un fond appliqué uniquement au contenu laisse le titre et les champs dans une autre couleur. |
| `header-class` | chaîne de caractères | vide | — | Classes de l’en-tête. |
| `body-class` | chaîne de caractères | vide | — | Classes du corps du panneau. |
| `close-class` | chaîne de caractères | vide | — | Classes du bouton de fermeture. |
| `unsaved` | oui/non | non | — | Indique des modifications non enregistrées. La demande de fermeture (`sf-drawer-close`) les signale dans `detail.unsaved` pour que la page puisse demander confirmation. |
| `dismissible` | oui/non | oui | — | `false` empêche la fermeture par Échap et par clic sur le fond. Le bouton de fermeture, `close()` et les boutons de la page peuvent encore fermer le panneau. |
| `open` | oui/non | non | — | — |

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
| `open()` | objet | Ouvre le panneau ou le ramène au premier plan. Émet sf-drawer-open (annulable) puis sf-drawer-opened si options.emit est différent de false. Renvoie l’élément. |
| `close(args?: object)` | objet | Ferme le panneau. S’il est au sommet, le déclencheur retrouve le focus ; un panneau sous une autre couche ne déplace pas le focus. Émet sf-drawer-close (annulable), puis sf-drawer-closed sauf si options.emit vaut false. options.reason indique close, escape, outside, cancelled ou api (par défaut). Renvoie l’élément. |
| `toggle()` | objet | Appelle close() si le panneau est ouvert, sinon open(). Renvoie l’élément. |
| `setState(state?: object)` | objet | `open` ouvre ou ferme le panneau ; les autres clés deviennent des attributs. Renvoie l’élément. |
| `getState()` | objet | Renvoie le contexte courant du gabarit et l’état d’ouverture. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-drawer-open` sur cette instance uniquement. Renvoie l’élément. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-drawer-opened` sur cette instance uniquement. Renvoie l’élément. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-drawer-close` sur cette instance uniquement. Renvoie l’élément. |
| `onAfterClose(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `sf-drawer-closed` sur cette instance uniquement. Renvoie l’élément. |
| `setSnap(snap: string)` | objet | Fixe la hauteur de repos du volet inférieur (auto, half ou full) et émet sf-drawer-snapped si elle change. Renvoie l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | La surface du portail est prête. L’événement remonte et traverse les limites Shadow DOM. detail.drawer désigne le panneau émetteur. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | La surface du portail a été actualisée. L’événement remonte et traverse les limites Shadow DOM. detail.drawer désigne le panneau émetteur. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-drawer>`, contrat `smart.drawer`, version `1.22.2` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est déjà utilisé dans des produits et peut encore évoluer. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un dialogue. Donnez-lui un libellé ou `aria-label`. Commandes clavier : `Tab`, `Shift+Tab` et `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/drawer` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-drawer` |

## Voir aussi

- [Boîte de dialogue modale](/fr/smart/overlays/modal/) documente les dialogues et le panneau latéral modal.
- [Panneau contextuel](/fr/smart/overlays/popover/) fournit un petit panneau près d’un bouton.
- Recettes : [« Structure de l’interface d’administration »](/fr/recipes/navigate/admin-frame/), [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/)
