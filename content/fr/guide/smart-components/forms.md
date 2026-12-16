---
title: "Champs de formulaire"
description: "Découvrez comment les champs Smart participent aux formulaires : transmission des valeurs, réinitialisation, restauration, erreurs de validation et valeurs héritées."
---

# Champs de formulaire

Un champ Smart participe au formulaire HTML comme un champ natif. Le formulaire peut en lire et transmettre la valeur, le réinitialiser et le valider. Cette page présente la section `form` du manifeste, le comportement des champs, leur validation, les assemblages qui les regroupent et les traits communs, notamment pour les valeurs héritées.

## La section `form`

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

Cette section identifie la valeur du composant qui sert de valeur de champ. Elle spécifie où obtenir le nom du champ, la valeur par défaut et les paramètres requis, désactivés et en lecture seule. Elle spécifie également la valeur à soumettre et la valeur à restaurer lors de la réinitialisation.

## Garanties sur le terrain

1. **Association des formulaires.** Le champ est un élément personnalisé associé aux formulaires (`static formAssociated`, `ElementInternals`). Les API des formulaires et les sélecteurs fonctionnent avec l'élément lui-même : `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()`, et `:invalid`.
2. **Format de soumission.** La valeur soumise est indépendante de la langue de la page. Par exemple, un champ affichant `2,567.50` soumet `2567.50`, avec un point décimale et aucun séparateur de groupe. Un commutateur qui est allumé et n'a pas de `value` soumet `on`, tout comme une case à cocher native.
3. **Quand soumettre.** Champs et champs désactivés sans nom ne soumettre rien. Les champs en lecture seule présentent leurs valeurs.
4. **Réinitialiser et restaurer.** Sur `form.reset()`, le champ restaure sa valeur par défaut sans envoyer d'événements. Il restaure l'état enregistré par `formStateRestoreCallback`.
5. **Validation.** Le champ expose `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form` et `labels`.
6. **Commandes internes.**Les composants rendent dans la lumière DOM, donc un `<input>` interne, `<select>`, ou commutateur avec un attribut `name` participerait au formulaire page. Laissez `name` hors contrôle interne afin que le composant contribue seulement à sa propre valeur.

La norme appelle à soumettre des valeurs par `ElementInternals`. Certains champs soumettent encore leur valeur par un `input` caché .

## Validation de la valeur

- Chaque champ déclare les erreurs de validation qu'il peut signaler. Les catégories correspondent au navigateur `ValidityState` :

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` est l'état d'erreur **visible**. Il devient actif lorsque la validation échoue après que l'utilisateur a interact avec le champ.
- L'action `set-error {message}` définit `custom-error` et empêche la soumission des formulaires. La norme nécessite l'erreur de bloquer la soumission ainsi que de changer l'apparence du champ. Actuellement `sf-input-quantity` et `sf-input-image` fournissent cette action.
- Utilisez `error-message` pour fournir le texte d'erreur personnalisé.

```js
// #montant est le champ de quantité <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: 'La quantité dépasse le stock disponible' });
amount.form.reportValidity(); // faux: le formulaire ne sera pas soumis
```

## Assemblage utilisé comme formulaire

Un assemblage dont les parties sont des champs de forme peut déclarer `"form": {"aggregates": true}`. La compilation ajoute les membres d'interface suivants :

| Membre | Nom | Comportement |
|:---|:---|:---|
| Valeur | `valid` | C'est vrai lorsque chaque champ présente actuellement passe validation. |
| Valeur | `value` | Un objet contenant des valeurs de champ claquées par rôle, par exemple `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`. |
| Décision | `check-validity` | Retourne `applied` si chaque champ est valide. Sinon, il retourne `refused {reason: invalid}` et montre l'erreur sur chaque champ non valide. |
| Décision | `reset` | Restaure chaque champ à sa valeur par défaut. |

- Les parties omises par `if` et les parties dans un conteneur caché (`hidden`) sont exclues de `valid` et `value`. Voir [Pièces de présentation et de cache](/fr/guide/smart-components/assemblies/#pièces-de-présentation-et-de-cache).
- Dans l'assemblage, `valid` et `value` sont des clés dérivées ajoutées par la construction. Les règles et autres clés dérivées peuvent les lire. Aucune des clés n'a un scénariste. Un ensemble parent peut les lier comme toute autre valeur.
- Un `<form>` natif autour de l'assemblage continue de fonctionner parce que chaque domaine a sa propre association de forme.

Utilisez une clé dérivée pour désactiver le bouton de soumission lorsque le formulaire est invalide :

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## Les événements `input` et `change`

Les deux événements signalent les changements d'utilisateur. Le champ expédie `change` une fois lorsque l'utilisateur effectue une valeur, par exemple en appuyant sur Enter, en laissant le champ, ou en appuyant sur un bouton stepper. Maintenez un bouton stepper produit un `change` pour toute la séquence. Une réinitialisation d'une valeur héréditaire rapporte un changement avec `source: reset`.

## Traits partagés

Un trait définit une interface partagée par plusieurs composants. Déclarez le trait une fois et l'incluez dans un manifeste de composants :

```json
"traits": ["field-inherit@1"]
```

- Un répertoire de traits contient `trait.json` pour ses paramètres, valeurs, événements et actions, un fragment de modèle inclus avec `<x-include>`, et un répertoire `lang/`.
- La compilation fusionne le trait dans l'interface du composant. La validation échoue si un membre du trait et un membre du composant ont le même nom.
- La documentation et Studio décrivent le trait une fois et y font un lien.
- Un événement de trait utilise le nom `sf-<trait>-<verb>` et inclut `tag` dans `detail`, de sorte que le formulaire peut utiliser un auditeur pour tous ses champs. Un composant peut ajouter `<tag>-<verb>` comme un alias.

## Valeurs héritées avec `field-inherit`

Un champ peut afficher une valeur héritée de sa section, de son modèle ou de ses paramètres globaux. Le trait `field-inherit` est utilisé par `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch`, et `sf-input-quantity`. Il fournit ces membres d'interface :

| Membre | Noms |
|:---|:---|
| Paramètres | `inherited-value` (facultatif), `inherited-text` (affichage du texte), `reset-label` |
| Valeur | `is-inherited` |
| Décision | `reset-to-inherited`, qui retourne `applied` ou `refused` |
| Événement | `sf-field-reset {tag, value, inherited-value, name}`, un événement annulable |

Bien que le champ n'ait pas de valeur propre :

- Il affiche la valeur héréditaire comme un indice. En mode couleurs forcées, le indice utilise la couleur du texte de la page pour indiquer une valeur héréditaire, plutôt que la couleur du marqueur de position du système.
- Le formulaire reçoit une valeur vide, et l'hôte a l'attribut `data-inherited`.
- Une valeur héréditaire **ne satisfait pas `required` **. L'utilisateur doit fournir une valeur.

```html
<sf-input name="title" label="Rubrique" inherited-value="Actualités de l’entreprise"
          inherited-text="A partir des paramètres de section" required></sf-input>
```

## Voir aussi

- [Modèle de composant](/fr/guide/smart-components/model/) explique les valeurs par défaut et les valeurs courantes.
- [Intégration dans une page](/fr/guide/smart-components/page/) couvre l'événement `change` et les demandes annulables.
- [Vérifications](/fr/guide/smart-components/quality/) couvre la validation du champ de formulaire.
