---
title: "Boutons à icône"
description: "Déclenchez une action avec un bouton compact qui possède une icône et un nom accessible."
---

# Boutons à icône

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

Un bouton à icône déclenche une action comme modifier, partager, fermer ou ouvrir un menu. Utilisez-le dans une barre d’outils ou une ligne de tableau lorsque l’espace est limité et que l’icône est reconnaissable. Si sa signification risque d’être ambiguë, choisissez un [bouton avec libellé](/fr/smart/actions/buttons/).

Équivalent CSS pour un balisage statique sans JavaScript : [Boutons à icône](/fr/components/actions/icon-buttons/).

## Exemple

:::example {id="smart-components/icon-buttons/overview" label="Boutons à icône côte à côte"}
:::

Indiquez une icône et un nom :

```html
<sf-button-icon icon="edit" aria-label="Modifier"></sf-button-icon>
```

L’icône ne fournit pas de nom accessible : `aria-label` est obligatoire. Vous pouvez modifier le nom après le rendu ; le bouton le reprend immédiatement.

## Quand l’utiliser

- **Icône identifiable sans libellé.** Le crayon, la corbeille, la croix et les points de suspension sont des exemples courants. Si l’utilisateur risque de devoir deviner l’action, utilisez un [bouton avec libellé](/fr/smart/actions/buttons/).
- **Espace limité.** Barre d’outils, ligne de tableau ou en-tête de carte.
- **Action répétée.** L’icône récurrente dans chaque ligne d’un tableau se repère plus vite qu’un libellé répété.
- **Nom qui indique l’action et sa cible.** Préférez « Supprimer la ligne » à « Corbeille ».

## Apparence

