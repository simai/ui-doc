---
title: "Présentation"
description: "Choisissez entre un réglage, un modèle et un nouveau composant. Personnalisez les états avec des variables CSS publiques au niveau du thème, de l’assemblage ou de la partie."
---

# Présentation

La manière de personnaliser un composant Smart dépend du changement recherché. Cette page présente les approches possibles, les variables CSS utilisables depuis la page, les états exposés sur l’élément hôte et la transmission de ces variables aux parties d’un assemblage.

## Paramètres, modèles et nouveaux composants

| Qu'est-ce qui change | Que faire |
|:---|:---|
| Couleur, taille, densité, rayon de coin ou icône | A **réglage** sur le modèle existant |
| L'agencement des mêmes pièces ou des composants qui les rendent, avec la même interface | A **Template** |
| L'interface ou le port hôte | **Nouveau composant** nommé pour son objet |

Nommez des modèles pour leur mise en page, tels que `rows`, `cards`, ou `rail`. Gardez les noms de produits hors des noms de modèles. L'exemple utilise `sf-record-list` comme une balise illustrative. La distribution ne l'inclut pas.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## Ce que la page peut styler

Le composant déclare quels aspects de son apparence une page peut personnaliser :

- `css-variables` est **required**. Déclarez 5 à 10 variables publiques, chacune avec son type et l'état qu'elle style.
- `parts` est optionnel. Il liste les classes CSS que la page peut cibler. Les composants rendent dans la lumière DOM, donc les pages ciblent ces parties avec des sélecteurs de classe plutôt que `::part`.

Le composant `sf-switch` intégré déclare:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

D'autres classes sont internes au composant. Un changement de modèle peut briser les styles de page qui les ciblent.

## Une variable pour chaque état

- Donnez à chaque état visible la page peut recolorer sa propre variable publique, comme `--sf-switch-checked-background-color`.
- Dans la règle de style d'état, lire la variable publique et utiliser le token de rôle comme son retour:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- Reflètez tout état qui détermine l'apparence sur l'élément hôte et le déclarer dans `host-states`. Voir [Balisage et modèles](/fr/guide/smart-components/markup/).
- Lorsque le code lit une variable `--sf-<tag>-<name>` avec un repli, déclarez la variable dans `css-variables`. La validation rejette les variables non déclarées utilisées de cette manière.

## Préséance variable

Vous pouvez définir une variable à quatre niveaux : thème, assemblage extérieur, assemblage niché et partie individuelle. La valeur la plus proche a priorité. Une valeur définie sur une partie n'affecte pas un frère avec la même étiquette.

```css
/* thème entier */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* une assemblage */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* une partie de l’assemblage par rôle */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## Exposer les variables par l'intermédiaire d'un assemblage

Un assemblage déclare quelles variables de ses parties sont disponibles sur la page. Définissez-les sur l'élément hôte de l'assemblage ou ciblez une partie par son rôle, par exemple `[data-sf-role=gift]`. Un calque rendu par un portail porte avec lui les valeurs calculées des variables déclarées de l'hôte.

## Voir aussi

- [Balisage et modèles](/fr/guide/smart-components/markup/) décrit comment le balisage expose l'état.
- [Noms et vocabulaire commun](/fr/guide/smart-components/names/) explique pourquoi un nom de tag omet l'apparence.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) couvre les couches rendues par des portails.
