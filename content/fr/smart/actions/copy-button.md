---
title: "Bouton de copie"
description: "Copiez une valeur ou le texte d’un élément. Une coche indique le résultat et les lecteurs d’écran l’annoncent."
---

# Bouton de copie

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.9]{variant=outline scheme=on-surface size=1/2}

Le bouton place une clé, une commande ou un lien dans le presse-papiers. Son icône devient brièvement une coche et les lecteurs d’écran annoncent « Copié ». Si le presse-papiers est indisponible, le bouton sélectionne le texte pour permettre une copie manuelle.

Équivalent CSS pour un balisage statique sans JavaScript : [Copie](/fr/components/actions/clipboard/).

## Exemple

Activez le bouton à côté d’une valeur. Celle-ci est copiée dans le presse-papiers, l’icône devient une coche et le journal sous l’exemple affiche le texte copié. Collez-le dans un champ pour vérifier le résultat.

:::example {id="smart-components/copy-button/overview" label="Connexion" preview=sandbox log_console=true log_open=false}
:::

Indiquez la source du texte et donnez un nom au bouton, comme dans cette ligne de commande :

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="Copier la commande"></sf-button-copy>
```

## Quand l’utiliser

- **Valeur à réutiliser ailleurs** : clé, identifiant, commande ou lien vers un enregistrement.
- **Valeur longue ou difficile à sélectionner.** Le bouton évite d’avoir à la sélectionner précisément à la souris.
- **Un nom qui indique la valeur copiée.** Si la page contient plusieurs boutons, choisissez par exemple « Copier la commande » pour distinguer celui-ci.

## Quand choisir un autre composant

- **Pour ouvrir une destination**, utilisez un [lien](/fr/smart/content/reference-link/) ou un [bouton](/fr/smart/actions/buttons/) avec son adresse.
- **Valeur courte dans le texte.** Un nombre, un nom ou un mot se sélectionne facilement. Un bouton supplémentaire encombrerait la ligne.
- **Code dans le texte.** Activez la copie au clic sur le conteneur (`data-sf-code-copy`, voir [Copie du code dans le texte](/fr/guide/functions/actions/code-copy/)). Le conteneur joue déjà le rôle de déclencheur.

## Usages courants

### Choisir le contenu à copier

`value`, `target` • [référence](#attributs)

Deux attributs possibles définissent la source : `value` contient le texte à copier et `target="#id"` désigne le champ dont copier la valeur ou l’élément dont copier le texte. L’exemple précédent utilise `target` pour ses trois valeurs : le texte affiché correspond exactement au contenu du presse-papiers. Utilisez `value` si la valeur affichée est tronquée :

```html
<sf-button-copy value="npm install @simai-studio/ui" text="Copier" label="Copier la commande"></sf-button-copy>
```

Le composant lit les attributs à chaque copie. Vous pouvez donc actualiser la propriété, par exemple `button.value = …`. Définir `value` et `target` simultanément provoque une erreur.

### Copier toute la valeur d’un champ

`target` • [référence](#attributs)

Le bouton à l’extrémité du champ `target="#id"` en copie toute la valeur, y compris la partie qui dépasse sa largeur. Le texte copié apparaît sous l’exemple.

:::example {id="smart-components/copy-button/field" label="Valeur du champ" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bloc de code sans numéros de ligne

`target` • [référence](#attributs)

Lorsque `target` désigne un bloc de code, seul le code rejoint le presse-papiers. Les numéros de ligne éventuels restent à l’écran. Cet exemple masque l’en-tête du bloc (`data-chrome="none"`) et place le bouton au-dessus. Le texte copié apparaît sous l’exemple.

:::example {id="smart-components/copy-button/code" label="Bloc de code" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

L’en-tête standard d’un bloc de code comprend déjà un bouton de copie. Évitez d’en ajouter un second.

### Plusieurs boutons côte à côte

`label` • [référence](#attributs)

Donnez un nom distinct à chaque bouton lorsque plusieurs se côtoient. Les lecteurs d’écran peuvent en dresser la liste : chaque nom doit indiquer ce que le bouton copie. Les noms apparaissent sous l’exemple.

:::example {id="smart-components/copy-button/names" label="Noms des boutons" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Copier avec un attribut sur un autre bouton

`data-sf-copy`, `data-sf-copy-target`

Un bouton ordinaire (`<button>`, `sf-button` ou `sf-button-icon`) peut copier du texte avec `data-sf-copy="texte"` ou `data-sf-copy-target="#id"`, sans classe supplémentaire. Comme le composant dédié, il affiche une coche pendant deux secondes et annonce « Copié » aux lecteurs d’écran. En cas de refus du navigateur, il sélectionne le texte et indique le raccourci à utiliser. Choisissez cette solution pour conserver l’apparence d’un bouton existant, par exemple un bouton avec libellé dans une barre d’actions ou une icône dans une cellule de tableau.

:::example {id="smart-components/copy-button/attribute" label="Boutons avec attribut de copie" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="Copier le numéro de commande" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="Copier la commande d’installation" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

Le résultat est annoncé par `sf:copy-success` (avec `text` et `method`) ou `sf:copy-error` (avec `code`). Le journal sous l’exemple affiche ces événements. Comme pour le bouton dédié, donnez un nom qui précise ce qui sera copié.

Consultez la recette [Copie](/fr/recipes/notify/copy/) pour copier dans un champ, un tableau ou un bloc de code et gérer le refus du navigateur.

## Apparence

### Style

`appearance` • valeur par défaut : `ghost` • [référence](#attributs)

Le style détermine la visibilité du bouton à côté de la valeur.

:::example {id="smart-components/copy-button/appearance" label="Styles" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `ghost` | sans fond ni bordure au repos ; près d’une valeur dans une ligne, un tableau ou un en-tête |
| `outline` | près d’un champ de saisie |
| `tonal` | action indépendante bien visible |

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

Choisissez la taille du champ ou du texte adjacent. Un bouton `1` a la même hauteur qu’un champ ou un autre bouton de cette taille. Les bordures de l’exemple permettent de comparer les hauteurs.

:::example {id="smart-components/copy-button/sizes" label="Tailles" preview=inline}
:::

En zone compacte (`data-sf-density="compact"`), le bouton diminue automatiquement d’un pas. Conservez la taille habituelle dans le balisage.

### Icône et libellé

`icon`, `success-icon`, `text` • valeur par défaut : `icon="content_copy"` • [référence](#attributs)

L’icône suggère le type de valeur à copier. Le libellé indique l’action en toutes lettres. Après activation, une autre icône signale le résultat.

:::example {id="smart-components/copy-button/icons" label="Icône et libellé" preview=inline}
:::

| Attribut | Effet |
|:---|:---|
| `icon` | icône au repos : `link` pour un lien, `key` pour une clé |
| `success-icon` | icône affichée après la copie ; par défaut, `check` |
| `text` | libellé visible à côté de l’icône |

## États

### Résultat

`success-text`, `error-text`, `duration` • valeur par défaut : `duration="2000"` • [référence](#attributs)

Après une copie, l’icône change brièvement et le résultat est annoncé aux lecteurs d’écran. Essayez les boutons de l’exemple.

:::example {id="smart-components/copy-button/result" label="Résultat" preview=sandbox log_console=true log_open=false}
:::

`success-text` et `error-text` personnalisent les messages. `duration` règle leur durée d’affichage en millisecondes. Une nouvelle activation pendant la copie reste sans effet.

Si le navigateur refuse l’accès au presse-papiers, par exemple dans un cadre sans permission d’écriture, le bouton sélectionne le texte et indique le raccourci Ctrl+C (⌘C sur Mac). L’aide reste visible pendant la durée d’affichage du résultat et les lecteurs d’écran l’annoncent sans interrompre la lecture. Les éléments voisins gardent leur place (voir [recette](/fr/recipes/notify/copy/#accès-au-presse-papiers-refusé)).

## Utilisation en JavaScript

### Événements

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [référence](#événements)

Le bouton indique si la copie a réussi ou la raison de son échec. Le journal sous [exemple](#exemple) affiche les événements.

| Événement | `detail` |
|:---|:---|
| `sf-button-copy-copied` | `text` — texte copié ; `method` — méthode de copie |
| `sf-button-copy-copy-failed` | `code` : `empty_source`, `missing_target`, `ambiguous_source` ou `denied` |

Appelez `copy()` pour déclencher une copie depuis le code, comme avec un clic.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## Accessibilité

`label` indique le nom accessible du bouton et précise la donnée copiée. Par défaut, il vaut « Copier ». Sur une page qui comporte plusieurs boutons, donnez un nom distinct à chacun.

Avec `text`, le nom accessible du bouton correspond au texte visible. Pour `text="Copier"`, il vaut donc `label="Copier la commande"` même si le nom fourni était « Copier la commande ». Les utilisateurs de la commande vocale peuvent ainsi prononcer le texte qu’ils voient.

Un bouton à icône seule affiche le nom défini par `label` dans une infobulle SIMAI Framework au survol et au focus clavier. Un clic ou `Escape` masque l’infobulle. Sur écran tactile, où cette aide ne s’affiche pas, renseignez `text` si le libellé doit être visible. Le résultat est annoncé sans interrompre la lecture.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `value` | chaîne de caractères | vide | — | Texte à copier. |
| `target` | chaîne de caractères | vide | — | Source du texte : `#id` du champ dont copier la valeur, ou de l’élément dont copier le texte. Dans un bloc de code, les numéros de ligne sont exclus. Incompatible avec `value`. |
| `text` | chaîne de caractères | vide | — | Libellé visible du bouton. À défaut, seule l’icône apparaît. |
| `label` | chaîne de caractères | vide | — | Nom du bouton pour les lecteurs d’écran. Précisez ce qu’il copie, par exemple « Copier la commande ». Par défaut : « Copier ». |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Pas sur l’échelle des contrôles. La valeur par défaut, `1`, correspond au pas du champ et du bouton adjacent (C22). À côté de texte, utilisez le pas de la ligne : `size="1/2"` pour du texte `1/2` (32 px, icône de 20 px) et `1` pour du texte `1` (40 px, icône de 24 px). Dans une rangée de boutons ou un champ, adaptez la taille à celle des autres contrôles. En densité compacte, elle diminue avec la ligne (C103). |
| `appearance` | chaîne de caractères | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost` (par défaut) : sans fond au repos, avec fond au survol. Autres styles : `outline` et `tonal`. `plain` est un bouton à icône simple (C201), sans fond dans aucun état. L’icône utilise `on-surface-variant` au repos, `on-surface` au survol et `primary` à l’appui. Ce style convient à la copie dans un bloc de code ou une ligne de valeur. Un bouton avec texte ne prend pas en charge `plain` et utilise `ghost` à la place. `link` est l’ancien nom de `ghost` (C15) et reste interprété comme `ghost` jusqu’au 1er janvier 2027. |
| `icon` | chaîne de caractères | `content_copy` | — | Icône au repos, par exemple `link` ou `key`. |
| `success-icon` | chaîne de caractères | `check` | — | Icône après une copie réussie, affichée pendant `duration`. |
| `success-text` | chaîne de caractères | vide | — | Message de succès personnalisé. À défaut : « Copié ». |
| `error-text` | chaîne de caractères | vide | — | Message personnalisé en cas d’échec de la copie. |
| `duration` | nombre entier | `2000` | à partir de 0 | Durée d’affichage du résultat, en millisecondes. |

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
| `copy()` | objet | Copie la valeur comme lors d’un clic. Une nouvelle demande pendant la copie reste sans effet. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | Texte copié dans le presse-papiers : `text` indique le texte et `method` la méthode. `native` désigne l’API du presse-papiers du navigateur, `legacy` sa méthode de remplacement. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | Échec de la copie. `empty_source` : aucune valeur à copier ; `missing_target` : la cible de `target` est introuvable ; `ambiguous_source` : `value` et `target` sont tous deux renseignés ; `denied` : le navigateur a refusé l’accès au presse-papiers et le bouton a sélectionné le texte pour la copie manuelle. |

### Variables

Les noms des variables publiques sont stables. Définissez-les sur le composant ou sur l’un de ses ancêtres.

| Variable | Rôle |
|:---|:---|
| `--sf-copy-button-display` | Disposition du bouton dans la ligne : valeur `display`. |
| `--sf-copy-button-vertical-align` | Alignement du bouton par rapport au texte de la ligne : valeur `vertical-align`. |
| `--sf-copy-button-pending-opacity` | Opacité du bouton pendant la copie. |
| `--sf-copy-button-success-color` | Couleur du libellé et de l’icône après une copie réussie. |
| `--sf-copy-button-error-color` | Couleur du libellé et de l’icône en cas d’échec. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-button-copy>`, contrat `smart.button-copy`, version `1.7.9` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran l’annoncent comme un bouton. Indiquez de préférence un libellé ou `aria-label`. Commandes au clavier : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-copy` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-copy` |

## Voir aussi

- [Recette « Copier »](/fr/recipes/notify/copy/) — champ contenant une clé, bloc de code, ligne de tableau et refus du navigateur
- [Copie](/fr/components/actions/clipboard/) — classes CSS de copie sans composant Smart
- [Boutons](/fr/smart/actions/buttons/)
- [Boutons à icône](/fr/smart/actions/icon-buttons/)
