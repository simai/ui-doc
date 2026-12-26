---
title: "Composant"
description: "Pour intégrer un composant standard dans une mise en page, enregistrez son type avec un manifeste et une fonction de rendu."
---

# Composant

Un [Composante](/fr/guide/components/what-is/) standard s’intègre dans une mise en page en tant que **type enregistré**. Son manifeste définit les données, réglages et variantes acceptés. Sa fonction de rendu produit le HTML du composant. Le JSON décrit uniquement le nœud. Ce modèle convient à un bouton, une carte, un champ ou un menu sans état complexe. Pour les éléments qui gèrent un état, voir [Composants Smart dans une mise en page](/fr/guide/layouts/building/smart-component/).

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "Fauteuil", "price": "₽12,900"},
  "presentation": {"preset": "catalog"}
}
```

Pour utiliser ce noeud, enregistrez d'abord le manifeste et le moteur de rendu pour `project.product-card`. Voir [Types personnalisés](/fr/guide/layouts/reference/custom-type/). La validation rejette une propriété inconnue ou une variante avant le rendu. Consultez la référence du composant pour ses paramètres. Ce chapitre décrit sa place dans l'arbre.
