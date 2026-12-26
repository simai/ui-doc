---
title: "Définir un composant intelligent"
description: "Créez un composant du projet sur la base commune avec SF.smart, SF.SfBaseElement, SF.html, SF.render et SF.nothing."
---

# Définir un composant intelligent

Un projet peut utiliser la même base que les composants du framework pour lire les paramètres des attributs, utiliser la langue de la page et rendre un modèle. `SF.smart` expose la classe de base et les helpers. Les fonctions de classe et de modèle sont également disponibles directement sur `SF`.

## Utilisation

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'visiteur'}}; }
  template() { return html`<p>Bonjour, ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| Membre | Objet |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Classe de base d'éléments intelligents. Une sous-classe déclare les paramètres dans `static get props()`, rend avec `template()`, et enregistre son étiquette avec `define(tag)`. |
| `SF.smart.html`, `SF.html` | Tag de modèle littéraire utilisé pour rendre des éléments intelligents. |
| `SF.smart.render`, `SF.render` | Rend un modèle dans un nœud avec `render(template, node)`. |
| `SF.smart.nothing`, `SF.nothing` | Représente une position vide dans un modèle et ne rend aucun contenu. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | Aides pour lire les booleans, les nombres, les valeurs autorisées et JSON, et pour convertir un nom de propriété en un nom d'attribut. |

## Disponibilité

Le premier élément intelligent sur la page charge la base. Un script peut également [`await SF.loadSmartBase()`](/fr/guide/functions/loading/smart-base/). Sur une page avec aucun, `SF.smart` n'est pas disponible.

## Exemple

Le composant `project-greeting` lit un nom à partir d'un attribut et rend une salutation. Le bouton change l'attribut. Les rerenders du composant et le journal montrent le nouveau nom.

:::example {id="guide/functions/smart" label="Définir un composant intelligent" preview=sandbox log_console=true}
:::

## Cas particuliers

- Utilisez votre préfixe de balise de projet. Le préfixe `sf-` est réservé aux composants de framework.
- Le projet comprend son propre script de composant. Pour que Loader charge le composant par tag, enregistrez-le comme [ensemble de composants](/fr/guide/connection/loader/#paquets-de-composants).

## Voir aussi

- [Modèle d'élément](/fr/guide/smart-components/model/) décrit les parties d'un composant intelligent.
- [Configuration du projet](/fr/guide/connection/project-setup/) explique la bordure entre le framework et les composants du projet.
