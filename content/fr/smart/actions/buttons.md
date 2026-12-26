---
title: "Boutons"
description: "Déclenchez une action avec un bouton qui associe un libellé, une icône et un état de chargement."
---

# Boutons

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

Un bouton enregistre, envoie ou ouvre une fenêtre. Des attributs règlent son style, sa couleur, sa taille, ses icônes et l’indicateur de chargement. Utilisez le composant lorsqu’un modèle ou un script crée le bouton et que son état évolue pendant l’utilisation.

Équivalent CSS pour un balisage statique sans JavaScript : [Boutons](/fr/components/actions/buttons/).

## Exemple

:::example {id="smart-components/buttons/overview" label="Boutons côte à côte"}
:::

Un libellé suffit pour créer un bouton :

```html
<sf-button text="Enregistrer"></sf-button>
```

Vous pouvez aussi fournir le libellé sous forme de texte dans la balise ou dans un élément avec `slot="text"`.

## Quand l’utiliser

- **Bouton ou lien ?** Un bouton enregistre, envoie ou ouvre une fenêtre. Pour aller sur une autre page, utilisez un lien. Pour lui donner l’apparence d’un bouton, consultez [Lien présenté comme un bouton](#lien-présenté-comme-un-bouton).
- **Une action principale par écran.** Réservez `default` à l’action qui motive la visite. Choisissez `tonal`, `outline` ou `ghost` pour les actions secondaires.
- **Un verbe dans le libellé.** « Enregistrer » et « Envoyer le rapport » annoncent ce qui va se passer plus clairement que « OK » ou « Oui ».
- **Action à risque.** Pour une suppression, définissez `status="danger"` et précisez ce qui disparaîtra, par exemple « Supprimer le projet ».

## Usages courants

### Enregistrement avec indicateur de chargement

Pendant la requête, le bouton affiche un indicateur animé et ignore les nouvelles activations.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### Suppression

La couleur rouge de `danger` et un libellé qui nomme l’objet signalent une opération irréversible.

```html
<sf-button status="danger" icon-start="delete" text="Supprimer le projet"></sf-button>
```

Une action à risque prend trois formes. Le bouton avec bordure (`appearance="outline"`) ouvre la demande de confirmation. Le bouton sur fond plein (`default`) confirme l’action dans le dialogue. Dans une ligne de liste ou de tableau, utilisez `ghost` avec une icône.

### Bouton de menu

`menu` • [référence](#attributs)

Si plusieurs actions sont possibles sans action principale, `menu` transforme le bouton en déclencheur de menu. Une flèche termine le libellé et un clic ouvre [menu contextuel](/fr/smart/navigation/context-menu/) sous le bouton. Le choix d’une entrée émet `sf-button-select` avec `{id, entry}` ; ce bouton n’émet pas `sf-button-press`. Renseignez les entrées dans la propriété avec les mêmes objets que pour le menu contextuel.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Tableau Excel', icon: 'table_view'},
  {id: 'csv', text: 'Texte délimité', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="Choisir un format de fichier" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### Bouton scindé

`split`, `menu` • [référence](#attributs)

Le bouton scindé associe une action fréquente à plusieurs variantes. La partie avec libellé exécute l’action fréquente et émet `sf-button-press`. La flèche ouvre le menu des autres actions ; un choix émet `sf-button-select`. L’action principale ne figure pas dans le menu. Les deux parties ont la même hauteur, sont séparées par un trait de 1 px et reçoivent successivement le focus.

Seuls le bouton principal (`default` et `primary`) et le bouton ordinaire (`outline` et `on-surface`) peuvent être scindés. Pour deux actions fréquentes, utilisez deux boutons. Si aucune ne prédomine, utilisez un bouton de menu.

:::example {id="smart-components/buttons/split" label="«Ajouter un produit et enregistrer : variantes" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### Lien présenté comme un bouton

Un lien conserve son comportement même s’il ressemble à un bouton : Entrée l’active, l’ouverture dans un nouvel onglet reste possible et le navigateur affiche sa destination au survol. L’exemple écrit l’adresse dans le journal au lieu de changer de page.

:::example {id="smart-components/buttons/link" label="Liens" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/fr/guide/" appearance="outline" text="Guide"></sf-button>
```

Une adresse relative, une ancre, une URL HTTP ou HTTPS, une adresse e-mail ou un numéro de téléphone produisent un lien. Un protocole différent, comme FTP, conserve un bouton. Un lien désactivé ou en cours de chargement n’a pas d’adresse et ne permet pas de navigation.

### Envoi d’un formulaire

Comme un bouton HTML natif, le bouton d’envoi transmet son nom et sa valeur avec le formulaire.

:::example {id="smart-components/buttons/form" label="Formulaire" preview=sandbox log_console=true log_open=false}
:::

Sans `native-type="submit"`, le bouton n’envoie pas le formulaire : son type par défaut est `button`.

## Apparence

Le style, la couleur, la taille et la forme possèdent chacun leur propre attribut, avec une valeur à la fois.

### Style

`appearance` • valeur par défaut : `default` • [référence](#attributs)

Le style indique l’importance d’une action par rapport aux autres.

:::example {id="smart-components/buttons/appearance" label="Styles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `default` | action principale de l’écran, généralement unique |
| `tonal` | action importante mais secondaire |
| `outline` | action secondaire ordinaire, comme « Retour » ou « Modifier » |
| `ghost` | action discrète, sans fond ni bordure au repos, comme « Annuler » ou une commande dans une ligne de tableau ou près d’un texte |
| `plain` | outil textuel discret, près d’un texte ou d’un champ ; sans fond ni bordure même au survol, qui souligne le libellé |

Dans une barre d’outils, sur un fond coloré ou sur une image, utilisez `tonal` avec `scheme="on-surface"`.

Pour une icône sans fond dans tous les états, comme une roue dentée de réglage des colonnes dans un en-tête de tableau, utilisez [bouton à icône](/fr/smart/actions/icon-buttons/#style) avec `appearance="plain"`.

### Couleur et état

`scheme`, `status` • valeur par défaut : `scheme="primary"` • [référence](#attributs)

La couleur distingue les actions mises en avant des actions neutres. L’état indique une opération à risque.

:::example {id="smart-components/buttons/scheme" label="Couleurs" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `primary` | action mise en avant |
| `on-surface` | action neutre à côté de l’action principale, comme « Annuler » en `ghost`, ou action dans un panneau |
| `on-surface-variant` | bouton qui ressemble à un champ, par exemple une recherche près d’autres champs, en `outline` ou `tonal`. En `default`, l’apparence correspond à `on-surface` |

`status="danger"` applique le rouge des erreurs, quel que soit le schéma de couleurs, pour signaler une suppression ou une action irréversible. Le bouton conserve le comportement d’un bouton ordinaire.

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Adaptez la taille du bouton aux champs et à la ligne qui l’entourent.

:::example {id="smart-components/buttons/sizes" label="Tailles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `1/3` | espaces très denses, comme les cellules et les lignes de tableau |
| `1/2` | barres d’outils et formulaires compacts |
| `1` | formulaires, dialogues et panneaux |
| `2` | action à mettre en évidence sur la page |
| `3` | action principale d’un écran vide ou d’un écran d’accueil |

À taille égale, bouton et champ ont la même hauteur. Sur une même ligne, attribuez-leur la même taille.

### Hauteur

`height` • valeur par défaut : `default` • [référence](#attributs)

La hauteur modifie uniquement les dimensions du bouton : le texte et les icônes conservent la taille définie par `size`. Ajustez-la pour aligner le bouton avec des contrôles plus hauts ou pour le mettre en évidence sans agrandir le texte.

:::example {id="smart-components/buttons/height" label="Hauteur" preview=inline}
:::

| Valeur | Hauteur avec `size="1"` | Quand l’utiliser |
|:---|:---|:---|
| `low` | 32 | tableaux denses et panneaux |
| `default` | 40 | usage courant |
| `high` | 48 | grande action isolée |
| `highest` | 56 | action isolée de très grande taille |

Les marges latérales augmentent avec la hauteur pour conserver la distance entre le bord et l’icône. Dans une zone compacte (`data-sf-density="compact"`), tous les pas diminuent d’un cran. La hauteur est appliquée par la classe CSS du bouton : `height` lui attribue la classe `sf-button--height-{valeur}`, décrite dans [Boutons](/fr/components/actions/buttons/#hauteur).

### Arrondi

`radius` • [référence](#attributs)

Accordez l’arrondi du bouton avec les éléments voisins.

:::example {id="smart-components/buttons/radius" label="Arrondi" preview=inline}
:::

`square` supprime l’arrondi et `rounded` arrondit complètement les extrémités. Sans cet attribut, le bouton reprend l’arrondi habituel des contrôles.

### Pleine largeur

`full-width` • désactivé par défaut • [référence](#attributs)

Le bouton occupe toute la largeur du conteneur. Le libellé et l’icône restent centrés. Utilisez-le dans une colonne étroite, par exemple un formulaire de connexion, un volet ou une carte sur téléphone où les boutons sont empilés.

:::example {id="smart-components/buttons/full-width" label="Toute la largeur de la colonne" preview=inline}
:::

La hauteur reste identique. Sans cet attribut, la largeur du bouton s’adapte au libellé.

### Icônes

`icon-start`, `icon-end` • [référence](#attributs)

L’icône aide à reconnaître l’action. Placez-la avant ou après le libellé.

:::example {id="smart-components/buttons/icons" label="Icônes" preview=inline}
:::

| Attribut | Position de l’icône | Quand l’utiliser |
|:---|:---|:---|
| `icon-start` | avant le libellé | l’icône indique l’action : « Télécharger », « Ajouter » |
| `icon-end` | après le libellé | le bouton mène à la suite ou déplie une liste : « Suivant », « Plus » |

```html
<sf-button text="Télécharger le rapport" icon-start="download"></sf-button>
```

Pour une seule icône, utilisez la forme courte `icon` et indiquez sa position dans `icon-position`. Pour fournir une image personnalisée, ajoutez un élément enfant avec `slot="icon-start"` ou `slot="icon-end"`. Pour un bouton sans libellé visible, consultez [Boutons à icône](/fr/smart/actions/icon-buttons/).

### Groupe de boutons

`segment` • [référence](#attributs)

Placez les actions associées bord à bord pour former un ensemble visuel composé de plusieurs parties.

:::example {id="smart-components/buttons/segments" label="Groupes de boutons"}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `start` | premier bouton du groupe |
| `middle` | tout bouton entre le premier et le dernier |
| `end` | dernier bouton du groupe |

Donnez au groupe `role="group"` et un nom commun dans `aria-label`. L’attribut `segment` convient aux actions indépendantes : chaque bouton déclenche la sienne. Pour choisir une seule option, utilisez [Sélecteur segmenté](/fr/smart/actions/segmented/). Le composant gère déjà la sélection, le clavier et l’événement `change`.

## États

Le bouton gère lui-même le survol, l’appui et le focus. Utilisez les attributs pour les autres états.

### Bouton désactivé

`disabled` • [référence](#attributs)

Un bouton désactivé indique qu’une action est actuellement indisponible.

:::example {id="smart-components/buttons/state-disabled" label="Boutons désactivés" preview=inline}
:::

Le bouton ne répond pas et sort de l’ordre de tabulation. Expliquez à proximité pourquoi l’action est indisponible.

### Chargement

`loading` • [référence](#attributs)

Le bouton affiche un indicateur de chargement pendant l’opération et ignore les nouvelles activations.

:::example {id="smart-components/buttons/loading" label="Chargement" preview=inline}
:::

| Bouton | Position de l’indicateur |
|:---|:---|
| avec icône | à la place de l’icône initiale ; à défaut, à la place de l’icône finale |
| sans icône | sur le libellé, sans modifier la largeur du bouton |
| [icône seule](/fr/smart/actions/icon-buttons/) | à la place de l’icône |

L’indicateur grandit avec le bouton :

:::example {id="smart-components/buttons/loading-sizes" label="Chargement selon la taille du bouton" preview=inline}
:::

[indicateur de chargement](/fr/smart/feedback/spinner/) a une seule forme : un arc.

### États activé et désactivé

`pressed`, `text-pressed` • [référence](#attributs)

Un bouton à bascule active ou désactive une option, par exemple le gras ou l’ajout aux favoris.

:::example {id="smart-components/buttons/toggle" label="Boutons à bascule" preview=sandbox log_console=true log_open=false}
:::

`pressed` signale que l’option est activée, `pressed="false"` qu’elle est désactivée. Sans attribut, le bouton est ordinaire. C’est la page qui change l’état du bouton à bascule.

Si le libellé indique l’état, définissez `text-pressed` : « Ajouter aux favoris » devient « Dans les favoris » tant que le bouton est activé. Le bouton garde son apparence enfoncée et les lecteurs d’écran annoncent le nouveau libellé à la place de l’état « enfoncé ».

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="Gras"></sf-button>
<sf-button pressed="false" icon-start="star" text="Ajouter aux favoris" text-pressed="Dans les favoris"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Parcourir plusieurs valeurs

`cycle`, `theme-cycle`, `value` • [référence](#attributs)

Un bouton peut parcourir plusieurs valeurs en boucle. Chaque activation sélectionne la suivante et la dernière ramène à la première. Cela convient à la vitesse de lecture, au tri ou au thème. Activez les boutons de l’exemple pour voir `change` dans le journal. La vitesse s’affiche près de l’icône. Le tri utilise une icône distincte pour chaque valeur.

:::example {id="smart-components/buttons/cycle" label="Boutons cycliques : vitesse et tri" preview=sandbox log_console=true log_open=false}
:::

Le bouton de thème change le thème de la page. Cet exemple possède son propre thème : les changements restent limités à la démonstration.

:::example {id="smart-components/buttons/cycle-theme" label="Bouton de thème" theme_switch=true log_console=true log_open=false}
:::

`cycle` énumère les valeurs `{value, label, icon, pressed?}` et `value` indique la valeur courante. Le libellé et l’icône indiquent la valeur courante, l’infobulle donne également la suivante. Si une valeur définit `icon`, son libellé reste dans le nom accessible mais seule son icône apparaît : utilisez une icône distincte pour chaque valeur. Sans `icon`, le libellé reste visible. `icon-start` du bouton ajoute une icône commune et `aria-label` un préfixe au nom, par exemple « Vitesse : 1,5× ». `pressed: true` donne au bouton un aspect enfoncé tant que cette valeur est active. Une pression émet `change` avec `{previous, value, item}`.

```html
<sf-button icon-start="speed" aria-label="Vitesse" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1,5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` fournit un sélecteur de thème. Sans valeur, il parcourt trois modes, en commençant par le thème contraire au thème visible et en incluant le thème du système. `theme-cycle="light dark"` alterne uniquement entre clair et sombre. Un bouton cyclique ignore `pressed` et `text-pressed` lorsqu’ils accompagnent `cycle`.

## Raccourci clavier

`shortcut`, `shortcut-listen` • [référence](#attributs)

Le raccourci affiché indique comment accéder rapidement à l’action. `shortcut-listen` active le bouton au clavier. Essayez Alt+K (⌥ K sur Mac) : le bouton de recherche s’active et le journal affiche l’événement.

:::example {id="smart-components/buttons/shortcut" label="Raccourcis clavier" preview=sandbox log_console=true log_open=false}
:::

| Notation | Sur Mac | Sur les autres systèmes |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

Séparez les éléments par `+` et placez la touche en dernier. `mod` désigne Cmd sur Mac et Ctrl ailleurs. Le composant [Touches](/fr/components/content/kbd/) affiche les touches.

| Notation | Touches |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | touches de modification |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Entrée, Échap, Tab, Espace et suppression |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | flèches et navigation dans la page |
| `plus` | touche + |

Un raccourci sans modificateur, comme `/`, reste inactif pendant la saisie dans un champ.

## Utilisation en JavaScript

Créez le bouton, écoutez ses événements et configurez-le en JavaScript comme tout autre élément.

### Activation

Écoutez `sf-button-press` pour déclencher une action. Seule une activation par l’utilisateur émet cet événement.

| Déclencheur | `sf-button-press` | `click` |
|:---|:---|:---|
| clic, Entrée ou Espace sur le bouton ou le lien | oui | oui |
| raccourci `shortcut-listen` | oui | oui |
| appel de `click()` sur la balise depuis le code | non | oui |
| clic sur un lien désactivé | non | oui |
| bouton désactivé ou en cours de chargement, lien en cours de chargement | non | non |

Pour `sf-button-press`, `detail` est un objet vide. La méthode `onClick(handler)` abonne un gestionnaire à `click`.

### Propriétés et méthodes

Voici les propriétés les plus courantes. Chaque attribut possède une propriété correspondante en camelCase ; consultez [référence](#attributs).

| Propriété | Effet |
|:---|:---|
| `loading`, `disabled` | chargement et indisponibilité : `true` ou `false` |
| `pressed` | `true` ou `false` ; `undefined` pour un bouton ordinaire |
| `text` | libellé |
| `dataAttributes` | attributs `data-*` placés sur la balise : `data-add` devient `.add` |

Consultez [référence](#méthodes) pour les méthodes.

```js
const button = await SF.createAsync('button', {
  text: 'Exporter',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## Accessibilité

Le libellé donne son nom au bouton. Pour une icône seule, renseignez `aria-label` ; le composant [Boutons à icône](/fr/smart/actions/icon-buttons/) facilite cet usage :

```html
<sf-button-icon icon="close" aria-label="Fermer"></sf-button-icon>
```

Le bouton interne reçoit le focus. Tab l’atteint, Entrée et Espace l’activent. Pour lui donner le focus depuis le code, utilisez la méthode de la balise :

```js
document.querySelector('sf-button').focus();
```

Expliquez pourquoi l’action est indisponible et reliez le texte au bouton :

```html
<sf-button text="Envoyer" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">Indiquez une adresse avant l’envoi.</p>
```

Un bouton qui ouvre un panneau ou un menu indique son état ouvert ou fermé :

```js
menuButton.expanded = true; // aria-expanded="true" sur le bouton interne
```

Les touches représentées visuellement sont masquées aux lecteurs d’écran. Le bouton expose le raccourci au moyen de `aria-keyshortcuts`. Pour une action à risque, la couleur rouge complète le libellé explicite ; consultez [Suppression](#suppression).

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du bouton, de `1/3` (la plus petite) à `3` (la plus grande). |
| `height` | chaîne de caractères | `default` | `low`, `default`, `high`, `highest` | Hauteur du contrôle, indépendante de size (décision C27). size règle le texte, les icônes et l’échelle interne. height choisit la hauteur sur l’échelle adaptative : low, default, high ou highest. Ces valeurs correspondent au pas normal et aux pas voisins. Sur ordinateur : 1/3 — 24/28/32/40, 1/2 — 28/32/40/48, 1 — 32/40/48/56, 2 — 40/48/56/68, 3 — 48/56/68/80. Sur téléphone : 1/3 — 20/24/28/36, 1/2 — 24/28/36/44, 1 — 28/36/44/52, 2 — 36/44/52/64, 3 — 44/52/64/76. Les marges latérales augmentent de la moitié du gain de hauteur pour conserver la distance entre le bord et l’icône. Une zone compacte (data-sf-density) abaisse la taille d’un pas avant le choix de height. Une valeur inconnue équivaut à default et déclenche un seul avertissement dans la console. |
| `appearance` | chaîne de caractères | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | Style du bouton : `default` (fond plein), `tonal`, `outline`, `ghost` (sans fond ni bordure au repos) ou `plain`. Ce dernier ajuste le contour au contenu et reste sans fond ni bordure dans tous les états ; il convient à un outil textuel discret près d’un texte ou d’un champ. Le libellé utilise `ghost` et se souligne au survol, à l’appui, au focus clavier ou quand le menu est ouvert, comme un lien de navigation. Il correspond au style `plain` du bouton à icône. `link` est l’ancien nom de `ghost` ; `href` détermine si le bouton est un lien. L’ancien nom `surface` reste accepté jusqu’au 1er janvier 2027 : il affiche un bouton gris discret (`tonal` avec `on-surface`) et produit un avertissement par page. Pour une action à risque, choisissez `default`, `outline` ou `ghost`. Jusqu’au 1er janvier 2027, `tonal` et `surface` avec `danger` s’affichent comme `outline`. |
| `scheme` | chaîne de caractères | `primary` | `primary`, `on-surface`, `on-surface-variant` | Famille de couleurs. on-surface-variant utilise la famille on-surface avec une intensité moindre : fond et bordure on-surface, texte et icônes --sf-on-surface-variant. Ce réglage convient à un bouton de recherche ressemblant à un champ. Jusqu’au 1er janvier 2027, l’ancien nom secondary utilise on-surface et déclenche un avertissement par page. La couleur secondary reste disponible dans le noyau pour les badges, les onglets et les segments. L’attribut d’état est prioritaire lorsqu’il est défini. |
| `status` | chaîne de caractères | vide | vide, `danger` | Nature de l’action. danger indique une suppression, un abandon ou une opération irréversible. Le bouton utilise les couleurs rouges d’erreur et garde le comportement du bouton principal. error est l’ancien nom de danger pour les boutons. Seul danger est admis ; success, warning, info ou toute autre valeur laissent le bouton sans style d’état et produisent un avertissement par page. |
| `text-position` | chaîne de caractères | `center` | `start`, `center`, `end`, `justify` | Alignement du libellé si le bouton est plus large que son texte : `start` au début, `center` au centre ou `end` à la fin. |
| `text` | chaîne de caractères | vide | — | Texte du bouton, par exemple `Enregistrer`. |
| `segment` | chaîne de caractères | vide | vide, `start`, `middle`, `end` | Position dans un groupe jointif : `start`, `middle` ou `end` suppriment l’arrondi du côté des boutons adjacents. La valeur vide correspond à un bouton indépendant. |
| `icon` | chaîne de caractères | vide | par exemple `home`, `settings`, `search`, `edit`, `check`, `close` | Nom de l’icône du bouton, par exemple `edit`. |
| `icon-start` | chaîne de caractères | vide | par exemple `home`, `settings`, `search`, `edit`, `check`, `close` | Icône avant le libellé, par exemple `add`. |
| `icon-end` | chaîne de caractères | vide | par exemple `home`, `settings`, `search`, `edit`, `check`, `close` | Icône après le libellé, par exemple `arrow_forward`. |
| `icon-position` | chaîne de caractères | `start` | `start`, `end` | Position de l’icône définie par `icon` : `start` avant le libellé, `end` après. |
| `radius` | chaîne de caractères | vide | vide, `default`, `square`, `rounded` | Arrondi des angles : `square` pour des angles droits, `rounded` pour des extrémités entièrement arrondies. |
| `full-width` | oui/non | non | — | Étend l’élément sur toute la largeur du conteneur, comme `full-width` sur `sf-segmented`, et centre son contenu. Sans cet attribut, la largeur s’adapte au contenu. La hauteur reste identique. |
| `overflow` | chaîne de caractères | `wrap` | `wrap`, `truncate` | Gestion des libellés trop longs, avec les mêmes valeurs que `overflow` dans `sf-list-description`. `wrap` conserve le libellé entier par défaut. `truncate` le maintient sur une seule ligne et le tronque par des points de suspension à `max-width` ou à la largeur du conteneur, selon la plus petite valeur. Les icônes, la flèche du menu et les raccourcis gardent leur taille. En cas de troncature, l’infobulle du Framework affiche le libellé complet au survol et au focus clavier, ou `title` du composant hôte si la page le définit. L’infobulle native de `title` reste masquée pour éviter un doublon. Le nom accessible conserve le libellé intégral. Si le libellé tient dans l’espace disponible, aucune infobulle de troncature n’apparaît. |
| `max-width` | chaîne de caractères | vide | — | Avec `overflow="truncate"`, largeur maximale du bouton avant la troncature du texte. Utilisez une longueur CSS (rem, vw, `min()` ou `var(--sf-...)`). Cet attribut est prioritaire sur la variable publique `--sf-button-max-width` définie sur le bouton ou un ancêtre. Sans valeur, le bouton utilise la variable si elle est définie, sinon la largeur du conteneur. Les valeurs contenant `;` `{` `}` `<` `>` `"` ou `\` sont rejetées. |
| `loading` | oui/non | non | — | État de chargement. Un indicateur de la taille de l’icône remplace l’icône initiale ou, à défaut, la finale. Sans icône, il se superpose au libellé qui conserve son espace : la largeur du bouton reste stable. L’indicateur utilise le style de la page (`data-sf-spinner`) et la couleur du texte. Pendant l’opération, le bouton refuse les activations mais conserve son schéma de couleurs. S’il est aussi désactivé explicitement, il adopte l’apparence désactivée. |
| `disabled` | oui/non | non | — | Désactive le bouton. |
| `native-type` | chaîne de caractères | `button` | `button`, `submit`, `reset` | Type de bouton : `button`, `submit` ou `reset`, comme pour un bouton natif. |
| `form` | chaîne de caractères | vide | — | `id` du formulaire à envoyer ou à réinitialiser. Un bouton extérieur au formulaire peut ainsi l’envoyer, par exemple depuis le pied d’un assistant. Sans effet sur un bouton-lien. |
| `name` | chaîne de caractères | vide | — | Nom sous lequel `value` du bouton est transmis avec le formulaire. |
| `value` | chaîne de caractères | vide | — | Valeur transmise sous `name` si ce bouton envoie le formulaire (`next`, `skip`). Pour un bouton cyclique, il s’agit de la valeur courante ; une activation sélectionne la suivante. |
| `href` | chaîne de caractères | vide | — | Adresse de destination : le bouton devient un lien qui conserve son style de bouton et le comportement normal d’un lien, y compris l’ouverture dans un nouvel onglet. Les adresses relatives, `#ancre`, `http(s)`, `mailto` et `tel` sont acceptés. Avec une autre adresse, l’élément reste un bouton. `native-type`, `expanded` et `pressed` sont sans effet sur un lien. Un lien désactivé ou en cours de chargement ne permet pas de navigation. |
| `target` | chaîne de caractères | vide | — | Destination du lien, comme `target` sur un lien natif : `_blank` ouvre un nouvel onglet. Sans effet sur un bouton. |
| `rel` | chaîne de caractères | vide | — | Relation du lien, comme `rel` sur un lien natif. Un lien ouvert dans un nouvel onglet (`target="_blank"`) sans `rel` reçoit `noopener noreferrer` pour empêcher la nouvelle page de contrôler celle d’origine. Sans effet sur un bouton. |
| `shortcut` | chaîne de caractères | vide | — | Raccourci affiché à la fin du bouton sous forme de touches discrètes du composant kbd, de la couleur du libellé. Séparez les mots par +, par exemple `mod+k` (⌘K sur Mac, Ctrl K ailleurs), `shift+mod+p` (⇧⌘P, Ctrl Shift P), `shift+/`, `/` ou `escape`. `mod` désigne Cmd sur les plateformes Apple et Ctrl ailleurs. C’est la seule entrée : la page ne met pas les touches en forme. La valeur est aussi inscrite dans `aria-keyshortcuts` du bouton interne. L’id d’une action enregistrée dans `SF.shortcuts` (`block.duplicate`) affiche les touches de cette action. Laissez vide pour masquer les touches. |
| `shortcut-listen` | oui/non | non | — | Le bouton écoute son raccourci sur la page et s’active avec lui comme par un clic, via le registre unique de la page (`SF.shortcuts`) : de deux boutons ayant le même raccourci, seul le plus récent parmi ceux qui peuvent être activés l’est. Un raccourci qui produit un caractère n’est pas entendu tant que le focus est dans un champ modifiable ; un id d’action est affiché, mais pas écouté. |
| `shrink` | chaîne de caractères | `none` | `none`, `icon` | Réduction du bouton lorsque sa barre manque de place. `icon` conserve uniquement l’icône dans un carré de même hauteur au style `ghost`. Le nom est conservé (le texte du bouton sauf si `aria-label` le remplace), ainsi que `aria-keyshortcuts` et l’infobulle du Framework avec le texte et le raccourci (« Recherche ⌘K »). `none` empêche la réduction. `sf-header-site` avec `collapse="auto"` demande cette réduction via `data-shrunk` sur le composant hôte avant de réduire la navigation. Le bouton doit avoir une icône. |
| `expanded` | oui/non | non | — | Pour un bouton qui ouvre un panneau ou un menu : `true` indique qu’il est ouvert et `false` qu’il est fermé. Les lecteurs d’écran annoncent cet état. Sans l’attribut, aucun état d’ouverture n’est annoncé. |
| `pressed` | oui/non | non | — | État du bouton à bascule. `aria-pressed` sur le bouton interne s’accompagne d’une apparence enfoncée : fond `primary-container` et couleur associée, bordure `outline` conservée (sauf pour `ghost`, sans bordure) et icône pleine. Pour une bascule neutre, utilisez `outline` ou `ghost`. Un bouton sur fond plein (`default`), quelle que soit sa famille, utilise le niveau enfoncé de celle-ci, sa couleur et une icône pleine. Un autre style garde son apparence avec `aria-pressed` ; la console signale une fois que ce style ne convient pas à une bascule. Pour un choix unique parmi plusieurs options, utilisez sf-segmented. `pressed="false"` indique l’état inactif. Sans attribut, le bouton est ordinaire et aucun état de bascule n’est annoncé. |
| `text-pressed` | chaîne de caractères | vide | — | Libellé lorsque la bascule est activée, par exemple « Dans les favoris » au lieu d’« Ajouter aux favoris ». Le libellé lui-même annonce alors l’état. |
| `theme-cycle` | chaîne de caractères | vide | — | Sélecteur de thème intégré. Un attribut vide parcourt les trois modes prévus par D11d : d’abord le thème opposé au thème visible, puis l’autre thème, puis le thème du système. `"light dark"` alterne entre deux modes à chaque pression. Les icônes sont `contrast`, `light_mode` et `dark_mode`, et le texte suit la langue de la page, par exemple « Thème clair. Activer le thème sombre ». `cycle` est sans effet avec ce sélecteur. |
| `split` | oui/non | non | — | Avec menu, scinde le bouton en deux. Le libellé exécute l’action principale (press). La flèche, dans un carré de même hauteur nommé « Autres options : &lt;libellé&gt; », ouvre en dessous un menu aligné en fin de ligne. Tab atteint les deux parties. Sur la flèche, Entrée, Espace et Flèche bas ouvrent le menu sur sa première entrée, Flèche haut sur la dernière. Échap ferme le menu et rend le focus à la flèche. Les côtés adjacents sont droits et séparés de 1 px. Seuls le style principal (default primary) et le style ordinaire (outline) peuvent être scindés. Un bouton à risque ou un autre style redevient un bouton de menu et produit un avertissement unique. L’action principale ne se répète pas dans le menu. Sans entrées de menu, split laisse un bouton ordinaire. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du bouton, indispensable sans libellé visible. |
| `cycle` | liste | `[]` | par exemple `[{"value":"off","label":"désactivé","icon":"repeat"},{"value":"all","label":"toute la liste","icon":"repeat","pressed":true},{"value":"one","label":"une piste","icon":"repeat_one","pressed":true}]` | Bouton cyclique (D11d). Chaque activation sélectionne la valeur suivante de `{value, label, icon, pressed?}`. `value` indique la valeur courante. Le nom et l’icône indiquent cette valeur (par exemple « Vitesse : 1,5× ») et l’infobulle donne également la suivante. Après activation, une annonce polie indique la nouvelle valeur, puis `change` est émis avec `{previous, value, item}`. Les attributs de bascule `pressed` et `text-pressed` sont ignorés dans ce mode avec un avertissement unique. |
| `menu` | liste | `[]` | — | Entrées du menu ouvert par le bouton, au format de sf-menu-context : {id, text, icon?, caption?, shortcut?, disabled?, status?}, avec également des séparateurs et des titres. Avec menu seul, une activation ouvre le menu au lieu d’émettre press. Le bouton expose aria-haspopup=menu et aria-expanded et affiche expand_more à la fin si icon-end est absent. Une sélection émet select {id, entry}. Le menu est ignoré pour un lien avec href ou pour un bouton cyclique et la console le signale une fois. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires du bouton. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `onClick(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `click` sur la balise. Renvoie la balise. |
| `onFocus(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `focusin` sur la balise. Renvoie la balise. |
| `onBlur(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `focusout` sur la balise. Renvoie la balise. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `mouseenter` sur la balise. Renvoie la balise. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `mouseleave` sur la balise. Renvoie la balise. |
| `setDisabled(nextValue?: boolean)` | objet | Désactive (`true`) ou réactive (`false`) le bouton. Renvoie la balise. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-button-press` | objet vide | Activation par un clic, par Entrée ou Espace sur le bouton ou le lien, ou par le raccourci `shortcut-listen`. Aucun événement pendant le chargement ni lorsque le bouton est désactivé. |
| `change` | `{ previous: string, value: string, item: object\|null }` | Le bouton cyclique (`cycle` ou `theme-cycle`) passe à la valeur suivante après une activation de l’utilisateur. L’événement est émis sur l’élément après `press` et remonte dans le DOM. Pour un cycle de thèmes, il est émis une fois le thème appliqué. Un bouton ordinaire ne l’émet pas. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | Une entrée du menu a été choisie (menu ou split). Le menu se ferme et le focus revient au bouton déclencheur. L’événement est émis sur le composant, remonte dans le DOM et franchit la limite du Shadow DOM. L’événement sf-menu-context-select propre au menu reste interne. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-button>`, contrat `smart.button`, version `1.20.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent un bouton. Indiquez de préférence un libellé ou `aria-label`. Commandes au clavier : `Tab`, `Enter`, `Espace`, `↓`, `↑`, `Esc`. |
| [Document de mise en page](/fr/guide/layouts/building/smart-component/#contrat-déclaratif) | nœud `smart.button` ; les propriétés correspondent aux attributs du tableau précédent, sauf `root-class`, `root-style`, `cycle` et `menu` |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### Pour les développeurs

**Attributs de données.** `data-*` sur la balise est repris sur le bouton interne, qui porte les dimensions et reçoit le focus et les activations. Un attribut retiré uniquement du bouton interne réapparaît au prochain rendu. Supprimez-le avec `removeHostDataAttribute`.

```js
const inner = panel.querySelector('[data-action="save"]'); // bouton interne
const tag = inner.closest('sf-button');                    // balise du composant
tag.dataAttributes.action;                                 // 'save'
```

**Valeur du bouton.** Sur la balise, `value` contient les réglages du bouton. Le formulaire, lui, transmet l’attribut `value`.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — transmis avec le formulaire
```

**Autres attributs.** Les attributs absents de la référence sont copiés sur le bouton interne, par exemple `title` et `aria-describedby`. Les attributs de la référence, `class`, `style`, `id` et `slot` restent sur la balise.

## Voir aussi

- [Boutons à icône](/fr/smart/actions/icon-buttons/) — bouton avec une icône seule.
- [Sélecteur segmenté](/fr/smart/actions/segmented/) — choix unique avec des boutons ou des segments.
- [Boutons avec des classes CSS](/fr/components/actions/buttons/) — le même bouton en balisage statique.
- [Indicateur de chargement](/fr/smart/feedback/spinner/) — style de l’indicateur de chargement de la page.
- [Touches](/fr/components/content/kbd/) — affichage des touches d’un raccourci.
- Recettes : [« Choix par cartes »](/fr/recipes/find/choice-cards/), [« Sélection de lignes et actions groupées »](/fr/recipes/remove/bulk-actions/), [« Fiche d’enregistrement »](/fr/recipes/edit/record-card/), [« Copier »](/fr/recipes/notify/copy/), [« Bas de liste »](/fr/recipes/find/list-bottom/), [« Dialogue avec formulaire »](/fr/recipes/edit/dialog-form/), [« Passer une commande »](/fr/recipes/edit/checkout/), [« Apparence : couleurs et thème »](/fr/recipes/edit/brand-theme/), [« Barre d’outils au-dessus d’une liste »](/fr/recipes/find/list-toolbar/), [« Premiers pas »](/fr/recipes/progress/onboarding-checklist/), [« Premier affichage d’une page »](/fr/recipes/progress/first-paint/), [« Écran d’accueil et promotion »](/fr/recipes/decorate/hero-and-promo/), [« Rubrique vide et première action »](/fr/recipes/progress/empty-state/), [« Enregistrement et erreurs dans un formulaire »](/fr/recipes/edit/save-and-errors/), [« Liste d’enregistrements »](/fr/recipes/find/resource-list/), [« Liste de notifications »](/fr/recipes/notify/notifications/), [«Suppression»](/fr/recipes/remove/delete/), [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/), [« Formulaire de réglages »](/fr/recipes/edit/settings-form/)