Comme pour les [boutons](/fr/smart/actions/buttons/#apparence), le style, la couleur, la taille et la forme ont des attributs indépendants.

### Style

`appearance` • valeur par défaut : `default` • [référence](#attributs)

Le style indique l’importance d’une action par rapport aux autres.

:::example {id="smart-components/icon-buttons/appearance" label="Styles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `default` | action principale du panneau |
| `tonal` | action importante mais secondaire |
| `outline` | action secondaire à côté de l’action principale |
| `ghost` | action discrète, sans fond ni bordure au repos, dans une ligne de tableau, un en-tête de fenêtre ou de carte, ou près d’un texte |
| `plain` | sans fond ni bordure dans tous les états ; seule la couleur de l’icône change. Convient à une icône dans un champ, un bouton d’aide, une commande de copie dans un bloc de code ou un réglage de colonnes dans un tableau |
| `toggle` | bascule discrète dans une rangée de contrôles : affichage d’une liste, panneau ou favoris. Sans fond à l’arrêt ; une fois activée (`pressed`), elle prend un fond principal discret et une fine bordure, avec une icône toujours en contour |

### Couleur et état

`scheme`, `status` • valeur par défaut : `scheme="primary"` • [référence](#attributs)

La couleur distingue les actions mises en avant des actions neutres. L’état indique une opération à risque.

:::example {id="smart-components/icon-buttons/scheme" label="Couleurs" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `primary` | action mise en avant |
| `on-surface` | actions neutres dans une ligne ou une barre d’outils |
| `on-surface-variant` | bouton discret près d’un champ ou dans l’en-tête d’un panneau ; avec `default`, il apparaît comme `on-surface` |

`status="danger"` applique le rouge des erreurs pour une suppression ou une opération irréversible. Le comportement du bouton reste ordinaire.

### Icône

`icon`, `filled`, `kind` • valeur par défaut : `icon="add"` • [référence](#attributs)

L’icône indique l’action. Une icône pleine peut signaler un état actif. Le bouton de fermeture dessine sa propre croix.

:::example {id="smart-components/icon-buttons/content" label="Icônes" preview=inline}
:::

| Attribut | Effet |
|:---|:---|
| `icon` | nom d’une icône Material Symbols |
| `filled` | variante pleine de la même icône, par exemple pour un favori actif |

Pour fournir une image personnalisée, ajoutez un élément enfant avec `slot="icon"`.

Pour la fermeture, utilisez le composant dédié : [`<sf-button-close>`](/fr/smart/actions/close/).

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Adaptez la taille du bouton aux champs et à la ligne qui l’entourent.

:::example {id="smart-components/icon-buttons/sizes" label="Tailles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `1/3` | espaces très denses, comme les cellules et les lignes de tableau |
| `1/2` | barres d’outils et formulaires compacts |
| `1` | formulaires, dialogues et panneaux |
| `2` | action à mettre en évidence sur la page |
| `3` | action principale d’un écran vide |

Un bouton à icône a la même hauteur qu’un bouton avec libellé ou un champ de la même taille.

### Arrondi

`radius` • [référence](#attributs)

Accordez l’arrondi du bouton avec les éléments voisins.

:::example {id="smart-components/icon-buttons/radius" label="Arrondi" preview=inline}
:::

`square` supprime l’arrondi, `rounded` transforme le bouton en cercle. Sans attribut, le bouton conserve l’arrondi habituel des contrôles.

### Groupe de boutons

`segment` • [référence](#attributs)

Placez les boutons associés bord à bord pour former un ensemble visuel. Chaque bouton conserve sa propre action.

:::example {id="smart-components/icon-buttons/segments" label="Boutons à icône jointifs"}
:::

Pour les valeurs de `segment` et les règles d’accessibilité, consultez [boutons](/fr/smart/actions/buttons/#groupe-de-boutons). Si les boutons permettent de choisir une option exclusive, par exemple l’alignement du texte, utilisez [Sélecteur segmenté](/fr/smart/actions/segmented/).

### Compteur et point

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [référence](#attributs)

Un compteur au coin du bouton indique le nombre de nouveautés. Un point signale simplement leur présence.

:::example {id="smart-components/icon-buttons/badge" label="Compteur et point" preview=inline}
:::

| Attribut | Effet |
|:---|:---|
| `badge-count` | nombre supérieur à `0` ; `0` ou la valeur vide masque le compteur |
| `badge-dot` | point sans nombre : nouveautés disponibles |
| `badge-cap` | seuil, par défaut `99` ; une valeur supérieure s’affiche sous la forme `99+` |
| `badge-label` | libellé personnalisé à la place de « non lus » : séparez les formes par `\|` et utilisez `{count}` à la place du nombre |

Le compteur s’adapte à la taille du bouton. Aux tailles `1/3` et `1/2`, il devient un point :

:::example {id="smart-components/icon-buttons/badge-sizes" label="Compteur selon la taille" preview=inline}
:::

Le nombre exact figure toujours dans le nom du bouton, par exemple « Notifications, 3 non lues ». Pour le fonctionnement du compteur, consultez [Badge ancré](/fr/components/feedback/badges/#badge-ancré).

## États

Le bouton gère lui-même le survol, l’appui et le focus. Utilisez les attributs pour les autres états.

### Bouton désactivé

`disabled` • [référence](#attributs)

Un bouton désactivé indique qu’une action est actuellement indisponible.

:::example {id="smart-components/icon-buttons/state-disabled" label="Boutons désactivés" preview=inline}
:::

Le bouton ne répond pas et sort de l’ordre de tabulation. Expliquez à proximité pourquoi l’action est indisponible.

### Chargement

`loading` • [référence](#attributs)

Pendant l’opération, un indicateur animé remplace l’icône et le bouton ignore les nouvelles activations.

:::example {id="smart-components/icon-buttons/loading" label="Chargement selon la taille du bouton" preview=inline}
:::

L’indicateur occupe la place exacte de l’icône : les dimensions et le nom du bouton restent stables. [indicateur de chargement](/fr/smart/feedback/spinner/) a une seule forme, un arc.

### États activé et désactivé

`pressed`, `label-pressed` • [référence](#attributs)

Un bouton à bascule active ou désactive une option, par exemple le gras ou l’ajout aux favoris.

:::example {id="smart-components/icon-buttons/toggle" label="Boutons à bascule" preview=sandbox log_console=true log_open=false}
:::

`pressed` signale que l’option est activée, `pressed="false"` qu’elle est désactivée. Sans attribut, le bouton est ordinaire. C’est la page qui change l’état du bouton à bascule.

Dans une rangée de sélecteurs d’affichage ou de panneau, utilisez `appearance="toggle"`. À l’état actif, le bouton combine un fond principal discret avec une bordure intérieure `primary` de 1 px. L’icône conserve son contour : deux indices distinguent ainsi l’état actif.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="Liste"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="Cartes"></sf-button-icon>
```

Si le nom du bouton indique l’état, définissez `label-pressed`. « Ajouter aux favoris » devient « Retirer des favoris » quand le bouton est activé. Son apparence enfoncée demeure, et les lecteurs d’écran annoncent le nouveau nom au lieu de « enfoncé ».

```html
<sf-button-icon pressed="false" icon="star" aria-label="Ajouter aux favoris" label-pressed="Retirer des favoris"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Parcourir plusieurs valeurs

`cycle`, `theme-cycle`, `value` • [référence](#attributs)

Un bouton cyclique parcourt plusieurs valeurs. Une pression sélectionne la suivante et la dernière ramène à la première, par exemple pour le mode de répétition ou le thème. Activez les boutons de l’exemple pour voir `change` dans le journal.

:::example {id="smart-components/icon-buttons/cycle" label="Boutons cycliques" preview=sandbox log_console=true log_open=false}
:::

Le site de documentation fixe le thème de ces démonstrations : le bouton de cet exemple ne change pas le thème et n’émet pas `change`. Sur votre page, chaque activation passe au thème suivant.

`cycle` énumère les valeurs `{value, label, icon, pressed?}` et `value` indique la valeur courante. Le nom et l’icône indiquent celle-ci (par exemple « Répéter une piste »), et l’infobulle indique aussi la suivante. Le cycle n’a pas besoin de `aria-label`. Une activation émet `change` avec `{previous, value, item}`.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"Répétition désactivée","icon":"repeat"},{"value":"one","label":"Répéter une piste","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` fournit le sélecteur de thème de la page, comme pour [boutons](/fr/smart/actions/buttons/#parcourir-plusieurs-valeurs). `pressed` et `label-pressed` sont sans effet en présence de `cycle`.

## Utilisation en JavaScript

Créez le bouton, écoutez ses événements et configurez-le en JavaScript comme tout autre élément.

### Activation

`native-type` • valeur par défaut : `button` • [référence](#attributs)

L’activation émet `click`. Un bouton avec `native-type="submit"` envoie le formulaire comme un bouton d’envoi natif.

:::example {id="smart-components/icon-buttons/press" label="Activation et formulaire" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)` abonne un gestionnaire à `click` et renvoie l’élément.

### Propriétés et méthodes

| Propriété ou méthode | Effet |
|:---|:---|
| `loading`, `disabled`, `pressed` | états : `true` ou `false` |
| `setDisabled(true)` | désactive le bouton et renvoie l’élément |
| `dataAttributes` | attributs `data-*` définis sur la balise |

Consultez [référence](#méthodes) pour les autres options.

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: 'Supprimer la ligne',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## Accessibilité

Chaque bouton doit avoir un nom dans `aria-label`. Précisez l’action et, si plusieurs boutons se côtoient, l’objet concerné. Par exemple « Supprimer la ligne » décrit mieux l’action que « Corbeille ». L’icône est masquée aux lecteurs d’écran.

Le bouton interne reçoit le focus. Tab l’atteint, Entrée et Espace l’activent. L’anneau de focus apparaît au clavier et reste masqué lors d’un clic de souris. Pour donner le focus depuis le code, appelez la méthode de la balise :

```js
document.querySelector('sf-button-icon').focus();
```

Un bouton à bascule communique son état via `aria-pressed` et peut donc conserver le même nom quand on l’active.

L’infobulle SIMAI Framework affiche le nom du bouton après 0,5 s de survol immobile, immédiatement au focus clavier ou après un appui prolongé sur écran tactile. `Escape` la masque. `tooltip` personnalise son texte et `tooltip="off"` la désactive si le nom est déjà visible à proximité.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `kind` | chaîne de caractères | `icon` | `icon`, `close` | Fonction du bouton : `icon` pour une action ordinaire, `close` pour fermer. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille de l’icône et pas du contrôle : `1` par défaut. À côté d’une valeur textuelle, choisissez le pas de la ligne : `size="1/2"` près du texte `1/2` (32 px, icône de 20 px) et `1` près du texte `1` (40 px, icône de 24 px). Dans une rangée de boutons ou dans un champ, utilisez la taille correspondante. La densité ajuste le bouton en même temps que la ligne (C103). |
| `height` | chaîne de caractères | `default` | `low`, `default`, `high`, `highest` | Hauteur du contrôle, comme pour `sf-button`. `size` règle l’icône et l’échelle interne. `height` choisit une hauteur parmi `low`, `default`, `high` et `highest`, le pas normal et les pas voisins. Le bouton reste carré : les quatre marges évoluent ensemble. Sur ordinateur : 1/3 — 24/28/32/40, 1/2 — 28/32/40/48, 1 — 32/40/48/56, 2 — 40/48/56/68, 3 — 48/56/68/80. Sur téléphone : 1/3 — 20/24/28/36, 1/2 — 24/28/36/44, 1 — 28/36/44/52, 2 — 36/44/52/64, 3 — 44/52/64/76. Une zone compacte (`data-sf-density`) abaisse les pas d’un cran. `kind="close"` utilise les mêmes hauteurs. Une valeur inconnue équivaut à `default`. |
| `appearance` | chaîne de caractères | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | Styles, du plus visible au plus discret : `default` (fond plein), `tonal`, `outline`, `ghost` (sans fond ni bordure avant le survol ou le focus) et `plain`. Ce dernier reste sans fond ni bordure ; seule la couleur de l’icône varie : `on-surface-variant` au repos, `on-surface` au survol, `primary` à l’appui. Il convient aux actions dans un champ, aux boutons d’aide et à la copie dans un bloc de code. `plain` reste neutre quel que soit le schéma ou l’état. `toggle` est une bascule discrète pour les rangées de contrôles. À l’arrêt, elle utilise `ghost`, sans fond, avec une icône `on-surface-icon` et un fond de surface au survol. Une fois activée (`pressed`), elle associe un fond `primary-container` à une bordure intérieure `primary` de 1 px ; l’icône conserve son contour. Elle reste neutre pour tous les schémas et états. `link` est l’ancien nom de `ghost`. `surface` est retiré et s’affiche comme `tonal` avec `on-surface`. Pour une action à risque, utilisez `default`, `outline` ou `ghost`. Jusqu’au 1er janvier 2027, `tonal` et `surface` associés à `danger` s’affichent comme `outline` avec un avertissement unique dans la console. |
| `scheme` | chaîne de caractères | `primary` | `primary`, `on-surface`, `on-surface-variant` | Couleur du bouton (C15). `primary` : couleur principale ; `on-surface` : couleur neutre du texte ; `on-surface-variant` : couleur neutre plus discrète pour un en-tête de fenêtre, une ligne de tableau ou l’effacement d’un champ. Au survol, l’icône passe à `on-surface`. Sur un bouton à fond plein, `on-surface-variant` apparaît comme `on-surface` pour préserver le contraste sur fond sombre. `secondary` est retiré et s’affiche comme `on-surface-variant`. `status` indique la nature de l’action et son état a priorité sur la couleur. |
| `status` | chaîne de caractères | vide | vide, `danger` | Nature de l’action. danger signale une suppression, un abandon ou une opération irréversible. Le bouton utilise les couleurs rouges d’erreur et garde le comportement du bouton principal. error est l’ancien nom de danger. Seul danger est admis pour un bouton à icône. Une autre valeur, y compris success, warning ou info, laisse le bouton sans style d’état et produit un avertissement par page. |
| `segment` | chaîne de caractères | vide | vide, `start`, `middle`, `end` | Position dans le groupe de boutons, définie par le groupe lui-même. |
| `icon` | chaîne de caractères | `add` | — | Nom de l’icône du bouton, par exemple `edit`. |
| `filled` | oui/non | non | — | Affiche l’icône pleine au lieu du contour. |
| `radius` | chaîne de caractères | vide | vide, `default`, `square`, `rounded` | Arrondi des angles : `square` pour des angles droits, `rounded` pour des extrémités entièrement arrondies. |
| `loading` | oui/non | non | — | Pendant le chargement, un indicateur remplace l’icône et le bouton reste inactif. |
| `disabled` | oui/non | non | — | Désactive le bouton. |
| `native-type` | chaîne de caractères | `button` | `button`, `submit`, `reset` | Comportement dans un formulaire : `button` sans action de formulaire, `submit` pour l’envoyer, `reset` pour le réinitialiser. |
| `href` | chaîne de caractères | vide | — | Adresse de destination. Le bouton à icône produit un lien (`<a href>`) avec son apparence habituelle, comme href sur sf-button. Par exemple, une icône discrète « Télécharger &lt;nom&gt; » en fin de ligne est un véritable lien vers le fichier. Les adresses relatives, ancres et protocoles HTTP(S), mailto et tel sont acceptés ; tout autre protocole conserve un bouton. native-type, pressed et les valeurs cycliques sont ignorés. En état disabled ou loading, le lien perd href et expose aria-disabled. Comme pour un bouton, aria-label fournit son nom accessible. |
| `target` | chaîne de caractères | vide | — | Destination du lien, comme `target` sur un lien natif : `_blank` ouvre un nouvel onglet. Sans effet sur un bouton. |
| `rel` | chaîne de caractères | vide | — | Relation du lien, comme `<a rel>`. Sans rel explicite, un lien qui s’ouvre dans un nouvel onglet (target _blank) reçoit noopener noreferrer. Sans effet sur un bouton. |
| `download` | chaîne de caractères | vide | — | Pour un lien avec href, déclenche le téléchargement comme `<a download>`. Fournissez le nom d’enregistrement, ou un attribut vide pour reprendre le nom du serveur. Sans effet sur un bouton. |
| `badge-count` | chaîne de caractères | vide | — | Nombre dans le badge, par exemple `5`. `0` ou la valeur vide masque le badge. Au-delà de `badge-cap`, le nombre s’affiche avec un signe plus, par exemple « 99+ ». Le nombre exact reste annoncé aux lecteurs d’écran et visible dans l’infobulle. Sur les boutons de tailles `1/3` et `1/2`, un point remplace le nombre. |
| `badge-dot` | oui/non | non | — | Affiche un point pour signaler une nouveauté sans afficher de nombre. Si `badge-count` est défini, sa valeur apparaît sous forme de point. Les lecteurs d’écran annoncent une nouveauté ; `badge-label` permet de personnaliser le texte. |
| `badge-cap` | nombre entier | `99` | à partir de 1 | Seuil du compteur. Au-delà, ajoute un signe plus, par exemple « 99+ ». |
| `badge-label` | chaîne de caractères | vide | — | Texte du badge dans l’infobulle et pour les lecteurs d’écran. Pour un point, indiquez une phrase complète, par exemple « Nouveautés disponibles ». Pour un nombre, séparez les formes par une barre verticale et utilisez `{count}` à la place du nombre, par exemple `{count} nouveau\|{count} nouveaux\|{count} nouveaux`. |
| `pressed` | oui/non | non | — | État du bouton à bascule. `aria-pressed` sur le bouton interne s’accompagne d’un fond `primary-container`, de sa couleur et de la bordure `outline` (sauf pour `ghost`, sans bordure), avec une icône pleine. Pour une bascule neutre, choisissez `outline` ou `ghost`. Un bouton à fond plein (`default`), dans tout schéma, utilise le niveau enfoncé de son schéma, sa couleur et l’icône pleine. Quand `toggle` est actif, le fond `primary-container` et la bordure intérieure `primary` de 1 px accompagnent une icône en contour. Un autre style conserve son apparence avec `aria-pressed` et produit un avertissement unique. Pour un choix exclusif, utilisez sf-segmented. `pressed="false"` indique l’état inactif ; sans attribut, le bouton est ordinaire et aucun état de bascule n’est annoncé. |
| `label-pressed` | chaîne de caractères | vide | — | Nom accessible lorsque la bascule est activée, par exemple « Retirer des favoris » au lieu d’« Ajouter aux favoris ». Si cette valeur est définie, c’est le nom lui-même qui annonce l’état. |
| `tooltip` | chaîne de caractères | vide | — | Le bouton affiche son nom dans une infobulle du Framework (C160, point 1) après 0,5 s de survol immobile, immédiatement au focus clavier ou après un appui tactile prolongé. L’infobulle apparaît sous le bouton, ou au-dessus près du bord inférieur, et disparaît avec Échap ou un clic. Le texte reprend le nom (`aria-label`, nom de la bascule activée ou valeurs courante et suivante du cycle), ou `title` du composant hôte si la page le définit. Dans ce cas, l’infobulle native du navigateur est masquée. Le composant crée sa propre infobulle seulement au premier survol, au focus ou à l’appui prolongé. Si la page a déjà associé une aide avec `data-tooltip`, elle la conserve. `"off"` désactive l’infobulle, par exemple si le nom est visible à proximité ou si le bouton ouvre déjà une explication (« ? » de sf-help-mark). |
| `theme-cycle` | chaîne de caractères | vide | — | Sélecteur de thème intégré. Un attribut vide parcourt les trois modes prévus par D11d : d’abord le thème opposé au thème visible, puis l’autre thème, puis le thème du système. `"light dark"` alterne entre deux modes à chaque pression. Les icônes sont `contrast`, `light_mode` et `dark_mode`, et le texte suit la langue de la page, par exemple « Thème clair. Activer le thème sombre ». `cycle` est sans effet avec ce sélecteur. |
| `value` | chaîne de caractères | vide | — | Valeur courante du cycle (son `value`), remplacée par la suivante à chaque activation. Lisez-la dans l’attribut ou dans `change`. La propriété `value` continue de renvoyer les réglages. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible pour les lecteurs d’écran. |
| `button-attributes` | objet | — | — | Attributs du bouton dans un modèle personnalisé du projet. Le modèle intégré les ignore. |
| `cycle` | liste | `[]` | par exemple `[{"value":"off","label":"désactivé","icon":"repeat"},{"value":"all","label":"toute la liste","icon":"repeat","pressed":true},{"value":"one","label":"une piste","icon":"repeat_one","pressed":true}]` | Bouton cyclique (D11d). `{value, label, icon, pressed?}` énumère les valeurs et `value` indique la valeur courante. Le nom et l’icône indiquent cette valeur (« Répéter une piste »), et l’infobulle donne aussi la suivante. Après activation, une annonce polie indique la nouvelle valeur, puis `change` est émis avec `{previous, value, item}`. Les attributs de bascule `pressed` et `label-pressed` sont ignorés et la console le signale une fois. |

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
| `setButtonAttributes(attributes?: object)` | objet | Définit les attributs du bouton dans un modèle personnalisé du projet et renvoie la balise. Le modèle intégré ignore ces attributs. |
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
| `change` | `{ previous: string, value: string, item: object\|null }` | Le bouton cyclique (`cycle` ou `theme-cycle`) passe à la valeur suivante après une activation de l’utilisateur. L’événement est émis sur l’élément après `press` et remonte dans le DOM. Pour un cycle de thèmes, il est émis une fois le thème appliqué. Un bouton ordinaire ne l’émet pas. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-button-icon>`, contrat `smart.button-icon`, version `1.14.3` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent un bouton. Indiquez un libellé ou `aria-label`. Commandes au clavier : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-icon` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-icon` |

### Pour les développeurs

**Attributs de données.** `data-*` de la balise est repris sur le bouton interne, qui porte les dimensions et reçoit le focus et les activations. Le sélecteur `[data-…]` retrouve donc le bouton interne. La balise n’a pas de zone propre ; `closest('sf-button-icon')` permet de la retrouver. Un attribut retiré uniquement du bouton interne revient au rendu suivant. Supprimez-le avec `removeHostDataAttribute`.

```js
const inner = menu.querySelector('[data-search-toggle]'); // bouton interne
const tag = inner.closest('sf-button-icon');              // balise du composant
tag.dataAttributes.searchToggle;                          // valeur de l’attribut
```

`focus()` et `blur()` sur la balise sont transmis au bouton interne.

## Voir aussi

- [Boutons](/fr/smart/actions/buttons/) — bouton avec libellé.
- [Bouton de fermeture](/fr/smart/actions/close/) — croix pour fermer une fenêtre, un panneau ou un message.
- [Boutons à icône avec des classes CSS](/fr/components/actions/icon-buttons/) — le même bouton en balisage statique.
- Recettes : [« Structure de l’interface d’administration »](/fr/recipes/navigate/admin-frame/), [« Fiche d’enregistrement »](/fr/recipes/edit/record-card/), [« Copier »](/fr/recipes/notify/copy/), [« Liste de notifications »](/fr/recipes/notify/notifications/), [«Suppression»](/fr/recipes/remove/delete/), [« En-tête du site »](/fr/recipes/navigate/site-header/)
