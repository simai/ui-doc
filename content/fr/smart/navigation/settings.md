---
title: "Réglages"
description: "Réglez des options, des interrupteurs et des curseurs dans un panneau compact, depuis un bouton ou directement dans la page."
---

# Réglages

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

Un panneau de réglages regroupe les préférences que l’on modifie sur place, par exemple le thème et la taille du texte d’une liseuse, la densité d’un tableau ou les sons d’une messagerie. Chaque entrée de données conserve sa valeur. La page applique le résultat, par exemple un thème sombre. Pour une ou deux préférences mêlées à des commandes, utilisez les lignes à valeur du [Menu contextuel](/fr/smart/navigation/context-menu/).

## Exemple

:::example {id="smart-components/settings/overview" label="Réglages" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Balisage

Déclarez les réglages dans `items`. Le serveur peut insérer un bloc JSON dans l’élément ; un script peut affecter la propriété `settings.items = [...]`. Placez le bouton qui ouvre le panneau dans l’élément sans attribut `slot` :

```html
<sf-settings look="drill" label="Préférences de lecture">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="Préférences de lecture"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "Thème", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "Comme sur l’appareil", "icon": "computer"},
        {"id": "light", "text": "Clair", "icon": "light_mode"},
        {"id": "dark", "text": "Sombre", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "Son", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

Le champ `type` détermine la ligne.

| `type` | Ligne | `value` |
|:---|:---|:---|
| `switch` | Libellé et interrupteur | `true` ou `false` |
| `choice` | Libellé et options `options: [{id, text, icon?}]` | `id` de l’option sélectionnée |
| `range` | Libellé, curseur et valeur numérique avec `min`, `max`, `step` et `unit` | nombre |
| `color` | Pastille de la couleur actuelle et libellé ; sous-niveau avec les teintes de la palette et « Couleur personnalisée… » ; `options`, `custom` | Nom de la teinte (`blue`) ou code `#rrggbb` |
| `heading` | Titre de section | — |
| `separator` | Séparateur | — |
| `group` | Groupe de réglages `items` sous le titre `text` | — |

Chaque réglage possède `id` pour les événements et les méthodes, ainsi que `text`. `icon`, `caption` (seconde ligne sous le libellé) et `disabled` sont facultatifs. Le réglage conserve lui-même sa valeur. La propriété `values` fournit toutes les valeurs sous forme de dictionnaire : `{theme: 'dark', font: 'm', sound: true}`.

Le composant utilise [Menu contextuel](/fr/smart/navigation/context-menu/) pour ses lignes, ses commutateurs, ses choix, ses curseurs et son comportement clavier. Les variables publiques du menu s’appliquent au panneau.

## Variantes

### Style

`look` • valeur par défaut : `drill` • [référence](#attributs)

`look` propose deux façons de présenter les mêmes données. La troisième présentation, `panel`, est dédiée aux réglages de liste. L’ancien nom `tiles` est interprété comme `drill` jusqu’au 1er janvier 2027. Ses interrupteurs sont affichés en lignes.

#### drill : navigation par niveaux

Dans la présentation par défaut, la valeur apparaît en petit sous le libellé et un chevron termine la ligne. Activez la ligne pour afficher ses options dans le même panneau, avec un bouton de retour. Chaque option occupe toute la largeur. Un fond léger indique la sélection, sans coche. L’interrupteur reste sur sa ligne. Ce mode convient à de nombreuses options ou à de longs libellés, notamment pour le thème, la langue et la taille du texte.

:::example {id="smart-components/settings/drill" label="Navigation par niveaux" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### rows : commandes en ligne

Le libellé précède les commandes : choix courts côte à côte, interrupteur ou curseur. Tous sont visibles sans changer de niveau. Cette disposition convient aux réglages d’un tableau ou d’une liste.

:::example {id="smart-components/settings/rows" label="Lignes" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### panel : panneau de réglages d’une liste

`look`, `apply`, `search` • [référence](#attributs)

`look="panel"` regroupe les réglages de filtre, de colonnes et d’ordre d’une liste ou d’un tableau. Placez le bouton dans `sf-settings`. Le panneau s’ouvre sous le bouton, au-dessus de la page. Sur téléphone, il s’ouvre depuis le bas de l’écran.

- **Sections ou onglets.** Les groupes (`type: 'group'`) forment des sections qui défilent ensemble. Si la recherche est activée et qu’un groupe contient une liste de champs, les groupes deviennent des onglets.
- **Liste de champs.** `type: 'fields'` présente une longue liste à cocher, par exemple les colonnes d’un tableau. Un fond clair du thème et une coche en fin de ligne marquent un champ sélectionné. Avec `sortable`, changez l’ordre par la poignée en début de ligne ou avec `Alt` et les flèches. Avec `pinnable`, une punaise épingle le champ en tête.
- **Recherche.** `search` ajoute au-dessus des lignes un champ qui les filtre pendant la saisie. La recherche est recommandée à partir de dix lignes.
- **Application immédiate ou par bouton.** `apply="instant"` (par défaut) applique chaque changement immédiatement et affiche « Réinitialiser » en bas. Avec `apply="button"`, les modifications restent dans le panneau jusqu’à « Appliquer (N) ». Le fermer sans les appliquer les abandonne.

:::example {id="smart-components/settings/panel" label="Filtre et colonnes" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="Filtre">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtre"></sf-button>
</sf-settings>
```

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`1` (par défaut) donne des lignes de 40 px. `1/2` les réduit à 32 px. Un écran dense se définit par la zone (voir « Densité » ci-dessous), et non par `size`. La largeur du panneau reste identique.

:::example {id="smart-components/settings/sizes" label="Tailles 1/2 et 1" preview=sandbox}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), les lignes du panneau descendent d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/settings/density" label="Normale et compacte" preview=inline}
:::

## États

### Indisponible

Définir `disabled` sur un paramètre pour désactiver sa ligne. Les touches fléchées le sautent et sa valeur reste inchangée. Sur une option de choix, `disabled` n’affecte que cette option.

:::example {id="smart-components/settings/state-disabled" label="Indisponible" preview=sandbox}
:::

## Comportement

### Depuis un bouton ou dans la page

Avec un bouton, le panneau s’ouvre au-dessus de la page. Le déclencheur peut être un enfant sans attribut `slot` (emplacement `trigger`) ou un élément désigné dans `for` par son `id` ou plusieurs `id` séparés par des espaces. Le panneau s’affiche sous le bouton dans la couche supérieure et échappe au découpage des zones de défilement. `Escape` ou un clic extérieur le ferme et rend le focus au bouton.

```html
<sf-button id="table-view-settings" icon-start="tune" text="Style"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="Affichage du tableau">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="Bouton" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

Sans bouton ni `for`, le panneau reste ouvert dans la page, par exemple dans une colonne latérale ou une page de réglages.

### Thème et couleur

`type: color` • [référence](#attributs)

Le thème et la couleur sont regroupés dans un même menu compact. La ligne de couleur commence par une pastille et indique le nom sous le libellé. Le niveau suivant présente dix teintes et « Couleur personnalisée… ». Ce choix ferme le menu et ouvre [Couleurs](/fr/smart/forms/color/) sur la couleur personnalisée. La valeur est le nom d’une teinte (`blue`) ou un code de couleur (`#00838f`). `options` définit une autre palette et `custom: false` masque la couleur personnalisée.

Le menu contient des valeurs. La page applique le thème avec `theme-light` ou `theme-dark` sur sa région et applique la palette générée par `SF.ThemePalette`. Voir l’onglet JavaScript.

:::example {id="smart-components/settings/theme-color" label="Thème et couleur dans le menu des paramètres." preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### Largeur

Les trois présentations ont une largeur de 280 px. Un long libellé passe à la ligne. Une longue valeur est tronquée par des points de suspension et reste lisible dans une infobulle. `--sf-context-menu-inline-size` permet de changer la largeur.

:::example {id="smart-components/settings/long" label="Longs titres et valeurs" preview=sandbox}
:::

### Téléphone et ordinateur

`device` • valeur par défaut : `auto` • [référence](#attributs)

Limitez une entrée, une option ou un champ à une disposition avec `devices: ['phone']` ou `devices: ['desktop']`. Dans l’autre disposition, l’entrée est masquée et conserve sa valeur dans `values`, lors d’une réinitialisation et dans `remember`. Le menu choisit `phone` sous 600 px de largeur disponible et `desktop` à partir de 600 px. Il mesure le conteneur dimensionné le plus proche ou, à défaut, la page (voir [Écrans tactiles](/fr/guide/size-and-type/touch-screens/)). Un hôte qui connaît sa disposition peut définir `device="phone"` ou `device="desktop"`.

Une liste avec `phoneSwitch: true` règle les colonnes sur ordinateur et téléphone. La case règle l’ordinateur et l’interrupteur « Sur téléphone » règle le téléphone (`phone` de l’option). L’ordre est commun. La valeur est alors `[{id, checked, pinned, phone}]`. Une option avec `phoneSwitch: false` (colonne système) réserve l’emplacement de l’interrupteur sans l’afficher. Sur écran tactile, sa cible mesure 44 px.

:::example {id="smart-components/settings/phone-columns" label="Colonnes sur ordinateur et téléphone" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: 'Colonnes', items: [{
  id: 'columns', type: 'fields', text: 'Colonnes', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: 'Commande', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: 'Client', checked: true, phone: true},
    {id: 'manager', text: 'Responsable', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'Texte sur une ligne', value: false, devices: ['desktop']}];
```

### Modifier une valeur

Un changement d’utilisateur émet d’abord une demande, puis une notification.

| Événement | Quand |
|:---|:---|
| `sf-settings-change` | Un utilisateur demande un changement avant que la valeur soit écrite. Annulable. `{id, value, previous, item}` |
| `sf-settings-changed` | La valeur est écrite et affichée. `{id, value, previous, item}` |
| `sf-settings-reset` | Demande annulable de rétablissement des valeurs déclarées |

La page applique le réglage sur `sf-settings-changed`. Pour attendre l’accord du serveur, annulez `sf-settings-change` et appelez `setValue` lorsque le serveur accepte. Entre-temps, la ligne conserve sa valeur précédente. Les événements internes du menu restent dans le composant.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

Dans l’exemple, le serveur accepte toutes les modifications sauf l’activation des notifications push. Leur interrupteur reste désactivé.

:::example {id="smart-components/settings/server" label="Serveur" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Méthodes

| Méthode | Rôle | Résultat |
|:---|:---|:---|
| `setValue(id, value)` | Écrire un réglage sans émettre d’événements. | `applied` ; `refused` avec `not-found` pour un réglage inconnu ou `invalid` pour une valeur incompatible |
| `setAll(values)` | Définit en une fois les valeurs de `{id: valeur}`, par exemple lors d’une restauration depuis le stockage. Aucun événement. | `{outcome: 'applied', count}` ; `refused` avec `not-found` si aucun `id` ne correspond à un réglage |
| `show(id)` | Ouvre le panneau flottant et, en mode `drill`, les niveaux menant au réglage, puis place le focus sur celui-ci | `applied`, `refused` avec `not-found`, `unavailable` avec `no-trigger`, ou `cancelled` si l’ouverture a été annulée |
| `reset()` | Demande `sf-settings-reset`, restaure les valeurs déclarées et émet `sf-settings-changed` pour chaque réglage modifié | `{outcome: 'applied', count}` ou `cancelled` |

Les valeurs déclarées sont celles fournies initialement par la page dans `items`.

:::example {id="smart-components/settings/api" label="Méthodes" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Mémoriser la langue

`remember="<nom>"` conserve les valeurs comme préférence utilisateur, à la clé `sf-settings/<nom>` dans `SF.Preferences`. Le navigateur les stocke dans `localStorage` sous le nom `sf-pref:sf-settings/<nom>` ; l’hôte qui enregistre les préférences (`SF.Preferences.useHost`) les reçoit également. Chaque changement les enregistre et le composant les restaure avant le premier rendu, sans état intermédiaire ni événement. La page lit `values` dès que l’élément est défini.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

Modifiez les réglages puis cliquez sur « Recréer ». Un nouvel élément avec les mêmes valeurs déclarées affiche les préférences enregistrées.

:::example {id="smart-components/settings/remember" label="Valeurs" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Accessibilité

- Le panneau est un menu dont `label` fournit le nom accessible dans la langue de la page. L’interrupteur a le rôle `menuitemcheckbox`, l’option `menuitemradio` et le curseur `slider`.
- Le bouton reçoit `aria-haspopup="menu"` et `aria-expanded`. Le panneau flottant place le focus sur la première ligne à l’ouverture et le rend au bouton à la fermeture. Dans la page, le focus reste à sa position.
- `↓` et `↑` parcourent les lignes. `Home` et `End` atteignent la première et la dernière. `Enter` et `Space` basculent une valeur, sélectionnent une option ou ouvrent le choix en mode `drill`. `→` descend d’un niveau. `←` et `Escape` remontent ; au premier niveau, `Escape` ferme le panneau flottant. `←` et `→` modifient le curseur d’un pas. `Tab` quitte le panneau et ferme celui qui est flottant.
- Un bouton à icône seule a besoin d’un `aria-label`, comme dans les exemples.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `look` | chaîne de caractères | `drill` | `drill`, `rows`, `panel` | `drill` affiche la valeur sous le libellé avec un chevron et ouvre les choix dans le même panneau avec un retour. `rows` aligne le libellé et le contrôle (options, interrupteur ou curseur). Des choix trop larges deviennent une ligne `drill`, avec la valeur sous le libellé et les options au niveau suivant (C176 (3)). `panel` (C106) ouvre les réglages d’une liste en sections défilantes ou en onglets si la recherche et une liste de champs sont présentes. Les champs cochés ont un fond léger et une coche ; une option exclusive a seulement un fond. Le panneau flotte sur la page et monte depuis le bas sur téléphone. `tiles` est l’ancien nom de `drill` jusqu’au 1er janvier 2027 (C176 (5)) ; ses interrupteurs apparaissent en lignes. Les avis de dépréciation sont émis une fois par page. Les menus mobiles s’ouvrent depuis le bas (C157 (5)). |
| `apply` | chaîne de caractères | `instant` | `instant`, `button` | En mode panel, instant applique chaque changement immédiatement (change, puis changed) et affiche « Réinitialiser » en bas. button conserve un brouillon jusqu’à « Appliquer (N) », où N compte les champs cochés et interrupteurs actifs. L’application émet change puis changed et ferme le panneau. « Réinitialiser » rétablit les valeurs déclarées dans le brouillon. Fermer sans appliquer abandonne les modifications. |
| `search` | oui/non | non | — | Active la recherche en mode panel, indépendamment du nombre de lignes. Elle est recommandée à partir de dix. Le champ filtre les libellés, descriptions et mots-clés pendant la saisie, sans distinction de casse et en assimilant les lettres russes io et ie. Si un groupe contient une liste de champs, les groupes deviennent des onglets. Flèche bas passe du champ aux lignes. |
| `size` | chaîne de caractères | `1` | `1/2`, `1` | Hauteur de ligne du menu : 40 px avec `1` (par défaut, C22 : taille standard pour le site et la documentation ; la densité de la zone se règle avec `data-sf-density="compact"`), 32 px avec `1/2`. Une valeur sous le libellé ajoute sa propre ligne. |
| `for` | chaîne de caractères | vide | — | Indiquez le `id` d’un élément déclencheur ou plusieurs `id` séparés par des espaces. Un clic ouvre le panneau. Vous pouvez aussi utiliser l’emplacement `trigger`. Sans déclencheur, le panneau reste ouvert dans la page. |
| `remember` | chaîne de caractères | vide | — | Nom de la préférence. La clé est SF.Preferences sf-settings/&lt;name&gt; ; le navigateur utilise localStorage sf-pref:sf-settings/&lt;name&gt; et l’hôte reçoit la préférence. Les valeurs sont enregistrées ensemble après chaque changement et restaurées avant le premier rendu. Le format public (C438 (5)) est un objet JSON {&lt;id&gt;: &lt;value&gt;} : booléen pour un interrupteur, identifiant pour un choix, nombre pour un curseur, nom de teinte ou #rrggbb pour une couleur, tableau [{id, checked, pinned}] pour des champs. Dans le head, le lecteur PREPAINT_READER de core/js/preferences.js permet à sfPreference('sf-settings/&lt;name&gt;') de lire cet objet ou null avant le rendu. |
| `device` | chaîne de caractères | `auto` | `auto`, `phone`, `desktop` | Disposition utilisée pour filtrer les entrées (`SF.device` du noyau). `auto` mesure le conteneur de taille le plus proche ou, à défaut, la page : `phone` sous 600 px et `desktop` à partir de 600 px. `phone` et `desktop` fixent explicitement la disposition. `devices` limite l’affichage d’une entrée aux dispositions indiquées. |
| `label` | chaîne de caractères | — | — | Nom accessible du panneau. Le libellé par défaut dépend de la langue de la page. |
| `apply-count` | nombre | — | — | Nombre affiché dans « Appliquer (N) » lorsque la page le calcule elle-même, par exemple pour un filtre défini hors panneau. Entier à partir de zéro. À défaut, le panneau compte les champs cochés et les interrupteurs activés. |
| `close-label` | chaîne de caractères | — | — | Nom du bouton de fermeture du panneau flottant ou d’un panneau dans une fenêtre (sf-modal, sf-drawer, &lt;dialog&gt;) sans bouton propre (C438 (1)). Par défaut, le libellé dépend de la langue de la page. |
| `reset-label` | chaîne de caractères | — | — | Libellé du bouton de réinitialisation au pied du panneau (C438 (3)). Par défaut, il dépend de la langue de la page. |
| `search-placeholder` | chaîne de caractères | — | — | Texte indicatif et nom accessible du champ de recherche. Par défaut, ils dépendent de la langue de la page. |
| `empty-text` | chaîne de caractères | — | — | Message affiché si aucun résultat ne correspond. Par défaut, il dépend de la langue de la page. |
| `pin-label` | chaîne de caractères | — | — | Libellé du bouton qui épingle une ligne, utilisé dans l’infobulle et avant le libellé de la ligne dans son nom accessible, par exemple « Épingler : échéance ». Par défaut, il dépend de la langue de la page. |
| `unpin-label` | chaîne de caractères | — | — | Libellé du bouton qui désépingle une ligne. Par défaut, il dépend de la langue de la page. |
| `move-label` | chaîne de caractères | — | — | Instruction de réorganisation. Le texte par défaut explique dans la langue de la page qu’Alt avec les flèches haut et bas déplace la ligne. |
| `items` | liste | `[]` | — | Chaque réglage possède sa valeur : {id, type: switch, text, value: true}, {id, type: choice, text, value: `<id option>`, options: [{id, text, icon?, swatch?}]}. Une option `swatch` accepte une couleur CSS ou une paire `{light, dark}`. Une couleur valide apparaît en pastille devant le nom de l’option dans toutes les vues et prime sur l’icône. Une couleur invalide est ignorée. Autres réglages : {id, type: range, text, value, min, max, step, unit} ou {id, type: color, text, value: &lt;nom de teinte ou #rrggbb&gt;, options?: [noms de teintes], custom?: false}. Le choix de couleur affiche une pastille puis, au niveau suivant, dix teintes par défaut et une couleur personnalisée qui ouvre sf-input-color. Les autres entrées sont {type: heading, text}, {type: separator} et {type: group, text, items}. icon et caption décrivent le réglage ; disabled s’applique à un réglage ou à une option. `tile` n’est plus lu depuis le retrait du style tiles. Fournissez la propriété ou un JSON produit par le serveur. En mode panel, {id, type: fields, text, options: [{id, text, checked, pinned, disabled}], sortable, pinnable} représente une longue liste à cocher. Avec sortable, utilisez la poignée ou Alt et les flèches pour déplacer une ligne. Avec pinnable, épinglez-la en tête. La valeur est [{id, checked, pinned}] dans l’ordre, épingles en tête. Un choix (`choice`) peut aussi être réorganisable et épinglable : la sélection n’a qu’un fond, la poignée est au début et la punaise à la fin. Sa valeur reste l’identifiant sélectionné. arrange et arranged transmettent l’ordre [{id, pinned}]. Une option peut fixer sortable: false ou pinnable: false. Le contrôle est alors masqué et son emplacement réservé ; les autres entrées peuvent encore bouger. Une entrée, un enfant ou une option peut limiter sa visibilité à devices: ["phone"] ou ["desktop"] (`SF.device` du noyau) sans perdre sa valeur dans l’autre disposition. Avec phoneSwitch: true, chaque champ dispose de l’interrupteur « Sur téléphone » (phone de l’option) et la valeur devient [{id, checked, pinned, phone}]. Une option avec phoneSwitch: false réserve la place sans afficher l’interrupteur. |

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
| `setValue(args: object)` | objet | Définit une valeur après annulation de `change`, ou la restaure au chargement, sans événement. `not-found` indique un `id` inconnu et `invalid` une valeur incompatible. |
| `setAll(args: object)` | objet | Affecte le dictionnaire `{id: valeur}` aux réglages dont les `id` correspondent, par exemple pour restaurer un panneau en un seul appel. Aucun événement. `not-found` indique qu’aucun `id` du dictionnaire ne correspond. |
| `show(args: object\|string)` | `Promise<object>` | Accède à un réglage. Le panneau flottant s’ouvre sous son bouton et `drill` déplie les niveaux jusqu’au réglage, qui reçoit le focus. `not-found` indique un `id` inconnu. `unavailable` avec `no-trigger` indique un déclencheur absent. `cancelled` indique que l’ouverture a été annulée. |
| `reset()` | objet | Restaure les valeurs déclarées après la demande `reset` et émet `changed` une fois par réglage modifié. Si le gestionnaire annule `reset`, les valeurs courantes sont conservées. |
| `open(args?: object)` | `Promise<object>` | Ouvre le panneau `panel` près du premier déclencheur, comme un clic, sur l’onglet demandé si les groupes sont des onglets. Un panneau déjà ouvert active cet onglet. `not-popup` indique une présentation incompatible ou un panneau dans la page. `no-trigger` indique un déclencheur absent. Annuler `open` annule l’ouverture. |
| `close()` | objet | Ferme par code le panneau flottant `panel` (`close` avec la raison `api`, annulable). Le brouillon de `apply="button"` est abandonné. `not-open` indique que le panneau est déjà fermé. Annuler `close` empêche la fermeture. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | Demande de modification avant l’écriture. Si elle est annulée, la ligne conserve son ancienne valeur jusqu’à la réponse de la page via `setValue`. |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | La valeur est enregistrée et affichée ; `remember` l’a conservée. La page peut appliquer le réglage. `reset` émet cet événement pour chaque modification. `setValue` et `setAll` ne l’émettent pas. |
| `sf-settings-reset` | objet vide | Demande de rétablissement des valeurs déclarées (action `reset`). L’annuler conserve les valeurs courantes. |
| `sf-settings-open` | objet vide | Demande d’ouverture du panneau flottant en mode panel, émise depuis son bouton ou show avant le rendu. Annuler l’événement garde le panneau fermé. Les autres présentations ouvrent leur sf-menu-context interne, qui émet son propre open. |
| `sf-settings-opened` | objet vide | Le panneau flottant de type panel est ouvert et rendu. |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Demande de fermeture du panneau en mode panel. Les raisons sont escape, outside (clic extérieur), close (bouton de fermeture ou déclencheur) et api (application, Tab ou script). unsaved indique un brouillon modifié avec apply=button. Annuler garde le panneau ouvert. Un panneau intégré à une fenêtre demande aussi sa fermeture sur son bouton (raison close, C438 (1)). Si la demande est acceptée, la fenêtre se ferme selon son comportement habituel. |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Le panneau flottant de type panel est fermé. Pour un panneau intégré à une fenêtre, celle-ci a accepté la fermeture par son bouton (raison close). |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | L’utilisateur déplace ou épingle une option réorganisable (`sortable` ou `pinnable`, présentation `panel`, par exemple pour des filtres enregistrés). L’événement précède l’écriture de l’ordre. L’annuler conserve les lignes. En mode d’application par bouton, il est émis sur « Appliquer ». Pour une liste de champs, l’ordre fait partie de la valeur : `change` et `changed`. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | L’ordre des options est enregistré et affiché. `remember` conserve seulement la valeur (option sélectionnée). La persistance de l’ordre revient à l’application. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-settings>`, contrat `smart.settings`, version `1.13.4` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un menu nommé par le composant. `Tab` place le focus sur le panneau en un arrêt. Les flèches parcourent les lignes, `Home` et `End` atteignent la première et la dernière. `Enter` et `Espace` basculent, sélectionnent ou ouvrent la sous-liste. `→` descend d’un niveau. `←` et `Esc` remontent. `←` et `→` déplacent le curseur. `Esc` au premier niveau ferme le panneau et rend le focus au bouton. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## Voir aussi

- [Menu contextuel](/fr/smart/navigation/context-menu/) fournit le menu utilisé par le panneau et les lignes à valeur des menus mixtes.
- [Sélecteur de langue](/fr/smart/navigation/language/) permet de changer la langue du site avec un contrôle dédié.
- [Boutons à icône](/fr/smart/actions/icon-buttons/) ouvre le panneau.
- Recettes : [« Barre d’outils au-dessus d’une liste »](/fr/recipes/find/list-toolbar/)
