---
title: "Quantité"
description: "Permet de saisir un nombre ou de le modifier avec les boutons « − » et « + », selon les limites et le pas définis."
---

# Quantité

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

Ce champ convient aux petites quantités à modifier par paliers : articles dans un panier, nombre de personnes ou résultats par page. Saisissez le nombre ou utilisez les boutons « − » et « + » pour le faire varier dans les limites prévues.

Équivalent CSS pour un balisage statique sans JavaScript : [Quantité](/fr/components/forms/quantity/).

## Exemple

Modifiez une quantité dans le panier : le montant de la ligne et le total sont recalculés. Pour le stylo, la limite supérieure correspond au stock restant. Le bouton « + » est désactivé à cette limite. À la limite inférieure, « − » devient une corbeille (`removable`) : cliquez dessus, la ligne quitte le panier et un message propose « Rétablir ». Le journal sous l’exemple affiche les événements.

:::example {id="smart-components/quantity/overview" label="Panier" preview=sandbox log_console=true log_open=false}
:::

Donnez au champ un libellé, un nom pour le formulaire et des limites.

```html
<sf-input-quantity label="Nombre de personnes" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## Quand l’utiliser

- **Petit nombre entier à modifier par paliers** : articles, personnes, places ou résultats par page.
- **Nombre dont les limites sont connues** : de 1 au stock disponible, ou de 5 à 100.

## Quand choisir un autre composant

- **Somme, longueur ou poids à saisir directement** : utilisez [Champ de texte](/fr/smart/forms/inputs/#type-de-valeur) avec `input-type="number"` si les boutons ne facilitent pas la saisie.
- **Valeur que l’on situe plus facilement sur une échelle** : pour un volume ou une fourchette de prix, utilisez [Curseur de plage](/fr/smart/forms/range-slider/).
- **Choix parmi plusieurs valeurs prédéfinies** : utilisez [Boutons radio](/fr/smart/forms/radio/).

## Usages courants

### Aide associée au libellé

`help` • [référence](#attributs)

`help` ajoute après le libellé un bouton « ? » qui ouvre une explication complémentaire sans augmenter la hauteur de ligne. Le nom du bouton reprend le libellé, par exemple « En savoir plus : articles par lot ». `hint` affiche une aide permanente sous le champ.

:::example {id="smart-components/quantity/help" label="Bouton « ? » à côté du libellé"}
:::

### Limites et pas

`min`, `max`, `step`, `page-step` • par défaut `step="1"` • [référence](#attributs)

Les limites encadrent la saisie. Le pas détermine la variation appliquée par les boutons « − », « + » et les flèches. `page-step` règle celle de `PageUp` et `PageDown`, par défaut dix pas.

:::example {id="smart-components/quantity/bounds" label="Pas et année"}
:::

`grouping="false"` affiche les chiffres sans séparateur de milliers, ce qui convient à une année ou à un code comme dans le second champ.

### Nombre décimal

`step`, `precision` • [référence](#attributs)

Le pas détermine le nombre de décimales : `0.25` en donne deux. `precision` permet de le définir explicitement. Si aucune décimale n’est autorisée, le séparateur décimal ne peut pas être saisi.

:::example {id="smart-components/quantity/decimals" label="Poids et échelle"}
:::

Écrivez `value` avec un point (`2.5`). L’affichage suit les conventions de la page : en français, une virgule sépare les décimales et une espace sépare les milliers. Le formulaire reçoit toujours un point décimal et aucun séparateur de milliers.

### Valeur héritée

`inherited-value`, `inherited-text`, `reset-label` • [référence](#attributs)

La valeur héritée s’applique en l’absence de valeur propre, par exemple lorsqu’elle vient d’une rubrique parente. Le champ vide l’affiche dans la couleur de l’aide avec une mention d’héritage, mais ne l’envoie pas avec le formulaire. Saisissez un nombre puis cliquez sur le bouton de réinitialisation pour rétablir la valeur héritée.

:::example {id="smart-components/quantity/inherited" label="Résultats par page"}
:::

## Apparence

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

À chaque taille, le champ a la même hauteur qu’un bouton de taille correspondante. Il s’aligne ainsi avec les boutons et les autres champs.

:::example {id="smart-components/quantity/sizes" label="Tailles"}
:::

La page détermine la largeur du champ. Dans ces exemples, elle est adaptée au nombre et n’occupe pas toute la colonne.

## États

### Limite atteinte

`min`, `max` • [référence](#attributs)

À chaque limite, le bouton qui permettrait de la dépasser est désactivé.

:::example {id="smart-components/quantity/state-bound" label="Aux limites"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

La valeur est visible et envoyée avec le formulaire. Les boutons et les touches ne la modifient pas.

:::example {id="smart-components/quantity/state-readonly" label="Lecture seule"}
:::

### Désactivé

`disabled` • [référence](#attributs)

La valeur est visible, mais ne peut pas être modifiée et reste exclue du formulaire.

:::example {id="smart-components/quantity/state-disabled" label="Champ désactivé"}
:::

### Erreur

`invalid`, `error-message` • [référence](#attributs)

Une valeur comprise dans les limites du champ peut être invalide, par exemple si le stock disponible est inférieur à la quantité demandée. Le message remplace l’aide et le champ reçoit `aria-invalid`.

:::example {id="smart-components/quantity/state-error" label="Quantité supérieure au stock"}
:::

## Utilisation en JavaScript

### Valeur et événements

`value` • [référence](#événements)

La propriété `value` renvoie le nombre ou `null`.

| Événement | Déclenchement |
|:---|:---|
| `input` | La valeur varie : pendant la saisie, dès que le texte représente un nombre différent ; avec une touche ou un bouton, à chaque pas. |
| `change` | La valeur est validée après une saisie (avec `Enter` ou à la perte de focus), une fois pour toute la durée du maintien d’un bouton ou pour chaque pression sur une touche. |
| `sf-field-reset` | l’utilisateur a demandé de rétablir la valeur héritée |

Pour `input` et `change`, `detail` contient `value`, `text`, `name` et `source` et indique l’origine du changement. Le journal sous [exemple](#exemple) affiche les événements.

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()` et `stepDown()` modifient la valeur par script sans émettre d’événement. `setError()` affiche ou efface une erreur.

