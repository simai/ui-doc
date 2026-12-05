---
title: "Curseur de plage"
description: "Permet de choisir une valeur ou les deux bornes d’un intervalle en déplaçant des poignées sur une échelle."
---

# Curseur de plage

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Ce curseur offre une ou deux poignées pour régler approximativement un prix, un volume ou une distance. Lorsqu’une valeur précise est importante, ajoutez un [champ de saisie](/fr/smart/forms/inputs/) à côté.

Pour obtenir le même rendu avec les classes CSS, consultez [Curseur de plage](/fr/components/forms/range-slider/). Le composant `<sf-slider-range>` construit le curseur à partir de ses attributs.

## Exemple

:::example {id="smart-components/range-slider/overview" label="Résultat" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Donnez au curseur un nom accessible et une valeur.

```html
<sf-slider-range aria-label="Volume" value="30"></sf-slider-range>
```

`aria-label` ou `aria-labelledby` sur `<sf-slider-range>` nomme la poignée. `min` et `max` définissent les limites, par défaut 0 et 100. `value` donne la valeur actuelle ou, pour deux poignées, deux nombres séparés par une virgule. Toute valeur hors limites est ramenée à la borne la plus proche.

## Variantes

### Valeur unique ou intervalle

`value`, `multiple`, `margin` • [référence](#attributs)

Deux nombres dans `value` ou l’attribut `multiple` créent deux poignées, pour les bornes inférieure et supérieure. `margin` fixe l’écart minimal entre elles. Donnez-leur des noms accessibles distincts avec `lower-label` et `upper-label`.

:::example {id="smart-components/range-slider/handles" label="Une ou deux poignées"}
:::

### Libellé et valeur

`label`, `value-display`, `prefix-text`, `suffix` • [référence](#attributs)

`label` affiche le libellé au-dessus du curseur et nomme les poignées. `value-display` règle l’affichage de la valeur : `none` (par défaut) la masque visuellement, mais chaque poignée continue de l’annoncer ; `text` affiche un nombre à la fin de la ligne du libellé ; `tooltip` affiche une infobulle au-dessus de la poignée pendant le déplacement ou le focus clavier. `prefix-text` et `suffix` ajoutent des unités.

:::example {id="smart-components/range-slider/labels" label="Libellé et valeur"}
:::

### Champ de saisie des bornes

`field` • [référence](#attributs)

`field` ajoute un champ à la fin de la piste : un intervalle, par exemple « 5 000 – 20 000 RUB », pour deux poignées, ou un seul nombre pour une poignée. Sa hauteur correspond aux autres champs de même taille. Valider un nombre avec `Enter` ou quitter le champ déplace la poignée. Déplacer la poignée actualise le nombre.

:::example {id="smart-components/range-slider/field" label="Champ « de – à»"}
:::

### Graduations et libellés de l’échelle

`ticks`, `scale`, `marks` • [référence](#attributs)

`ticks` marque chaque pas d’un point si l’échelle ne compte pas plus de vingt pas. `scale` affiche les bornes sous la piste. `marks` étiquette les valeurs choisies, par exemple `"1:faible,3:moyen,5:excellent"`.

:::example {id="smart-components/range-slider/ticks" label="Graduations et libellés"}
:::

### Remplissage de la piste

`connect` • [référence](#attributs)

`connect` détermine le segment rempli. Avec une poignée, `lower` (par défaut) remplit la piste du minimum à la poignée. `upper` remplit le segment jusqu’au maximum, pour les réglages de type « au moins ». Avec deux poignées, le segment entre les deux est rempli. `connect="false"` masque le remplissage.

:::example {id="smart-components/range-slider/connect" label="Remplissage de la piste"}
:::

### Pas et précision

`step`, `page-step`, `precision` • [référence](#attributs)

`step` fixe le pas ; sans lui, la valeur varie en continu. `page-step` règle le déplacement de `PageUp` et `PageDown`, par défaut dix pas. `precision` fixe le nombre de décimales affichées ; sinon, `step` détermine la précision. Le séparateur de milliers suit la langue de la page, par exemple « 20 000 » en français.

:::example {id="smart-components/range-slider/step" label="Pas et précision"}
:::

## États

### Indisponible

`disabled` • [référence](#attributs)

`disabled` désactive le curseur. En JavaScript, `setDisabled()` produit le même effet.

:::example {id="smart-components/range-slider/state-disabled" label="Curseur désactivé"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

Avec `readonly`, la valeur reste visible et ne peut pas être modifiée. Le composant affiche un cadre discret à la hauteur du champ, une poignée et un remplissage neutres. Les poignées restent accessibles avec `Tab` et annoncent la valeur.

:::example {id="smart-components/range-slider/readonly" label="Lecture seule"}
:::

## Comportement

### Valeur et événement

Lorsque l’utilisateur relâche une poignée, clique sur la piste ou déplace la poignée au clavier, le composant émet l’événement `change`, qui remonte dans le DOM. Son `event.detail` contient les champs suivants.

| Champ | Contenu |
|:---|:---|
| `value` | nombre ou, pour deux poignées, tableau de deux nombres |
| `values` | tableau des valeurs de toutes les poignées |
| `handleCount` | nombre de poignées, 1 ou 2 |
| `handle` | indice de la poignée déplacée, à partir de zéro |

Une valeur définie par script n’émet pas `change`. Lors d’un déplacement, la valeur varie en continu. `onUpdateValue(handler)` appelle la fonction à chaque étape avec la valeur actuelle en premier argument.

:::example {id="smart-components/range-slider/range" label="Fourchette de prix"}
:::

### Valeur par script et dans le formulaire

La propriété `value` renvoie une chaîne, avec deux nombres séparés par une virgule pour deux poignées. Affectez une chaîne, un nombre ou un tableau directement ou via `setValue()`. L’attribut `value` reflète la position des poignées.

Avec `name`, le formulaire envoie un nombre pour une poignée et deux entrées de même nom pour deux poignées (`price=5000&price=20000`). Un curseur désactivé n’envoie aucune valeur.

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### Utilisation au clavier

Les flèches déplacent la poignée d’un pas. `PageUp` et `PageDown` la déplacent de `page-step`. `Home` et `End` atteignent les bornes accessibles à cette poignée. `keyboard="false"` désactive les commandes clavier : gardez-les actives en l’absence d’autre moyen de saisie.

## Accessibilité

- Donnez un nom au curseur : un `label` visible ou un `aria-label` sur `<sf-slider-range>` est transmis à la poignée. Pour deux poignées, fournissez des noms distincts dans `lower-label` et `upper-label`.
- `Tab` place le focus sur chaque poignée à tour de rôle. De rôle `slider`, chacune annonce sa valeur avec `prefix-text` et `suffix` ainsi que les bornes autorisées selon la position de l’autre poignée.
- Les flèches déplacent la poignée d’un pas. `Home` et `End` atteignent ses bornes accessibles. `keyboard="false"` désactive les commandes clavier : gardez-les actives si aucun autre moyen de saisie n’est disponible.
- Dans un document de droite à gauche, le minimum se trouve à droite.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `min` | nombre | `0` | — | — |
| `max` | nombre | `100` | — | — |
| `start` | chaîne de caractères | vide | — | — |
| `multiple` | oui/non | non | — | — |
| `step` | nombre | — | — | — |
| `page-step` | nombre | — | — | Variation appliquée par PageUp, PageDown ou Maj avec une flèche. Par défaut, dix pas, comme pour sf-input-quantity. |
| `ticks` | oui/non | non | — | Dessine un point à chaque pas si l’échelle en compte au plus vingt. Les points reprennent la couleur de la surface derrière le curseur. |
| `scale` | oui/non | non | — | Affiche les deux bornes (min et max) sous la piste, dans la langue et le système de numération du curseur. |
| `marks` | chaîne de caractères | vide | — | Libellés pour certaines valeurs, au format valeur:texte et séparés par des virgules (1:faible,3:moyen,5:excellent). Une valeur sans texte affiche son nombre. Ces libellés remplacent les légendes des bornes. |
| `field` | oui/non | non | — | Champ de saisie des bornes (C80, C202, C261). Dès que le curseur dispose de 26rem, un champ en bout de piste affiche l’intervalle (par exemple « 5 000 – 20 000 RUB ») ou le nombre unique. En dessous, les champs des bornes occupent la largeur disponible sous la piste. Chacun affiche le nombre entier. Si les deux ne tiennent pas côte à côte, le second passe à la ligne (C261). Indiquez l’unité dans le libellé, par exemple « Prix, RUB ». La hauteur suit la taille du champ. Saisir un nombre avec ou sans unité puis valider avec Entrée ou quitter le champ déplace la poignée. Son déplacement actualise le nombre. Cette présentation masque la valeur à la fin du libellé. |
| `margin` | chaîne de caractères | vide | — | — |
| `connect` | chaîne de caractères | vide | — | — |
| `keyboard` | oui/non | oui | — | — |
| `label` | chaîne de caractères | vide | — | Libellé visible au-dessus du curseur. Il nomme les poignées sauf si aria-label, aria-labelledby ou lower-label/upper-label les nomment déjà. Jusqu’au 1er janvier 2027, les valeurs none, text et tooltip restent interprétées comme value-display. |
| `hint` | chaîne de caractères | vide | — | Texte d’aide sous le champ, comme `hint` pour sf-input (C153). Il utilise la couleur d’aide et une taille de moins que la valeur. Il décrit chaque poignée et chaque champ de borne via `aria-describedby`. |
| `help` | chaîne de caractères | vide | — | Explication ouverte par le bouton « ? » (sf-help-mark, style C133) après le libellé, comme `help` pour sf-input (C153 (8)). Le bouton reprend la taille du libellé, une taille de moins que la valeur. Il conserve la hauteur de ligne et ne fait pas partie du nom accessible des poignées. |
| `value-display` | chaîne de caractères | `none` | `none`, `text`, `tooltip` | Affiche la valeur à la fin du libellé, dans une infobulle pendant le déplacement ou le focus clavier, ou la masque visuellement. Dans tous les cas, la poignée annonce sa valeur. L’ancien nom label reste pris en charge jusqu’au 1er janvier 2027. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille sur l’échelle des champs de formulaire. La ligne mesure 32, 40 ou 48 px (28, 36 ou 44 px sur téléphone) et la poignée 20, 24 ou 28 px. |
| `prefix-text` | chaîne de caractères | vide | — | — |
| `suffix` | chaîne de caractères | vide | — | — |
| `lower-label` | chaîne de caractères | vide | — | — |
| `upper-label` | chaîne de caractères | vide | — | — |
| `precision` | entier | — | de 0 à 20 | Nombre de décimales affichées et annoncées. Par défaut, la précision vient de `step` (une décimale pour 0.5), comme pour sf-input-quantity. Elle reste au moins égale à celle du pas pour éviter des arrondis incompatibles. L’ancien nom `decimals` est pris en charge jusqu’au 1er janvier 2027. |
| `grouping` | oui/non | oui | — | Sépare les milliers selon la langue de la page (« 20 000 »). `grouping="false"` affiche les chiffres sans séparateur, pour une année ou un code. |
| `locale` | chaîne de caractères | vide | — | Langue utilisée pour la valeur. Par défaut, le curseur suit la langue de la page (`lang`) : par exemple « 2,5 kg » en français. |
| `tooltip-position` | chaîne de caractères | vide | — | Position de l’infobulle pendant le déplacement : top (par défaut) ou bottom. |
| `label-position` | chaîne de caractères | vide | — | — |
| `disabled` | oui/non | non | — | — |
| `readonly` | oui/non | non | — | Rend la valeur visible sans autoriser de modification. Affiche un cadre discret, des poignées et un remplissage neutres. Les poignées conservent le focus clavier, portent aria-readonly et annoncent la valeur. Le clavier et le pointeur ne la modifient pas. La valeur reste envoyée avec le formulaire. |
| `name` | chaîne de caractères | vide | — | Nom de la valeur dans le formulaire. Deux poignées produisent deux entrées de même nom (price=5000&price=20000). Un curseur désactivé n’envoie rien. |
| `value` | chaîne de caractères | vide | — | — |
| `aria-label` | chaîne de caractères | vide | — | — |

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
| `getSliderRoot()` | objet ou valeur vide | Renvoie la racine interne du curseur (.sf-range-slider) ou null avant le rendu. |
| `getValue()` | nombre, liste ou valeur vide | Renvoie un nombre pour une poignée, un tableau de deux nombres pour deux poignées, ou null avant la création du curseur. |
| `setValue(nextValue: number\|string\|array)` | Objet | Définit la valeur par script (nombre, chaîne avec virgule ou tableau). Sauf valeur explicite de multiple, le nombre de valeurs détermine le nombre de poignées. L’attribut value reflète la valeur autorisée selon range, step et margin. Aucun événement change n’est émis. |
| `setDisabled(nextValue?: boolean)` | Objet | Ajoute ou supprime l’attribut disabled et actualise le rendu. |
| `setState(nextState: object)` | Objet | Applique value via setValue et disabled via setDisabled. multiple fixe explicitement le nombre de poignées. Toute autre clé devient un attribut en kebab-case : false, null, undefined ou une valeur vide le suppriment ; true crée un attribut vide. |
| `onUpdateValue(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire pour sf-range-slider-update, appelé avec (value, detail, event). Ignore les valeurs autres que les fonctions. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | Objet | Équivaut à onUpdateValue. |
| `onChange(handler: function, options?: object)` | — | Écoute change lorsque la valeur est validée : handler(value, detail, event). Renvoie l’élément. |
| `onSliderChange(handler: function, options?: object\|boolean)` | Objet | Équivaut à onChange et écoute l’événement canonique change. |
| `onSet(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire pour sf-range-slider-set, appelé avec (value, detail, event). Ignore les valeurs autres que les fonctions. |
| `onSliderSet(handler: function, options?: object\|boolean)` | Objet | Équivaut à onSet. |
| `onStart(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire pour sf-range-slider-start, appelé avec (value, detail, event). Ignore les valeurs autres que les fonctions. |
| `onSliderStart(handler: function, options?: object\|boolean)` | Objet | Équivaut à onStart. |
| `onEnd(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire pour sf-range-slider-end, appelé avec (value, detail, event). Ignore les valeurs autres que les fonctions. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | Objet | Équivaut à onEnd. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | L’utilisateur a choisi une valeur en relâchant la poignée, en cliquant ou au clavier. `detail` contient `values`, `value`, `handleCount` et `handle`. Écoutez cet événement pour les choix de l’utilisateur : une affectation par script ne l’émet pas. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-slider-range>`, contrat `smart.slider-range`, version `1.8.1` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un curseur. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home` et `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider-range` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider-range` |

## Voir aussi

- [Quantité](/fr/smart/forms/quantity/) permet de choisir un nombre précis avec des boutons « − » et « + ».
- [Champ de texte](/fr/smart/forms/inputs/) permet de saisir un nombre précis à côté de l’échelle.
- [Curseur de plage avec des classes CSS](/fr/components/forms/range-slider/) présente le même curseur en HTML statique.
