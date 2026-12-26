---
title: "Onglets"
description: "Affichez plusieurs panneaux au même endroit et passez de l’un à l’autre par leurs onglets."
profile: reference
---

# Onglets

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

Les onglets donnent accès à plusieurs panneaux de même niveau au même endroit de la page. Définissez-les avec une chaîne, du balisage à l’intérieur du composant ou des données. Ils sont utilisables au clavier et avec un lecteur d’écran.

[Onglets](/fr/components/navigation/tabs/) offre le même rendu en classes CSS. Utilisez le composant pour gérer le groupe et les classes pour du balisage statique sans JavaScript.

## Exemple

:::example {id="components/tabs/smart-overview" label="Résultat" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## Balisage

Donnez au groupe un nom, des onglets et des panneaux :

```html
<sf-tabs aria-label="Ressources du projet" items="Vue d’ensemble|Équipe">
  <p slot="panel-0">Présentation du projet.</p>
  <p slot="panel-1">Membres de l’équipe et rôles.</p>
</sf-tabs>
```

Déclarez les entrées dans la chaîne `items` avec `|` comme séparateur, ou appelez `setData()`. Associez leur contenu aux emplacements `panel-0`, `panel-1` et suivants. Le numéro du panneau correspond à l’indice déclaré et reste stable si l’utilisateur réordonne ou masque des onglets. Le composant définit `role`, `aria-selected` et `aria-controls`, conserve un seul arrêt dans le parcours `Tab` et gère les flèches. `active-index` fixe l’onglet initial selon l’indice déclaré, même après réorganisation.

Après `::`, séparez les champs par des virgules. `icon-start` et `icon-end` définissent les icônes :

```html
<sf-tabs items="Vue d’ensemble::icon-start=home|Réglages::icon-start=settings"></sf-tabs>
```

La chaîne `items` accepte uniquement les icônes et `disabled`. Définissez `key`, `count`, `href` et `pinned` avec `setItems()` (voir [Icône, compteur et lien](#icône-compteur-et-lien)).

Le composant crée la barre lors de son chargement. Jusque-là, les panneaux placés dans les emplacements restent des éléments ordinaires de la page. Au premier chargement, le chargeur affiche son écran d’attente (voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). Pour des onglets ajoutés plus tard, placez la règle CSS `sf-tabs:not(:defined) > [slot] { display: none; }` dans la couche `@layer project` du projet afin d’éviter l’affichage simultané des panneaux. Le manifeste des onglets déclare le gabarit `block` pour réserver la place de la barre. Ajoutez `data-sf-skeleton="block"` sur `<sf-tabs>` dans le balisage du serveur. `--sf-skeleton-block-size` en fixe la hauteur, celle d’un contrôle de taille 1 par défaut.

## Variantes

### Style

`type` • soulignement par défaut • [référence](#attributs)

Deux présentations sont disponibles.

- **Soulignement** par défaut, sans `type`. Les libellés utilisent la couleur du texte. Un trait de 2 px de la couleur principale souligne les lettres du libellé actif en gras. La place du texte en gras est réservée pour éviter de déplacer les voisins. Les zones cliquables sont jointives et occupent toute la hauteur du rang.
- **Fond** avec `type="pills"`. L’onglet actif reçoit un fond clair du thème. Les autres restent sans fond ni bordure.

:::example {id="components/tabs/smart-appearance" label="Soulignement et fond"}
:::

### Taille

`size`, `type` • [référence](#attributs)

`size` accepte `1/2`, `1` (par défaut) ou `2`. Avec `type="underline"`, l’onglet comporte le libellé et son trait sans marge intérieure latérale. L’écart entre onglets vaut 20 px pour `size="1/2"`, 24 px pour `size="1"` et 32 px pour `size="2"`. Toute la hauteur du contrôle est cliquable, soit 32, 40 ou 48 px. Le trait mesure respectivement 2, 2 et 3 px.

:::example {id="smart-components/tabs/sizes" label="Taille"}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), les onglets descendent d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/tabs/density" label="Normale et compacte" preview=inline}
:::

### Orientation

`type` • [référence](#attributs)

`type="vertical"` dispose les onglets en colonne comme un menu. L’onglet actif utilise le fond de l’entrée active et les libellés sont alignés au début de la ligne. Flèche haut et Flèche bas commandent le changement. Sur téléphone, les onglets passent en barre avec « Plus ».

:::example {id="smart-components/tabs/vertical" label="Onglets verticaux"}
:::

### Icônes seules

`variant`, `items` • [référence](#attributs)

`variant="icons"` affiche des icônes compactes. Le libellé de `items` reste le nom accessible de chaque onglet.

:::example {id="smart-components/tabs/icons" label="Onglets sous forme d’icônes"}
:::

## États

### Sélectionné

`active-index` • valeur par défaut : `0` • [référence](#attributs)

`active-index` fixe l’onglet initial selon son indice dans la liste déclarée, à partir de zéro.

:::example {id="smart-components/tabs/active" label="Deuxième onglet ouvert"}
:::

### Indisponible

Le champ `disabled` dans la déclaration d’une entrée l’exclut de la navigation.

:::example {id="smart-components/tabs/disabled" label="Onglet indisponible"}
:::

## Comportement

### Clavier

Utilisez les flèches dans l’axe du groupe pour passer d’un onglet disponible au suivant. Un groupe vertical utilise les flèches haut et bas. Les commandes sont détaillées dans la section Accessibilité.

:::example {id="components/tabs/smart-keyboard" label="Résultat"}
:::

### Choisir entre deux options

Chaque onglet correspond à un panneau distinct. Pour deux ou trois options sans panneaux, utilisez un groupe de boutons `<sf-segmented appearance="track">` :

```html
<sf-segmented appearance="track" aria-label="Style" value="edit"
  items='[{"value":"edit","label":"Éditeur"},{"value":"code","label":"Code"}]'></sf-segmented>
```

Il s’agit d’un `radiogroup` avec un seul arrêt `Tab`, les flèches, `Home` et `End`. La piste a la même hauteur qu’un `sf-button` de même `size` et s’aligne donc avec les boutons. Les onglets sur fond arrondi suivent une autre échelle de hauteur. Voir [Sélecteur segmenté](/fr/smart/actions/segmented/).

### Lorsque les onglets débordent

`overflow="more"` (par défaut) regroupe les onglets en excédent dans « Plus (n) » en fin de barre. `overflow="scroll"` permet le défilement et `overflow="wrap"` le retour à la ligne. « Plus » ouvre un menu standard ; sélectionner un onglet dans ce menu le rend actif. L’onglet actif et les onglets épinglés restent dans la barre, même sur un écran étroit. Les autres leur cèdent la place. Les flèches parcourent les onglets visibles puis le bouton « Plus ». Sur ce bouton, la flèche arrière revient au dernier onglet visible et la flèche avant au premier.

### Icône, compteur et lien

Une entrée définie par `setItems` accepte `icon`, `count` (petit compteur après le libellé) et `href`. Choisissez un nom dans [la liste des icônes](/fr/components/content/icons/).

Si toutes les entrées ont `href`, la barre devient un `<nav>` contenant des liens ordinaires de même apparence, sans panneaux. Utilisez-la pour les rubriques d’une fiche dont chacune a sa propre adresse. `aria-current="page"` indique le lien courant. Avec `Cmd` ou `Ctrl`, le lien ouvre un nouvel onglet du navigateur. `key` est l’identifiant stable utilisé par les réglages. À défaut, ils utilisent l’indice.

```js
tabs.setItems([
  {key: 'all', label: 'Tous', count: 128},
  {key: 'mine', label: 'Mes éléments', count: 7, icon: 'person'},
  {key: 'archive', label: 'Archives'},
]);
```

:::example {id="smart-components/tabs/links" label="Barre de liens"}
:::

### Onglet dans l’adresse

`hash` • [référence](#attributs)

`hash` inscrit l’onglet actif dans l’adresse sous la forme `#<key>` et ajoute une entrée à l’historique. Le bouton Précédent revient à l’onglet précédent. Un lien avec `#<key>` ouvre directement l’onglet et un rechargement le conserve. Un lien vers un élément du panneau ouvre également l’onglet correspondant.

### Barre toujours visible et panneaux à la demande

`sticky`, `lazy` • [référence](#attributs)

`sticky` maintient la barre visible pendant le défilement des panneaux, par exemple sur une longue fiche. `--sf-tabs-sticky-top` règle son décalage supérieur. `lazy` attend la première ouverture de chaque onglet pour rendre son panneau, puis le conserve. Les panneaux coûteux ne sont donc chargés qu’à la demande.

:::example {id="smart-components/tabs/sticky" label="Onglets dans l’adresse avec barre toujours visible" preview=sandbox}
:::

### Personnalisation des onglets

Avec `configurable`, la roue dentée « Configurer les onglets » ouvre la liste des onglets. Réorganisez-les à la souris, au toucher ou au clavier et utilisez les cases pour les afficher ou les masquer. Un onglet épinglé (`pinned: true`) a une punaise à la place de la case, reste visible et ne comporte aucune poignée de déplacement. Les onglets épinglés restent en tête dans leur ordre déclaré. Aucun autre onglet ne peut les précéder. `order` dans `sf-tabs-settings-change` commence par leurs clés. `setSettings()` les replace en tête même si l’ordre enregistré est différent. Ils n’entrent jamais dans « Plus ». Toute modification s’applique immédiatement. Le pied du menu contient uniquement « Réinitialiser ».

:::example {id="smart-components/tabs/configurable" label="Plus"}
:::

L’application conserve le choix. Le composant émet `sf-tabs-settings-change` avec `{order, hidden}` et `sf-tabs-settings-reset`. Restaurez la configuration avec `setSettings({order, hidden})` :

- une clé qui ne correspond plus à un onglet est ignorée ;
- un onglet absent de l’ordre enregistré reprend sa position déclarée et reste visible ;
- un onglet masqué est absent de « Plus » ; réactivez-le dans les réglages. S’il est actif à la suite d’un lien ou d’un appel de code, il reste visible à sa place tant qu’il est actif ;
- après une réinitialisation, le composant affiche l’ordre déclaré jusqu’à la réponse de l’application via `setSettings`. Elle peut fournir `setSettings({order: [], hidden: []})` ou conserver cet ordre sans répondre ;
- `reason` dans `sf-tabs-settings-change` vaut `order` pour un changement d’ordre et `visibility` pour un changement de visibilité ;
- quand `sf-tabs-settings-change` arrive, la modification est déjà affichée. L’application enregistre simplement la valeur, sans rappeler `setSettings()`.

Pour appliquer l’ordre personnalisé avant le premier rendu, appelez `setSettings()` juste après `setItems()`, dans la même tâche après `customElements.whenDefined('sf-tabs')`. Il est aussi possible de conserver le choix sous forme de [affichage personnalisé](/fr/guide/smart-components/view-preferences/). L’application écrit `{v: 1, order, hidden}` avec `SF.Preferences.write('sf-tabs/<clé>', …)` et le relit avec `SF.Preferences.read()`.

### Onglets imbriqués

Chaque `<sf-tabs>` gère uniquement ses entrées directes. La sélection, le focus et les panneaux d’un groupe imbriqué restent indépendants.

:::example {id="components/tabs/smart-nested" label="Résultat"}
:::

### Données et présentation personnalisée d’un onglet

`setData({data})` accepte dans `data` les tableaux `tabs` et `panels`. Une entrée peut recevoir un descripteur de composant Smart. Le conteneur externe de l’onglet conserve seul le nom accessible et le focus. Le contenu interne est décoratif.

:::example {id="components/tabs/smart-data" label="Résultat"}
:::

### Changer d’onglet par code

`goTo(index)` ouvre un onglet selon son indice déclaré à partir de zéro, même après réorganisation. Un onglet désactivé reste inaccessible. La méthode renvoie `{outcome: 'applied'}` ou `{outcome: 'refused', reason}` sans émettre d’événement. `sf-tabs-change` signale une action de l’utilisateur. Lorsque celui-ci change d’onglet, `sf-tabs-change` remonte avec `detail.previous`, `detail.current`, `detail.item` et `detail.items`. `previous` et `current` sont les indices dans la liste déclarée. `item` contient l’entrée complète, notamment `key`, `label` et `count`. `onTabChange(handler)` s’abonne à l’événement et transmet l’indice du nouvel onglet comme premier argument du gestionnaire.

Dans l’exemple, le bouton appelle `goTo(2)` et affiche son résultat. Un clic sur un onglet est signalé dans `onTabChange`.

:::example {id="components/tabs/smart-go-to" label="Ouvrir un onglet par code" preview=sandbox log="sf-tabs-change" log_open=true}
:::

Pour conserver l’onglet dans un paramètre d’URL au lieu de `#`, écrivez-le dans l’adresse sur `key` et relisez-le. Chaque pression sur une flèche change l’onglet ; utilisez `replaceState` pour les flèches et `pushState` pour le clic :

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

Si le serveur connaît l’adresse, il peut définir `active-index` pour que le premier rendu affiche le bon onglet.

## Accessibilité

- Donnez un nom accessible à chaque groupe avec `aria-label` ou `aria-labelledby` sur `<sf-tabs>`.
- Le groupe occupe un arrêt `Tab`. Les flèches dans l’axe du groupe déplacent le focus et ouvrent l’onglet suivant de manière cyclique, en sautant les onglets indisponibles et ceux de « Plus ». Après le dernier onglet visible, la flèche avant atteint « Plus » si ce bouton existe. « Plus » et la roue dentée ont aussi chacun un arrêt `Tab`. Dans un groupe horizontal de droite à gauche, le sens des flèches est inversé. `Home` et `End` activent le premier et le dernier onglet disponibles.
- En mode `variant="icons"`, le libellé de `items` reste le nom accessible de l’icône et doit être renseigné.
- Le compteur (`count`) fait partie du nom accessible. Par exemple, l’onglet « Disques » avec un compteur de 3 est annoncé « Disques 3 ».

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `type` | chaîne de caractères | vide | `underline`, `pills`, `full`, `vertical` | Sans type ou avec underline, le style par défaut souligne le libellé actif d’un trait primary de 2 px et utilise on-surface pour le texte. pills ajoute le fond primary-container à l’onglet actif. vertical utilise une colonne de menu avec les libellés alignés au début et le fond de l’entrée active ; sur téléphone, il devient une barre soulignée avec « Plus ». La valeur retirée full produit toujours un soulignement avec fit et reste signalée dans SF.deprecations jusqu’au 1er janvier 2027. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | — |
| `variant` | chaîne de caractères | `buttons` | — | — |
| `top-position` | chaîne de caractères | `start` | — | — |
| `active-index` | entier | `0` | à partir de 0 | — |
| `top-class` | chaîne de caractères | vide | — | — |
| `panel-class` | chaîne de caractères | vide | — | — |
| `overflow` | chaîne de caractères | `more` | `scroll`, `wrap`, `more` | more (par défaut) regroupe les onglets en excédent dans le menu « Plus (n) » tout en gardant l’onglet actif dans la barre. scroll permet de faire défiler la barre et wrap de la répartir sur plusieurs lignes. |
| `fit` | chaîne de caractères | `auto` | `auto`, `always`, `never` | Répartit la largeur entre les onglets lorsqu’ils tiennent tous, sans réduire un onglet en dessous de sa largeur naturelle (C96). `auto` s’applique aux groupes de deux à quatre onglets de moins de 44rem de largeur disponible (seuil h1 du conteneur). Autres valeurs : `always` et `never`. Les onglets en excédent rejoignent toujours « Plus (n) ». Sans effet en orientation verticale. |
| `fold` | chaîne de caractères | `auto` | `auto`, `never` | Sur `type="vertical"`, `auto` transforme la colonne en barre avec « Plus » sous 44rem de largeur disponible (par défaut). Avec `never`, la liste reste verticale quelle que soit la largeur ; l’hôte peut ainsi définir lui-même la largeur de la colonne. |
| `configurable` | oui/non | non | — | La roue dentée « Configurer les onglets » ouvre un menu standard avec une liste réorganisable, une case de visibilité par entrée et « Réinitialiser » en pied de menu. Les entrées épinglées sont fixes. L’application conserve le choix via sf-tabs-settings-change {order, hidden}, sf-tabs-settings-reset et setSettings({order, hidden}). |
| `lazy` | oui/non | non | — | Crée le panneau lors de sa première ouverture, puis conserve le rendu et son état. Avant l’ouverture, le panneau existe déjà, vide et masqué, comme cible d’aria-controls. Au premier sf-tabs-change, il est déjà rendu. Les panneaux fournis directement par la page dans `<div role="tabpanel">` existent déjà et ne sont pas concernés. |
| `hash` | oui/non | non | — | Conserve l’onglet actif dans l’adresse en ajoutant #&lt;id&gt; à l’historique sans modifier le chemin ni les paramètres. Le chargement, les boutons Précédent et Suivant, et un lien vers l’onglet ou un élément du panneau ouvrent le panneau correspondant. Définissez un id sur chaque entrée. Désactivé par défaut. Une seule instance de sf-tabs peut l’utiliser par page. Sans effet sur la barre de liens. |
| `sticky` | oui/non | non | — | La barre reste visible sur la surface de la page pendant le défilement de longs panneaux (position sticky, décalage --sf-tabs-sticky-top de 0 par défaut). |
| `selected` | chaîne de caractères | vide | — | Identifiant de l’entrée sélectionnée : sa clé si elle existe, sinon son indice. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `items` | liste | `[]` | — | Une entrée fournie à setItems accepte key (identifiant stable, sinon indice), icon, count (compteur après le libellé), href et pinned. Si toutes ont href, le composant rend un &lt;nav&gt; de liens &lt;a&gt; avec aria-current pour la page active, sans tablist. Tab et Entrée fonctionnent comme pour des liens. Un seul href parmi des onglets permet à cet onglet de naviguer vers l’adresse. pinned garde l’entrée visible et épinglée dans les réglages. disabled conserve le focus, annonce aria-disabled et empêche la sélection. hint fournit une description sous forme d’infobulle, par exemple la raison d’une désactivation. errors indique le nombre d’erreurs dans le panneau et l’ajoute au nom accessible, par exemple « Accès, 2 erreurs ». setErrors({id: n}) définit ce compteur par identifiant. L’attribut accepte la notation courte label::flags\|label ou un tableau JSON des mêmes entrées. Utilisez JSON pour un libellé qui contient \| ou ::. |
| `settings` | objet | — | — | — |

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
| `setData(args: object)` | objet | Fusionne data avec les données courantes et actualise le rendu. Une fonction reçoit les données courantes et renvoie les nouvelles. tabs ou items fournissent les onglets ; panels ou content fournissent les panneaux. Toute valeur non objet est ignorée. |
| `setPanels(args: object)` | objet | Remplace les panneaux et actualise le rendu. Une fonction reçoit les panneaux courants. |
| `goTo(args: object\|number)` | objet | Active l’onglet à l’indice index (0 si l’indice est hors limites). Sans effet sur un onglet désactivé ou déjà actif. Met à jour active-index et émet sf-tabs-change. |
| `goToError()` | objet | Ouvre le premier onglet contenant des erreurs et place le focus sur le premier champ non valide de son panneau ([aria-invalid=true], [invalid] ou :invalid), comme après un échec de validation du formulaire. Refuse avec no-errors en l’absence d’erreurs. Aucun événement de changement. |
| `getData()` | objet | Renvoie les données fournies via setData, sous la forme {tabs, panels, ...}, ou {tabs: [], panels: []} si elles sont absentes. |
| `setItems(items: array\|function, reason?: string)` | objet | Remplace les onglets et actualise le rendu. Une fonction reçoit les onglets courants. |
| `setState(nextState: object)` | objet | Écrit chaque clé dans un attribut en kebab-case. Un tableau items devient une suite d’entrées label:flags séparées par \|. false, null, undefined et une valeur vide retirent l’attribut. true crée un attribut vide. |
| `onTabChange(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à sf-tabs-change. Il reçoit `(current, detail, event)`. Un argument qui n’est pas une fonction est ignoré. |
| `setSettings(settings: object)` | objet | Applique la configuration enregistrée sous la forme {order: [keys], hidden: [keys]}. Les clés inconnues sont ignorées. Une entrée absente de l’ordre reprend sa position déclarée et reste visible. Un onglet épinglé reste visible, et un onglet actif masqué reste affiché à sa place tant qu’il est actif. |
| `setErrors(errors: object)` | objet | Définit le nombre d’erreurs de chaque panneau selon son identifiant ({profile: 0, access: 2}). Le compteur est affiché et annoncé avec le nom de l’onglet. Une entrée absente de la carte conserve son nombre d’erreurs. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | L’utilisateur a déplacé, affiché ou masqué un onglet dans les réglages. L’effet est immédiat. L’application enregistre le choix et le restaure avec setSettings. |
| `sf-tabs-settings-reset` | objet vide | L’utilisateur a demandé le rétablissement de l’ordre déclaré. Le composant l’affiche jusqu’à la réponse de l’application via setSettings. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tabs>`, contrat `smart.tabs`, version `1.7.3` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe d’onglets. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `Enter` et `Espace`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## Voir aussi

- [Onglets](/fr/components/navigation/tabs/) permet d’utiliser des onglets en classes CSS sans élément Smart.
- [Sélecteur segmenté](/fr/smart/actions/segmented/) bascule entre deux ou trois options sans panneaux.
- [Liste déroulante](/fr/smart/navigation/dropdown/) permet de choisir une valeur dans une longue liste repliée.
- Recettes : [« Enregistrement et erreurs dans un formulaire »](/fr/recipes/edit/save-and-errors/)
