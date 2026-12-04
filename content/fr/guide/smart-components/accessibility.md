---
title: "Accessibilité"
description: "Déclarez le rôle, le nom accessible et les commandes clavier d’un composant Smart. Précisez les annonces destinées aux lecteurs d’écran et les contrôles à effectuer dans le navigateur pour chaque exemple."
---

# Accessibilité

Le manifeste décrit l’accessibilité du composant sous une forme vérifiable automatiquement. Il déclare son rôle, l’origine de son nom accessible, l’action de chaque touche et les annonces attendues du lecteur d’écran. Cette page présente la section `accessibility` des parties et des assemblages et les vérifications réalisées dans le navigateur.

## La section `accessibility`

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Entrée": "commit"}
}
```

## Vérifier la correspondance entre le nom accessible et sa source

- `name.from` énumère les sources du nom par ordre de priorité, par exemple un réglage, un emplacement puis `aria-label`. Chaque exemple doit fournir une source.
- **Le nom doit correspondre exactement.** Le nom accessible calculé est égal à la première source non vide dans `from`, sans mots supplémentaires.
- Placez l’aide, les descriptions et les conseils dans la description accessible au moyen de `aria-describedby`. Si la description d’un interrupteur est placée dans son `<label>`, le lecteur d’écran l’annonce comme une partie de son nom.

## Touches et effets associés

`accessibility.keys` cartographie chaque clé d'un des effets pris en charge :

| Effet | Action de la touche |
|:---|:---|
| `reach` | Place le focus sur l’élément pour le rendre accessible au clavier. |
| `toggle:<state>` | Inverse un état, par exemple `toggle:checked`. |
| `step:<±n or ±page>` | Modifie la valeur d’un pas ou d’une page. |
| `to:<min, max, first, or last>` | Atteint l’extrémité indiquée. |
| `focus:<next, prev, first, or last>` | Place le focus sur l’élément indiqué. |
| `open`, `close` | Ouvre ou ferme le composant. |
| `commit`, `revert` | Valide ou annule la saisie. |
| `select` | Sélectionne un élément. |
| `activate` | Active une partie qui agit comme un bouton, comme une ligne, une carte, une tuile ou une étape. |
| `remove` | Retire la dernière valeur sélectionnée d’un champ multivalué, par exemple si l’utilisateur appuie sur Retour arrière dans un champ de recherche vide. |

Si une touche est active uniquement pour certains réglages, déclarez la condition avec `when` :

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

Le champ de haut niveau `keyboard` peut également déclarer des raccourcis pour des éléments spécifiques, y compris l'hôte, `row`, `cell`, `header` et `panel` :

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Entrée": "open"}}
```

Le nom `keyboard` permet à ces deux déclarations de coexister dans un manifeste d'assemblage, où `keys` décrit déjà les données d'assemblage.

Au moins un exemple doit être utilisé pour chacune des clés déclarées. La documentation d'une clé que le composant ne supporte pas est une erreur.

## Annonces de l'Assemblage

- Un assemblage déclare son rôle et son nom accessible comme tout autre composant.
- `accessibility.announces` liste les valeurs que l'assemblage annonce, par exemple `{"total": "polite"}`. L'assemblage rend une région vivante et met à jour son texte lorsqu'une valeur listée change.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```

- Utilisez les messages localisés du fichier de langue pour les états de données tels que `loading` et `ready`. Par exemple, annoncer .Loading the list .
- Un assemblage qui rend un titre prend son niveau de `heading-level`. Sans ce réglage, il rend une étiquette de groupe. L'exemple suivant utilise `sf-record-list` comme étiquette illustrative. La distribution ne l'inclut pas.

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## Contrôles du navigateur

Pour chaque exemple, les vérifications vérifient que :

- L'arbre d'accessibilité expose le rôle et le nom attendus, et le nom correspond exactement à sa source.
- En appuyant sur chaque touche de `accessibility.keys`, on obtient l'effet déclaré.
- L'élément focalisé ou l'une de ses pièces affiche un contour de focus visible.
- Chaque changement de valeur apparaît dans l'arbre d'accessibilité (`checked`, `expanded`, `valuenow`, ou `selected`) ou dans la région vivante.
- axe-core signale aucune violation notée `serious` ou plus. Les règles de niveau de page comme `heading-order`, `region`, et `landmark-*` courent contre toute la page d'exemple.

Les vérifications permettent également de vérifier que le manifeste déclare les effets secondaires et précise une version.

## Voir aussi

- [Langue](/fr/guide/smart-components/language/) explique d'où viennent les messages de lecteur d'écran.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) couvre la focus en couches.
- [Vérifications](/fr/guide/smart-components/quality/) décrit l'ensemble complet des contrôles des composants.
