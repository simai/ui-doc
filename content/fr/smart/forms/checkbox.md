---
title: "Case à cocher"
description: "Permet de cocher des options indépendantes et d’envoyer les valeurs sélectionnées avec le formulaire."
---

# Case à cocher

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

Chaque case se coche ou se décoche indépendamment des autres. Pour sélectionner une seule option dans un groupe, utilisez [Boutons radio](/fr/smart/forms/radio/). Pour un réglage qui prend effet immédiatement, utilisez [Interrupteur](/fr/smart/forms/switch/).

Pour obtenir le même rendu avec des classes CSS, consultez [Case à cocher](/fr/components/forms/checkbox/). Le composant `<sf-checkbox>` construit ce balisage à partir de ses attributs.

## Exemple

:::example {id="smart-components/checkbox/overview" label="Résultat" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Donnez un libellé à chaque case. Dans un formulaire, indiquez également un nom et une valeur.

```html
<sf-checkbox name="terms" value="accepted" label="J’accepte les conditions"></sf-checkbox>
```

`label` donne à l’option son libellé visible. Si la case n’a pas de libellé visible, par exemple pour sélectionner une ligne de tableau, donnez-lui un nom avec `aria-label`. Pour utiliser du HTML dans le libellé ou la description, placez-le dans les slots du même nom que les attributs `label` et `description`.

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` accepte trois valeurs sur l’échelle des tailles : `1/2`, `1` et `2`.

:::example {id="smart-components/checkbox/sizes" label="Tailles des cases à cocher"}
:::

### Composition

`description`, `help` • [référence](#attributs)

`description` ajoute une explication sous le libellé. Le libellé et la description partagent le même `<label>` que la case : cliquer sur le texte coche ou décoche la case. `help` ajoute après le libellé un bouton « ? » qui ouvre une explication complémentaire. Son nom accessible reprend le libellé (« En savoir plus : … »).

:::example {id="smart-components/checkbox/composition" label="Libellé, description et bouton «?»"}
:::

### Position de l’indicateur

`position` • valeur par défaut : `start` • [référence](#attributs)

`position="end"` place la case après le texte, à la fin de la ligne. Par défaut (`start`), elle apparaît au début.

:::example {id="smart-components/checkbox/position" label="Position de l’indicateur"}
:::

## États

### Coché

`checked`, `indeterminate` • [référence](#attributs)

`checked` coche la case. Les attributs `checked` et `indeterminate` de l’élément reflètent l’état de la case.

:::example {id="smart-components/checkbox/state-checked" label="Case décochée et case cochée"}
:::

### État mixte

`controls`, `indeterminate` • [référence](#attributs)

Pour qu’une case contrôle un groupe, donnez à `controls` les identifiants des cases enfants, séparés par des espaces. La case parente est cochée si toutes le sont, mixte si certaines le sont et décochée si aucune ne l’est. Cliquer dessus coche toutes les cases, ou les décoche si toutes étaient cochées. Chaque case modifiée émet `change`. Le composant gère ce comportement sans script supplémentaire.

Sur une case sans `controls`, `indeterminate` indique visuellement un état mixte. La valeur reste inchangée et l’indication disparaît au clic.

:::example {id="smart-components/checkbox/select-all" label="État mixte"}
:::

### Indisponible

`disabled` • [référence](#attributs)

`disabled` désactive la case, quel que soit son état.

:::example {id="smart-components/checkbox/state-disabled" label="Cases désactivées"}
:::

### Erreur

`invalid` • [référence](#attributs)

`invalid` indique que la valeur est invalide et ajoute `aria-invalid` à la case interne. Placez le message d’erreur à côté du groupe et associez-le au moyen de `aria-describedby` : le composant n’affiche pas lui-même ce message.

:::example {id="smart-components/checkbox/state-error" label="Case en erreur"}
:::

## Comportement

### Groupe d’options

Regroupez les cases à cocher liées dans un `<fieldset>` : la question commune
s’écrit dans `<legend>`, et chaque case garde son propre libellé. Un même
`name` pour les cases du groupe (`notifications[]` dans l’exemple) réunit les
valeurs cochées dans une seule liste à l’envoi du formulaire. Cochez des
options et cliquez sur « Enregistrer » : le journal affichera la liste envoyée
avec le formulaire.

:::example {id="smart-components/checkbox/group" label="Groupe dans un formulaire" preview=sandbox log_console=true log_open=false}
:::

### Valeur du formulaire

`<sf-checkbox>` contient un `<input type="checkbox">` natif avec les attributs `name` et `value` fournis. Une case cochée figure donc dans `FormData` et dans les données envoyées par le formulaire. Sans `value`, elle envoie `on`, comme une case native. Réinitialiser le formulaire rétablit l’état défini par `checked` dans le balisage.

### Modification par script et événement

Quand l’utilisateur coche ou décoche la case, la case interne émet l’événement natif `change`. Celui-ci se propage via `<sf-checkbox>` et ne comporte pas de `detail`. Lisez l’état dans `event.target.checked` ou à l’aide de `isChecked()`.

`setChecked()`, `setIndeterminate()` et `setDisabled()` modifient l’état par script sans émettre `change`. Sur un élément créé avec `SF.createAsync`, appelez ces méthodes après son insertion dans la page et après `whenRendered()`.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: 'J’accepte les conditions',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

Dans cet exemple, le script crée la case. Lorsque l’utilisateur la coche, l’événement `change` permet d’activer le bouton « Continuer ». Lorsque le script la décoche, aucun événement n’est émis : la page désactive alors elle-même le bouton.

:::example {id="smart-components/checkbox/from-code" label="Case créée par script" preview=sandbox log="change" log_open=false}
:::

## Accessibilité

- Chaque case doit avoir un nom accessible. Utilisez un `label` visible ou, en l’absence de libellé visible, `aria-label` (par exemple pour sélectionner une ligne de tableau). Ce nom est transmis à la case interne.
- `Tab` déplace le focus sur chaque case à tour de rôle. `Space` coche ou décoche la case. Le focus est visible sur la case elle-même.
- `<legend>` contient la question commune au groupe. Le lecteur d’écran l’annonce avant la première option.
- Le lecteur d’écran annonce une case dans l’état mixte comme « partiellement cochée ».

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille de la case. Plus le nombre est élevé, plus la case est grande. |
| `label` | chaîne de caractères | vide | — | — |
| `description` | chaîne de caractères | vide | — | — |
| `help` | chaîne de caractères | vide | — | Texte d’aide ouvert par le bouton « ? » (sf-help-mark). Le bouton suit le dernier mot du libellé à une distance de --sf-space-1/4, y compris lorsque le texte occupe plusieurs lignes ou que position vaut end. Il ouvre l’aide sans modifier la case. Pour personnaliser l’aide, placez votre propre sf-help-mark dans le slot help. |
| `position` | chaîne de caractères | `start` | `start`, `end` | Position de l’indicateur par rapport au texte, dans le sens de lecture. |
| `controls` | chaîne de caractères | vide | — | Case parente (C165 (2)). Indiquez les identifiants des cases enfants séparés par des espaces, comme pour `aria-controls`. La case parente suit leurs changements : elle est cochée si toutes le sont, mixte si certaines le sont et décochée si aucune ne l’est. Un clic coche toutes les cases modifiables ou les décoche si elles étaient toutes cochées. Chaque case modifiée émet `change`, comme après un clic direct. Les cases désactivées participent au calcul de l’état mais conservent leur valeur. L’élément `input` interne reçoit `aria-controls`. Une valeur vide produit une case ordinaire. |
| `disabled` | oui/non | non | — | — |
| `name` | chaîne de caractères | vide | — | — |
| `value` | chaîne de caractères | `on` | — | Valeur envoyée lorsque la case est cochée. Sans valeur explicite, elle envoie « on », comme une case native. |
| `invalid` | oui/non | non | — | État d’erreur visible. Applique le style d’erreur et ajoute `aria-invalid` au champ natif. |
| `error-message` | chaîne de caractères | vide | — | Message sous le contrôle pendant l’état d’erreur, dans la couleur d’erreur. Expliquez le problème comme pour les autres champs (`sf-input`, `sf-input-choice`). Ce texte décrit le contrôle natif. Sans `invalid`, aucun message n’apparaît. |
| `checked` | oui/non | non | — | — |
| `indeterminate` | oui/non | non | — | État visuel mixte d’une case qui représente plusieurs options liées. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible d’une case sans libellé visible. |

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
| `getInputElement()` | objet ou valeur vide | Renvoie la case interne ou `null` tant qu’elle n’a pas été rendue. |
| `isChecked()` | oui/non | Indique si la case est cochée. |
| `setChecked(nextValue?: boolean\|string)` | objet | Coche ou décoche la case. Renvoie l’élément. |
| `setIndeterminate(nextValue?: boolean\|string)` | objet | Active ou désactive l’état intermédiaire « partiellement coché ». Renvoie l’élément. |
| `setDisabled(nextValue?: boolean\|string)` | objet | Désactive ou réactive la case. Renvoie l’élément. |
| `setBooleanStateAttribute(name: string, value: boolean)` | vide | Ajoute l’attribut indiqué avec une valeur vide si value est vrai. Dans le cas contraire, supprime l’attribut. |
| `setState(nextState?: object)` | objet | Définit `checked`, `indeterminate` et `disabled` en un seul appel. Les autres clés deviennent des attributs de l’élément. Renvoie l’élément. |
| `onChange(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `change` sur la balise. Renvoie la balise. |
| `onFocus(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `focusin` sur la balise. Renvoie la balise. |
| `onBlur(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à `focusout` sur la balise. Renvoie la balise. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `null` | La case a été cochée ou décochée. L’événement ne comporte pas de `detail`. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-checkbox>`, contrat `smart.checkbox`, version `1.6.2` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncée comme une case à cocher. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab` et `Espace`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## Voir aussi

- [Boutons radio](/fr/smart/forms/radio/) permet de sélectionner une seule option parmi plusieurs.
- [Interrupteur](/fr/smart/forms/switch/) sert aux réglages qui prennent effet immédiatement.
- [Case à cocher avec des classes CSS](/fr/components/forms/checkbox/) présente la même case en HTML statique.
- Recettes: [« Dialogue avec formulaire »](/fr/recipes/edit/dialog-form/), [« Passer une commande »](/fr/recipes/edit/checkout/), [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/)
