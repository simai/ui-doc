---
title: "Sélection du texte"
description: "Désactiver la sélection de texte, sélectionner un bloc complet en un clic ou restaurer la sélection normale."
---

# Sélection du texte

Les classes `select-*` définissent `user-select`, qui contrôle si et comment les utilisateurs peuvent sélectionner le texte. Utilisez-les pour éviter la sélection accidentelle sur les boutons et les éléments glissables ou pour laisser les utilisateurs sélectionner un fragment de code ou un numéro en un clic.

## Exemple

Essayez de sélectionner le texte avec la souris dans chaque bloc. Cliquez sur le bloc `select-all` pour sélectionner son contenu entier. Le troisième bloc désactive la sélection sauf sur le numéro d'ordre marqué par `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Sélection |
| :--- | :--- |
| `select-none` | Désactivé |
| `select-text` | Activé, y compris à l'intérieur d'un bloc `select-none` |
| `select-all` | Un clic sélectionne l'élément entier du contenu |
| `select-contain` | Une sélection commencée à l'intérieur reste dans l'élément |
| `select-auto` | Déterminé par le navigateur et l'élément parent |

Une commande peut être copiée par les utilisateurs :

```html
<code class="select-all">npm install simai-framework</code>
```

Une carte cliquante avec un numéro sélectionnable :

```html
<div class="select-none cursor-pointer">
  Order <span class="select-text">4815-1623</span>
</div>
```

## Limites

- `select-none` ne peut pas empêcher la copie. Le texte est toujours dans la source de la page. Garder le texte de lecture ordinaire sélectionnable.
- Le support du navigateur pour `select-contain` varie.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Pointeur de souris](/fr/utilities/interactivity/cursor/)
