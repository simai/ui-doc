---
title: "Retour à la ligne des éléments flexibles"
description: "Autorisez les éléments flexibles à passer à la ligne lorsqu’ils manquent de place."
---

# Retour à la ligne des éléments flexibles

Les classes `flex-wrap`, `flex-wrap-reverse` et `flex-nowrap` définissent `flex-wrap`, qui détermine si les éléments flex restent sur une ligne ou enroulent sur des lignes supplémentaires. Utilisez `flex-wrap` pour des groupes de balises, boutons ou cartes avec un nombre d'éléments variable.

## Exemple

### Disposition sur une ou plusieurs lignes

Sept articles égaux de largeur partagent un conteneur étroit. L'étiquette ci-dessus montre la classe du conteneur. Sans emballage, les articles débordent et le conteneur défile.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. Les articles s'enveloppent sur des écrans étroits et restent sur une ligne depuis `md` vers le haut.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:flex-wrap`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `flex-nowrap` conserve les éléments sur une ligne. C'est la configuration par défaut du conteneur flexible. Les éléments rétrécissent ou débordent s'ils ne rétrécissent pas suffisamment.
- `flex-wrap` ajoute des lignes en dessous de la première ligne.
- `flex-wrap-reverse` ajoute des lignes au-dessus de la première ligne.

### Groupe d'étiquettes

```html
<ul class="flex flex-wrap gap-1">
  <li>Conception</li>
  <li>Développement</li>
  <li>Documentation</li>
</ul>
```

Utilisez les classes [`gap-*`](/fr/utilities/grid-and-flexbox-utilities/gap/) pour définir les écarts entre les éléments et les lignes. Utilisez [`content-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-content/) pour aligner les lignes dans le conteneur.

## Limites

- Les classes d'alignement `content-cross-*` nécessitent l'emballage. Un conteneur sans emballage n'a qu'une ligne à prévoir.
- `flex-wrap-reverse` modifie la commande visuelle. Lecteurs de clavier et d'écran suivent la commande de balisage.

## Voir aussi

- [Direction de l’axe principal](/fr/utilities/flex/flex-direction/)
- [Taille de base des éléments flexibles](/fr/utilities/flex/flex-basis/)
- [Espacement entre les éléments](/fr/utilities/grid-and-flexbox-utilities/gap/)
