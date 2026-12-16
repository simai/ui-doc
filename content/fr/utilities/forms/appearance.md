---
title: "Apparence native"
description: "Supprimer le style de contrôle de formulaire natif pour appliquer vos propres classes."
---

# Apparence native

`appearance-none` définit `appearance: none`, enlever les détails tirés par le navigateur tels qu'une flèche déroulante, un champ de recherche bord natif ou un cocheur. Utilisez-le lorsque les classes Framework fournissent tout le style de contrôle.

## Exemple

Les commandes à gauche utilisent le style natif. Ceux à droite utilisent `appearance-none` et une bordure personnalisée. La case à cocher perd son coche, donc vos styles doivent dessiner l'état vérifié.

:::example {id="utilities/forms/appearance" label="Champs de formulaire avec appearance-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Après la remise en service, le contrôle ressemble à un bloc simple. Utilisez des classes pour sa bordure, espacement intérieur, fond et couleur de texte.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>Moscou</option>
  <option>Déchets de pétrole</option>
</select>
```

Donnez un indicateur visible à la table déroulante, comme une icône à droite. Après la réinitialisation, les boîtes à cocher et les boutons radio ont besoin de styles pour leurs états sélectionnés, ciblés et désactivés.

## Limites

- Cette classe n'a pas de contrepartie pour restaurer l'apparence du navigateur et aucun point de rupture ou préfixes d'état.
- La réinitialisation supprime aussi les repères visuels comme les coches, les points et les flèches. Prévoyez d’autres repères pour que les utilisateurs puissent identifier leur sélection.
- [Couleur d’accentuation](/fr/utilities/forms/accent-color/) n'a aucun effet sur la marque de sélection d'un contrôle avec `appearance-none`.

## Voir aussi

- [Couleur d’accentuation](/fr/utilities/forms/accent-color/)
- [Champs d'entrée](/fr/components/forms/inputs/)
