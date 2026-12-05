---
title: "Interrupteur"
description: "Active ou désactive un réglage dès que l’utilisateur actionne l’interrupteur."
---

# Interrupteur

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

L’interrupteur applique le réglage dès qu’on l’actionne. Le libellé nomme la fonctionnalité (« Notifications », « Mode compact ») : la position de l’interrupteur suffit pour indiquer si elle est activée. Quand la valeur doit être envoyée avec le formulaire après confirmation, utilisez [Case à cocher](/fr/smart/forms/checkbox/).

Pour obtenir le même rendu avec des classes CSS, consultez [Interrupteur](/fr/components/forms/switch/). Le composant `<sf-switch>` construit ce balisage à partir de ses attributs.

## Exemple

:::example {id="smart-components/switch/overview" label="Résultat" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Balisage

Donnez un libellé à l’interrupteur. Dans un formulaire, indiquez également un nom et une valeur.

```html
<sf-switch name="compact" value="on" label="Mode compact"></sf-switch>
```

- L’interrupteur doit avoir un nom. Fournissez un libellé visible dans `label` ou, si la page affiche déjà ce libellé, dans `aria-label`. `description` ajoute une description. Pour fournir du HTML, utilisez les slots `label` et `description`.
- Si la page affiche déjà le libellé, par exemple dans un panneau qui le place à côté de l’interrupteur, omettez `label` et renseignez `aria-label`. Le champ natif reçoit ainsi son nom et le libellé ne s’affiche qu’une fois. En présence d’un libellé visible, `aria-label` reste sans effet.
- Pour transmettre la valeur avec le formulaire, définissez `name` et `value`. Sans `value`, l’interrupteur activé envoie `on`.
- Le composant crée un `<input type="checkbox" role="switch">` natif portant les attributs `name` et `value` fournis. La piste et le curseur habillent ce champ.

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` accepte trois tailles : `1/2`, `1` et `2`. Choisissez la même taille que pour les champs et les boutons du formulaire.

:::example {id="smart-components/switch/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Longueur de la piste

`short` • désactivé par défaut • [référence](#attributs)

Dans une liste de réglages compacte, la piste courte occupe moins de place : sa longueur correspond à une fois et demie sa hauteur, contre deux fois pour la piste standard.

:::example {id="smart-components/switch/track" label="Piste standard et piste courte"}
:::

### Composition

`label`, `description`, `help` • [référence](#attributs)

`label` nomme le réglage et `description` explique son effet. `help` ajoute au libellé un bouton « ? » qui ouvre une explication complémentaire. Son nom accessible reprend le libellé (« En savoir plus : … »).

:::example {id="smart-components/switch/labels" label="Composition"}
:::

## États

### Activé

`checked` • [référence](#attributs)

`checked` active l’interrupteur. L’attribut suit sa position : il est ajouté ou supprimé lorsque l’utilisateur actionne l’interrupteur.

:::example {id="smart-components/switch/state-checked" label="Désactivé et activé"}
:::

### Indisponible

`disabled` • [référence](#attributs)

`disabled` empêche de changer la position de l’interrupteur et l’exclut des données envoyées par le formulaire.

:::example {id="smart-components/switch/state-disabled" label="Indisponible"}
:::

## Comportement

### Valeur du formulaire

Seul un interrupteur en position activée figure dans `FormData` et dans les données envoyées. Réinitialiser le formulaire rétablit la position définie dans le balisage par `checked`.

### Appliquer un réglage et écouter son événement

Le champ natif interne émet `change` lorsque l’utilisateur actionne l’interrupteur. L’événement se propage via `<sf-switch>` et ne comporte pas de `detail`. Lisez la nouvelle position dans `event.target.checked` pour appliquer immédiatement le réglage.

`setChecked()` et `setDisabled()` modifient la position et la disponibilité par script sans émettre `change`. Si l’enregistrement échoue, rétablissez la position précédente.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

Dans l’exemple, le mode compact resserre immédiatement les lignes de la liste. Activez « Le serveur ne répond pas » pour simuler un échec : l’interrupteur et la liste reprennent leur état précédent.

:::example {id="smart-components/switch/apply" label="Rétablir le réglage après un échec" preview=sandbox}
:::

## Accessibilité

- Donnez un nom à l’interrupteur : un libellé visible dans `label` ou, si la page affiche déjà le libellé, un `aria-label` transmis au champ natif.
- Le champ natif portant `role="switch"` indique au lecteur d’écran qu’il s’agit d’un interrupteur et lui transmet son état, activé ou désactivé.
- `Tab` place le focus sur chaque interrupteur à tour de rôle. `Space` change sa position.
- Le curseur est masqué aux technologies d’assistance. C’est le champ natif qui leur transmet l’état.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille de l’interrupteur. Plus le nombre est élevé, plus l’interrupteur est grand. |
| `short` | oui/non | non | — | Piste courte pour les lignes compactes. Sa longueur correspond à une fois et demie sa hauteur, contre deux fois pour la piste standard. Équivaut à la classe `sf-switch--short` du balisage statique. |
| `label` | chaîne de caractères | vide | — | — |
| `description` | chaîne de caractères | vide | — | — |
| `help` | chaîne de caractères | vide | — | Explication ouverte par le bouton « ? » (sf-help-mark). Le bouton suit le dernier mot du libellé à une distance de --sf-space-1/4, même si le libellé occupe plusieurs lignes. Il ouvre l’aide sans modifier la valeur. Le slot help accepte un sf-help-mark personnalisé. |
| `position` | chaîne de caractères | `start` | `start`, `end` | Position de l’indicateur dans le sens de lecture, comme pour sf-checkbox (C251). `end` place l’indicateur après la colonne de texte, en fin de ligne. En lecture de droite à gauche, sa position suit le sens du document. |
| `icon` | chaîne de caractères | vide | — | Icône décorative du curseur, équivalente à `.sf-switch-inner .sf-icon` dans le balisage statique (C251). Employée seule, elle reste visible dans les deux positions. Avec `icon-on`, elle représente la position désactivée : l’icône change lorsque le curseur atteint l’extrémité de la piste. Le libellé continue de nommer le réglage. |
| `icon-on` | chaîne de caractères | vide | — | Icône du curseur en position activée, équivalente à `.sf-switch-icon--on` dans le balisage statique (C251). `icon` désigne alors l’icône de la position désactivée (`.sf-switch-icon--off`). |
| `disabled` | oui/non | non | — | — |
| `name` | chaîne de caractères | vide | — | — |
| `value` | chaîne de caractères | `on` | — | Valeur envoyée en position activée. Sans valeur explicite, l’interrupteur envoie « on », comme une case native (simai/ui-source#38). |
| `invalid` | oui/non | non | — | État d’erreur visible. Colore le contour de la piste et ajoute `aria-invalid` à l’interrupteur natif. |
| `error-message` | chaîne de caractères | vide | — | Message sous le contrôle pendant l’état d’erreur, dans la couleur d’erreur. Expliquez le problème comme pour les autres champs (`sf-input`, `sf-input-choice`). Ce texte décrit le contrôle natif. Sans `invalid`, aucun message n’apparaît. |
| `checked` | oui/non | non | — | — |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible d’un interrupteur sans libellé visible, par exemple dans un panneau qui affiche déjà le libellé. |
| `inherited-value` | chaîne de caractères | vide | — | Position héritée en l’absence de valeur propre : true/on ou false/off. Le curseur se place dans la position indiquée et apparaît atténué, avec une mention d’héritage. Le champ n’envoie aucune valeur. Quand cet attribut est présent, désactiver l’interrupteur enregistre `checked="false"` comme valeur propre. L’absence de `checked` correspond à la valeur héritée, que le bouton de réinitialisation permet de rétablir. |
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
| `getInputElement()` | objet ou valeur vide | Renvoie l’interrupteur interne ou `null` tant qu’il n’a pas été rendu. |
| `setChecked(nextValue?: boolean)` | objet | Modifie la propriété checked et l’état du champ input interne sans émettre change. |
| `setDisabled(nextValue?: boolean)` | objet | Ajoute ou supprime disabled sur l’élément et sur le champ input interne. |
| `setState(nextState: object)` | objet | Définit `checked` et `disabled`. |
| `onChange(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `change` sur l’interrupteur. |
| `onFocus(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `focusin` sur l’élément. |
| `onBlur(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `focusout` sur l’élément. |
| `resetToInherited()` | oui/non | Rétablit la valeur héritée, comme le bouton de réinitialisation. Émet l’événement annulable `sf-field-reset`, efface la valeur propre et rend le focus au champ. Renvoie `false` si le champ n’a aucune valeur à effacer, s’il est désactivé ou en lecture seule, ou si l’événement a été annulé. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `null` | L’interrupteur a été activé ou désactivé. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utilisateur demande de rétablir la valeur héritée. Le formulaire peut écouter cet événement commun à tous les champs concernés et les distinguer par `detail.tag`. L’événement précède la suppression de la valeur : `preventDefault()` la conserve. Sinon, le champ efface sa valeur, émet l’événement habituel `change`, affiche de nouveau la valeur héritée et reprend le focus. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-switch>`, contrat `smart.switch`, version `1.10.3` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un interrupteur. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab` et `Espace`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/switch` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-switch` |

## Voir aussi

- [Case à cocher](/fr/smart/forms/checkbox/) permet d’envoyer une valeur avec le formulaire après confirmation.
- [Interrupteur avec des classes CSS](/fr/components/forms/switch/) présente le même interrupteur en HTML statique.
- Recettes : [« Formulaire de réglages »](/fr/recipes/edit/settings-form/)