## Accessibilité

- Le champ a le rôle `spinbutton` avec `aria-valuenow`, `aria-valuemin`, `aria-valuemax` et `aria-valuetext` dans le format de la langue de la page. `label` ou `aria-label` lui donne son nom. Dans l’exemple du panier, chaque champ sans libellé visible utilise `aria-label` pour annoncer le nom de l’article.
- `↑` et `↓` modifient la valeur d’un pas, `PageUp` et `PageDown` de dix pas. `Home` et `End` atteignent les limites. `Enter` valide la saisie et `Escape` l’annule.
- « − » et « + » sont des boutons accessibles nommés « Diminuer la valeur » et « Augmenter la valeur ». `decrement-label` et `increment-label` personnalisent ces noms.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `name` | chaîne de caractères | vide | — | Nom du champ dans le formulaire. Un input masqué transmet la valeur avec un point décimal et sans séparateur de milliers (`2567.50`), quel que soit l’affichage. Le champ visible ne porte pas de nom de formulaire. |
| `label` | chaîne de caractères | vide | — | Libellé au-dessus du champ qui nomme le spinbutton. Le slot `label` accepte du HTML. |
| `hint` | chaîne de caractères | vide | — | Explication sous le champ. Le slot `hint` accepte également du HTML. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le texte du libellé (C153 (8)). Comme le libellé, le bouton mesure une taille de moins que la valeur et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans texte, le bouton n’apparaît pas. |
| `placeholder` | chaîne de caractères | vide | — | Texte affiché dans le champ vide. |
| `min` | nombre | — | — | Limite inférieure. À cette valeur, « − » est désactivé. La touche Début atteint la limite. Un nombre saisi sous la limite reste affiché après validation et le champ signale une erreur. Sans valeur, aucune limite inférieure. Le signe moins est autorisé sans limite ou si la limite est négative. |
| `max` | nombre | — | — | Limite supérieure. À cette valeur, « + » est désactivé. La touche Fin atteint la limite. Un nombre supérieur saisi au clavier est ramené à cette limite à la validation. Sans valeur, aucune limite supérieure. |
| `step` | nombre | `1` | — | Variation appliquée par « − », « + », ArrowUp et ArrowDown. Accepte un nombre positif, sinon utilise 1. Le nombre de décimales du pas détermine celui du champ, sauf si `precision` en définit un autre. |
| `page-step` | nombre | — | — | Variation appliquée par PageUp et PageDown. Par défaut, dix pas. |
| `precision` | entier | — | de 0 à 20 | Nombre de décimales affichées et conservées. Par défaut, il est déduit de `step` (deux pour 0.25). Sans décimales, le séparateur décimal est refusé. |
| `grouping` | oui/non | oui | — | Sépare les milliers selon la langue de la page (« 2 567 »). `grouping="false"` affiche les chiffres sans séparateur, pour une année ou un code. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled` | Présentation du champ, comme `appearance` sur sf-input (C283). `bordered` (par défaut) affiche un cadre. `filled` utilise le fond du conteneur et un trait inférieur, comme sf-input--filled et la version avec classes sf-quantity--filled. |
| `steppers` | chaîne de caractères | `sides` | `sides`, `none` | Présentation (décision C53). `sides` place « − » et « + » de chaque côté du nombre pour changer une quantité par paliers (panier, personnes, résultats par page). `none` affiche un champ numérique simple pour une valeur précise (année, poids, prix). Les flèches, PageUp/PageDown et Home/End restent utilisables. |
| `unit` | chaîne de caractères | vide | — | Unité en couleur atténuée après le nombre (« kg », « % », « € »). Le spinbutton l’annonce avec la valeur (« 2,5 kg »). |
| `digits` | entier | — | de 1 à 20 | Largeur réservée au nombre, en caractères. Par défaut, elle correspond à la plus longue des valeurs min, max, actuelle et héritée, avec les décimales du champ. Le minimum est 2 ; sans max, la largeur est de 6. Utilisez la même largeur pour aligner plusieurs champs dans une colonne. |
| `locale` | chaîne de caractères | vide | — | Langue utilisée pour afficher et lire le nombre. Par défaut, le champ suit la langue de la page (`lang`), avec une virgule pour les décimales en français. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du champ, sur la même échelle que sf-input (1/3, 1/2, 1, 2, 3). Le cadre, les boutons et le nombre suivent cette taille. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur adaptée à la valeur attendue : `short` correspond à 20 caractères sur l’échelle de largeurs (`--sf-field--width-short`, pour une date, un nombre ou un code), `medium` à 28 (nom ou téléphone), `long` à 44 (chemin, adresse e-mail ou postale). Le champ ne dépasse ni cette largeur ni celle de son conteneur. Pour un texte de 16 px, les largeurs sont 160, 224 et 352 px. En densité compacte et sur téléphone, elles sont de 140, 196 et 308 px. Par défaut, le champ occupe toute la largeur disponible. |
| `required` | oui/non | non | — | Un nombre est obligatoire. L’envoi du formulaire est bloqué tant que le champ est vide. |
| `disabled` | oui/non | non | — | Désactive le champ et ses deux boutons. La valeur reste visible, mais l’input masqué est exclu de l’envoi. |
| `readonly` | oui/non | non | — | Le champ est en lecture seule. La valeur reste visible et les boutons comme les touches ne la modifient pas. |
| `invalid` | oui/non | non | — | État d’erreur. Le contour et le message prennent la couleur d’erreur et le champ reçoit aria-invalid. |
| `error-message` | chaîne de caractères | vide | — | Message remplaçant l’aide tant que le champ est en erreur. Le slot `error` accepte également du HTML. |
| `decrement-label` | chaîne de caractères | — | — | Nom accessible du bouton « − ». Par défaut, le composant utilise le libellé de la langue de la page. |
| `increment-label` | chaîne de caractères | — | — | Nom accessible du bouton « + ». Par défaut, le composant utilise le libellé de la langue de la page. |
| `removable` | oui/non | non | — | Mode de suppression pour une ligne de panier. À la limite inférieure, « − » est remplacé par une corbeille grise dans le même bouton, toujours accessible avec Tab. Cliquer dessus ou saisir « 0 » puis Entrée lorsque 0 est inférieur à `min` émet l’événement annulable `sf-input-quantity-remove` (voir `{value, name, source}` dans `detail`). Si l’on maintient « − », la décrémentation s’arrête à la limite : il faut appuyer de nouveau pour demander la suppression. La page supprime la ligne et peut proposer de la rétablir. Une limite inférieure est nécessaire. Désactivé par défaut. |
| `remove-label` | chaîne de caractères | — | — | Nom accessible de la corbeille en mode suppression (C122). Par défaut, le composant utilise la langue de la page. Dans un panier, utilisez « Retirer du panier ». |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du spinbutton sans libellé visible. Une page qui affiche déjà son propre libellé peut ainsi nommer le champ sans le répéter. |
| `value` | chaîne de caractères | vide | — | Nombre avec un point décimal (`2567.5`). Une valeur vide signifie qu’aucun nombre n’est défini. La propriété renvoie un nombre ou null et accepte également une chaîne numérique. La valeur est arrondie au nombre de décimales du champ. Une affectation par script n’émet aucun événement. |
| `inherited-value` | chaîne de caractères | vide | — | Valeur héritée utilisée lorsque le champ n’a pas de nombre propre, par exemple un réglage parent. Elle apparaît atténuée avec une mention d’héritage, tandis que la valeur du formulaire reste vide. Après une saisie, le bouton de réinitialisation rétablit cet état. |
| `inherited-text` | chaîne de caractères | vide | — | Texte de l’indicateur affiché lorsque la valeur est héritée. Par défaut, le composant utilise le libellé de la langue de la page. |
| `reset-label` | chaîne de caractères | vide | — | Nom accessible du bouton qui rétablit la valeur héritée. Par défaut, le composant utilise le libellé de la langue de la page. |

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
| `clear()` | Objet | Efface la valeur par script, comme setValue(null). Renvoie l’élément. |
| `stepUp(args?: object)` | Objet | Augmente la valeur de `count` pas (1 par défaut), dans les limites du champ. N’émet aucun événement. Renvoie l’élément. |
| `stepDown(args?: object)` | Objet | Diminue la valeur de `count` pas (1 par défaut), dans les limites du champ. N’émet aucun événement. Renvoie l’élément. |
| `setError(args: object)` | Objet | Affiche une erreur et son message, ou les efface si le message est vide. Met à jour error-message et invalid. Renvoie l’élément. |
| `setValue(value: number\|string\|null)` | Objet | Définit un nombre par script à partir d’un nombre, d’une chaîne avec point décimal ou de null pour effacer la valeur. Arrondit à la précision du champ sans appliquer les limites. N’émet aucun événement. Renvoie l’élément. |
| `resetToInherited()` | oui/non | Rétablit la valeur héritée comme le bouton de réinitialisation. Émet d’abord sf-field-reset (annulable), puis input et change. Indique si la réinitialisation a eu lieu. |
| `getInputElement()` | objet ou valeur vide | Renvoie le champ de texte ayant le rôle spinbutton, ou null avant le rendu. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | Valeur validée par l’utilisateur : après la saisie (Entrée ou perte de focus), une fois par pression prolongée d’un bouton, une pression sur une touche ou une réinitialisation. CustomEvent est émis sur le composant ; l’événement change natif du champ reste interne. Reformater le texte sans changer la valeur n’émet aucun événement. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | La valeur change à la saisie dès que le texte représente un autre nombre, à chaque pas d’un bouton ou d’une touche et avant tout change si la valeur correspondante n’a pas encore été signalée. detail est identique à celui de change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utilisateur demande de rétablir la valeur héritée. Le formulaire peut écouter cet événement commun à tous les champs concernés et les distinguer par `detail.tag`. L’événement précède la suppression de la valeur : `preventDefault()` la conserve. Sinon, le champ efface sa valeur, émet l’événement habituel `change`, affiche de nouveau la valeur héritée et reprend le focus. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122. En mode suppression, demande de retirer la ligne : l’utilisateur a cliqué sur la corbeille ou saisi « 0 » puis Entrée. La page se charge de supprimer la ligne. Après une saisie de « 0 », si la demande suit son cours, la saisie est annulée. Si la demande est annulée, « 0 » reste affiché avec une erreur de limite. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-quantity>`, contrat `smart.input-quantity`, version `1.13.2` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un champ numérique. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter` et `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## Voir aussi

- [Curseur de plage](/fr/smart/forms/range-slider/) permet de choisir une valeur sur une échelle.
- [Champ de texte](/fr/smart/forms/inputs/) permet de saisir un nombre sans boutons.
- [Quantité avec des classes CSS](/fr/components/forms/quantity/) présente le même champ en HTML statique.
- Recettes : [« Passer une commande »](/fr/recipes/edit/checkout/)
