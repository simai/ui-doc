---
title: "Ajustement du contenu remplacé"
description: "Contrôle la manière dont une image ou une vidéo s'intègrent dans une zone de taille fixe. Elle peut s'adapter entièrement, remplir la zone de taille, étirer ou conserver sa taille originale."
---

# Ajustement du contenu remplacé

Les classes `object-*` définissent `object-fit` sur des éléments remplacés tels que `<img>` et `<video>`. Utilisez-les lorsque l'élément image a une largeur et une hauteur fixes et que le fichier a un rapport d'aspect différent.

## Exemple

### Modes d'ajustement

La même image 4:3 apparaît dans des boîtes larges identiques. Seule la classe change. Le contour tiret marque la limite de l'élément.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe à partir de cette largeur de fenêtre vers le haut. Redimensionner la fenêtre. À partir de `md`, l'image passe de l'installation entièrement dans la boîte à le remplir de recoupage.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:object-contain`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez un mode d'ajustement

- `object-cover` travaille pour les couvertures, les prévisualisations et les avatars. Il remplit la zone sans distorsion et cultive l'excès.
- `object-contain` travaille pour des logos, des diagrammes et des images de produits qui doivent rester intacts. L'image entière reste visible, avec un espace vide autour des bords.
- `object-fill` étire l'image pour remplir la zone, déformant ses proportions.
- `object-none` affiche l'image à sa taille originale. Utilisez les classes [position de l'objet](/fr/utilities/objects/object-position/) pour sélectionner la partie visible.
- `object-scale-down` rétrécit l'image comme `object-contain` mais n'agrandit jamais une petite image au-delà de sa taille originale.

La classe entre en vigueur lorsque l'élément a une largeur et une hauteur:

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="Image de couverture de l'article">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="Logo">
```

### Combiner l'ajustement et la position

Par défaut, l'image est centrée dans la zone. Ajoutez une classe de position pour garder visible la partie désirée lors du recoupement :

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Portrait">
```

## Limites

- Ces classes s'appliquent aux éléments remplacés tels que `<img>`, `<video>` et `<object>`. Les images de fond et les blocs ordinaires ne sont pas affectés.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Position de l'objet](/fr/utilities/objects/object-position/)
