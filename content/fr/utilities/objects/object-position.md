---
title: "Position de l'objet"
description: "Sélectionne la partie visible d'une image ou d'une vidéo lorsque ses dimensions diffèrent de la boîte élément."
---

# Position de l'objet

Les classes `object-*` définissent `object-position`, le point où une image ou une vidéo s'alignent dans sa boîte. Combinez-les avec `object-cover` ou `object-none` pour garder visible la partie désirée du cadre lors du recoupement.

## Exemple

### Points d'ancrage

La même image apparaît à sa taille d'origine ( `object-none` ) dans des cases identiques. La classe de position sélectionne la partie visible. L'étiquette ci-dessus montre la classe de position.

:::example {id="utilities/objects/object-position" label="Neuf points d'ancrage"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:object-bottom`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

La position par défaut est le centre de la boîte, équivalent à `object-center`. La position devient visible lorsque l'image dépasse la boîte le long d'au moins un axe. Avec `object-cover`, elle sélectionne le bord à retaper. Avec `object-none`, elle sélectionne la partie visible.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Portrait">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="Carte">
```

Un préfixe de point de rupture change la position à partir de cette largeur vers le haut, comme dans `object-center md:object-top`.

## Limites

- `inline-start` et `inline-end` sont des côtés logiques. Ils correspondent aux bords gauche et droite dans le texte de gauche à droite et les côtés de basculement avec `dir="rtl"`. `object-inline-start` aligne l'image au début de la ligne.
- Ces classes s'appliquent aux éléments remplacés tels que `<img>` et `<video>`. Avec `object-fill`, la position n'a aucun effet car l'image remplit la boîte entière.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Ajustement du contenu remplacé](/fr/utilities/objects/object-fit/)
