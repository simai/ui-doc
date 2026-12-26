---
title: "Ordre"
description: "Changer l'ordre visuel d'un élément de flex ou de grille tout en préservant l'ordre de balisage."
---

# Ordre

Les classes `order-*` définissent `order`, qui détermine une position visuelle de l'article parmi ses voisins de la grille ou de la Flexbox. Les articles avec des nombres plus petits apparaissent en premier. Utilisez les classes pour réarranger les articles à différentes largeurs de viewport tout en préservant l'ordre de balisage.

## Exemple

### Ordre des éléments

Les articles sont numérotés dans l'ordre de balisage. Chaque article montre sa classe à côté de son numéro. Un article sans classe a un ordre de `0`.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 à order-last et order-none"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. L'article 1 apparaît en dernier sur des écrans étroits et d'abord de `md` vers le haut.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:order-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `order-1` par `order-12` définit l'ordre par rapport aux éléments voisins. Les éléments avec le même nombre apparaissent dans l'ordre de balisage.
- `order-first` place l'élément en premier. `order-last` place le dernier.
- `order-none` restaure l'ordre par défaut ( `0` ). Utilisez-le pour remplacer `order-*` par une largeur de viewport différente.

### Image sous le texte sur un téléphone

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="Photographie">
  <p>Texte qui apparaît en premier sur les téléphones</p>
</div>
```

## Limites

- Ces classes changent la commande visuelle. Lecteurs de clavier et d'écran suivent la commande de balisage, donc réarranger les liens et former des champs dans la balisage.
- La catégorie ne s'applique qu'aux enfants directs d'un conteneur flexible ou d'un conteneur à grille.

## Voir aussi

- [Direction de l’axe principal](/fr/utilities/flex/flex-direction/)
- [Placement automatique dans la grille](/fr/utilities/grid/grid-auto-flow/)
