---
title: "Boutons radio"
description: "Permet de choisir une option parmi plusieurs options visibles et d’envoyer sa valeur avec le formulaire."
---

# Boutons radio

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

Les boutons radio permettent de choisir une seule option dans un groupe dont toutes les options sont visibles. Pour des choix indépendants, consultez [Case à cocher](/fr/smart/forms/checkbox/). Pour une longue liste, consultez [Liste déroulante](/fr/smart/navigation/dropdown/).

Pour obtenir le même rendu avec les classes CSS, consultez [Boutons radio](/fr/components/forms/radio/). Le composant `<sf-radio>` construit le balisage à partir de ses attributs.

## Exemple

:::example {id="smart-components/radio/overview" label="Résultat" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Donnez à chaque bouton le nom commun du groupe, sa propre valeur et un libellé.

```html
<sf-radio name="publish" value="now" label="Maintenant"></sf-radio>
```

`label` est le libellé visible de l’option. Cliquer sur ce texte sélectionne l’option. Pour fournir du HTML dans le libellé ou la description, utilisez les slots du même nom que les attributs `label` et `description`.

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` accepte trois valeurs sur l’échelle des tailles : `1/2`, `1` et `2`.

:::example {id="smart-components/radio/sizes" label="Tailles des boutons radio"}
:::

### Composition

`description`, `help` • [référence](#attributs)

`description` ajoute une description sous le libellé. `help` ajoute au libellé un bouton « ? » qui ouvre une explication complémentaire. Son nom accessible reprend le libellé (« En savoir plus : … »).

:::example {id="smart-components/radio/composition" label="Libellé, description et bouton «?»"}
:::

## États

### Sélectionné

`checked`, `name` • [référence](#attributs)

`checked` sélectionne l’option et désélectionne les autres boutons radio portant le même `name`. L’attribut `checked` reflète la sélection de chaque bouton du groupe.

:::example {id="smart-components/radio/state-checked" label="Options non sélectionnée et sélectionnée"}
:::

### Désactivé

`disabled` • [référence](#attributs)

`disabled` désactive l’option.

:::example {id="smart-components/radio/state-disabled" label="Boutons radio désactivés"}
:::

### Erreur

`invalid` • [référence](#attributs)

`invalid` signale visuellement une valeur invalide par sa couleur et ajoute `aria-invalid` au bouton radio interne. Placez le message d’erreur à côté du groupe.

:::example {id="smart-components/radio/state-error" label="Groupe en erreur"}
:::

## Comportement

### Groupe et valeur

Dans un formulaire, les boutons radio de même `name` forment un groupe : sélectionner un bouton désélectionne les autres. `value` est la valeur de l’option envoyée par le formulaire. Si `value` est absent, le bouton sélectionné envoie `on`, comme un bouton radio natif. Attribuez un nom commun aux options d’une même question et un nom différent à chaque question.

Placez le groupe dans un `<fieldset>` et la question commune dans `<legend>`. Chaque bouton porte alors uniquement le libellé de son option. Si la question admet une réponse par défaut pertinente, présélectionnez-la avec `checked`.

### Valeur du formulaire

`<sf-radio>` contient un `<input type="radio">` natif. L’option sélectionnée figure donc dans `FormData` et dans les données envoyées. Réinitialiser le formulaire rétablit la sélection définie dans le balisage.

### Sélection par script et événement

Quand l’utilisateur sélectionne une option, le bouton radio interne émet l’événement natif `change`. Celui-ci se propage via `<sf-radio>` et ne comporte pas de `detail`. Écoutez-le sur `<fieldset>` ou sur le formulaire et lisez `event.target.value`.

`setChecked(true)` sélectionne l’option par script et `setDisabled()` la désactive. Ces méthodes n’émettent pas `change`.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

Dans l’exemple, choisir « Planifier » affiche un champ de date. Le bouton situé sous le groupe sélectionne le brouillon par script : comme aucun événement `change` n’est émis, la page masque elle-même le champ.

:::example {id="smart-components/radio/schedule" label="Afficher un champ selon le choix" preview=sandbox log="change" log_open=false}
:::

## Accessibilité

- Fournissez à chaque bouton radio un libellé visible dans `label`. Le composant ne propose pas de `aria-label` distinct.
- Donnez un nom commun au groupe en plaçant `<legend>` dans `<fieldset>`.
- `Tab` place le focus sur le bouton sélectionné ou, si aucun ne l’est, sur le premier bouton. Les flèches déplacent le focus et sélectionnent le nouveau bouton. `Space` sélectionne le bouton qui a le focus.
- La couleur est le seul indicateur visuel d’erreur. Associez un message au groupe avec `aria-describedby`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille du bouton radio. Plus le nombre est élevé, plus le bouton est grand. |
| `label` | chaîne de caractères | vide | — | — |
| `description` | chaîne de caractères | vide | — | — |
| `help` | chaîne de caractères | vide | — | Explication ouverte par le bouton « ? » (sf-help-mark). Le bouton suit le dernier mot du libellé à une distance de --sf-space-1/4, même si le libellé occupe plusieurs lignes. Il ouvre l’aide sans modifier la valeur. Le slot help accepte un sf-help-mark personnalisé. |
| `position` | chaîne de caractères | `start` | `start`, `end` | Position de l’indicateur dans le sens de lecture, comme pour sf-checkbox (C251). `end` place l’indicateur après la colonne de texte, en fin de ligne. En lecture de droite à gauche, sa position suit le sens du document. |
| `disabled` | oui/non | non | — | — |
| `name` | chaîne de caractères | vide | — | — |
| `value` | chaîne de caractères | `on` | — | Valeur envoyée par le bouton sélectionné. Sans valeur explicite, il envoie « on », comme un bouton radio natif. |
| `invalid` | oui/non | non | — | État d’erreur visible. Applique le style d’erreur et ajoute `aria-invalid` au champ natif. |
| `checked` | oui/non | non | — | — |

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
| `getInputElement()` | objet ou valeur vide | Renvoie le bouton radio interne ou `null` tant qu’il n’a pas été rendu. |
| `setChecked(nextValue?: boolean)` | objet | Modifie la propriété checked et l’état du champ input interne sans émettre change. |
| `setDisabled(nextValue?: boolean)` | objet | Ajoute ou supprime disabled sur l’élément et sur le champ input interne. |
| `setState(nextState: object)` | objet | Définit `checked` et `disabled`. Sélectionner ce bouton désélectionne les autres boutons du groupe. |
| `onChange(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `change` sur le bouton radio. |
| `onFocus(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `focusin` sur l’élément. |
| `onBlur(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `focusout` sur l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `null` | La sélection a changé. Écoutez cet événement pour réagir au choix de l’utilisateur. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-radio>`, contrat `smart.radio`, version `1.4.6` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un bouton radio. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, les flèches et `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/radio` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-radio` |

## Voir aussi

- [Case à cocher](/fr/smart/forms/checkbox/) permet de sélectionner plusieurs options indépendantes.
- [Liste déroulante](/fr/smart/navigation/dropdown/) permet de choisir une option dans une longue liste.
- [Boutons radio avec des classes CSS](/fr/components/forms/radio/) présente le même bouton radio en HTML statique.
- Recettes : [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/), [« Formulaire de réglages »](/fr/recipes/edit/settings-form/)
